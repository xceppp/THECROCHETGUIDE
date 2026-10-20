#!/usr/bin/env python3
"""EN→fr for Halloween wallet/coaster slugs. Preserves links, diagrams, assets."""
from __future__ import annotations

import re
import sys
import time
from pathlib import Path

from deep_translator import GoogleTranslator

ROOT = Path(__file__).resolve().parents[1]
POSTS = ROOT / "src" / "content" / "posts"
I18N = ROOT / "src" / "content" / "i18n" / "fr"

SLUGS = [
    "halloween-crochet-wallets",
    "halloween-crochet-card-wallet",
    "ghost-crochet-wallet",
    "pumpkin-crochet-wallet",
    "witch-hat-crochet-wallet",
    "spiderweb-crochet-wallet",
    "black-cat-crochet-wallet",
    "halloween-crochet-airpods-case",
    "gothic-bat-earbuds-pouch",
    "free-pattern-halloween-coasters",
]

CHUNK = 3500
SLEEP = 8.0
MAX_RETRIES = 6


def split_frontmatter(text: str) -> tuple[str, str]:
    if not text.startswith("---"):
        raise ValueError("No frontmatter")
    end = text.index("---", 3)
    fm = text[3:end].strip()
    body = text[end + 3 :].lstrip("\n")
    return fm, body


def translate_field(value: str, tr: GoogleTranslator) -> str:
    value = value.strip()
    if not value:
        return value
    if value.startswith('"') and value.endswith('"'):
        inner = value[1:-1]
        return '"' + tr_call(tr, inner) + '"'
    return tr_call(tr, value)


def translate_frontmatter(fm: str, tr: GoogleTranslator, slug: str) -> str:
    lines = fm.split("\n")
    out: list[str] = []
    in_tags = False
    has_translation = False
    for line in lines:
        if line.strip().startswith("translationOf:"):
            has_translation = True
            out.append(f'translationOf: "{slug}"')
            continue
        if line.strip().startswith("tags:"):
            in_tags = True
            out.append(line)
            continue
        if in_tags:
            out.append(line)
            if line.strip().endswith("]"):
                in_tags = False
            continue
        m = re.match(r"^(\s*)(\w+):\s*(.*)$", line)
        if m and m.group(2) in (
            "title",
            "description",
            "quickAnswer",
            "time",
            "size",
            "yarn",
            "hook",
            "yardage",
        ):
            indent, key, val = m.groups()
            if val.startswith('"'):
                out.append(f"{indent}{key}: {translate_field(val, tr)}")
            else:
                out.append(line)
            continue
        out.append(line)
    if not has_translation:
        out.append(f'translationOf: "{slug}"')
    return "\n".join(out)


def protect_segments(text: str) -> tuple[str, list[tuple[str, str]]]:
    protected: list[tuple[str, str]] = []

    def repl(m: re.Match) -> str:
        token = f"⟦PROT{len(protected)}⟧"
        protected.append((token, m.group(0)))
        return token

    patterns = [
        r"!\[[^\]]*\]\([^)]+\)(?:\s+\"[^\"]*\")?",
        r"`[^`]+`",
        r"\[[^\]]+\]\(/[^)]+\)",
        r"/diagrams/[^\s\"')]+",
        r"\../../assets/[^\s\"')]+",
        r"https?://[^\s\"')]+",
        r"\(\d+\)",
        r"\d+/\d+",
        r"ISO/IEC[^\s,.]+",
        r"3\.\d{3}",
        r"US G/6 \(4\.0 mm\)",
        r"5/8 in",
        r"3/8 in",
    ]
    out = text
    for pat in patterns:
        out = re.sub(pat, repl, out, flags=re.IGNORECASE)
    return out, protected


def restore_segments(text: str, protected: list[tuple[str, str]]) -> str:
    for token, original in protected:
        text = text.replace(token, original)
    return text


def tr_call(tr: GoogleTranslator, text: str) -> str:
    for attempt in range(MAX_RETRIES):
        try:
            return tr.translate(text)
        except Exception:
            time.sleep(SLEEP * (attempt + 2))
    raise RuntimeError("translate failed after retries")


def tr_chunk(text: str, tr: GoogleTranslator) -> str:
    if not text.strip():
        return text
    protected, store = protect_segments(text)
    translated = ""
    for i in range(0, len(protected), CHUNK):
        piece = protected[i : i + CHUNK]
        if piece.strip():
            translated += tr_call(tr, piece)
        else:
            translated += piece
        time.sleep(SLEEP)
    return restore_segments(translated, store)


def translate_body(body: str, tr: GoogleTranslator) -> str:
    parts = re.split(r"(\n#{1,6} .+\n)", body)
    chunks_out: list[str] = []
    for part in parts:
        if not part.strip():
            chunks_out.append(part)
            continue
        if re.match(r"\n#{1,6} ", part) or re.match(r"^#{1,6} ", part):
            header = part.strip()
            level, title = header.split(" ", 1)
            chunks_out.append(f"\n{level} {tr_call(tr, title)}\n")
            time.sleep(SLEEP)
            continue
        if re.match(r"^#### ", part):
            continue
        chunks_out.append(tr_chunk(part, tr))
    return "".join(chunks_out)


def translate_figures(body: str, tr: GoogleTranslator) -> str:
    def fig_repl(m: re.Match) -> str:
        block = m.group(0)
        cap = re.search(r"<figcaption>([\s\S]*?)</figcaption>", block)
        if cap:
            inner = cap.group(1).strip()
            if inner.lower().startswith("diagram."):
                t = "Diagramme. " + tr.translate(inner[8:].strip())
            elif inner.lower().startswith("illustration."):
                t = "Illustration. " + tr.translate(inner[13:].strip())
            else:
                t = tr.translate(inner)
            block = re.sub(
                r"<figcaption>[\s\S]*?</figcaption>",
                f"<figcaption>{t}</figcaption>",
                block,
            )
        alt = re.search(r'alt="([^"]+)"', block)
        if alt:
            a = alt.group(1)
            if a.lower().startswith("diagram"):
                prefix, rest = "Diagramme", a.split(".", 1)[-1].strip() if "." in a else a[7:].strip()
                ta = prefix + (". " + tr.translate(rest) if rest else "")
            else:
                ta = tr.translate(a)
            block = block.replace(f'alt="{a}"', f'alt="{ta}"')
        time.sleep(SLEEP)
        return block

    body = re.sub(
        r"<figure class=\"diagram\">[\s\S]*?</figure>",
        fig_repl,
        body,
    )
    return body


def translate_divs(body: str, tr: GoogleTranslator) -> str:
    def div_repl(m: re.Match) -> str:
        html = m.group(0)
        inner = re.sub(r"<[^>]+>", "\n", html)
        inner = re.sub(r"\n+", "\n", inner).strip()
        if not inner:
            return html
        t = tr_chunk(inner, tr)
        cls = "tip" if 'class="tip"' in html else "warning"
        return f'<div class="{cls}">\n\n{t}\n\n</div>'

    return re.sub(
        r'<div class="(?:tip|warning)">[\s\S]*?</div>',
        div_repl,
        body,
    )


def translate_image_captions(body: str, tr: GoogleTranslator) -> str:
    def img_repl(m: re.Match) -> str:
        cap = m.group(1)
        if cap.lower().startswith("illustration."):
            t = "Illustration. " + tr.translate(cap[13:].strip())
        elif cap.lower().startswith("diagram."):
            t = "Diagramme. " + tr.translate(cap[8:].strip())
        else:
            t = tr.translate(cap)
        time.sleep(SLEEP)
        return m.group(0).replace(f'"{cap}"', f'"{t}"')

    return re.sub(
        r'!\[[^\]]*\]\([^)]+\)\s+"([^"]+)"',
        img_repl,
        body,
    )


def translate_tags_list(fm: str, tr: GoogleTranslator) -> str:
    m = re.search(r"tags:\s*\[([\s\S]*?)\]", fm)
    if not m:
        return fm
    block = m.group(1)
    items = re.findall(r'"([^"]+)"', block)
    if not items:
        return fm
    translated = [tr_call(tr, x) for x in items]
    time.sleep(SLEEP)
    new_block = ",\n    ".join(f'"{t}"' for t in translated)
    return fm.replace(m.group(0), f"tags:\n  [\n    {new_block},\n  ]")


def postprocess_fr(text: str) -> str:
    """Terminology and common MT fixes for crochet FR."""
    reps = [
        (r"\bmaille simple\b", "maille serrée"),
        (r"\bMaille simple\b", "Maille serrée"),
        (r"\bbride simple\b", "maille serrée"),
        (r"\bdemi-double crochet\b", "demi-bride"),
        (r"\bDemi-double crochet\b", "Demi-bride"),
        (r"\bdouble crochet\b", "brin double"),
        (r"\bDouble crochet\b", "Brin double"),
        (r"Diagram\. ", "Diagramme. "),
        (r"diagram\. ", "Diagramme. "),
        (r"<figcaption>Diagram\. ", "<figcaption>Diagramme. "),
    ]
    for old, new in reps:
        text = re.sub(old, new, text)
    return text


def process_slug(slug: str) -> None:
    src = POSTS / f"{slug}.md"
    dest = I18N / f"{slug}.md"
    if not src.is_file():
        raise FileNotFoundError(src)
    text = src.read_text(encoding="utf-8")
    fm, body = split_frontmatter(text)
    tr = GoogleTranslator(source="en", target="fr")
    new_fm = translate_frontmatter(fm, tr, slug)
    new_fm = translate_tags_list(new_fm, tr)
    new_body = translate_body(body, tr)
    new_body = translate_figures(new_body, tr)
    new_body = translate_divs(new_body, tr)
    new_body = translate_image_captions(new_body, tr)
    full = f"---\n{new_fm}\n---\n\n{new_body}"
    full = postprocess_fr(full)
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_text(full, encoding="utf-8")
    print(f"wrote {dest.relative_to(ROOT)} ({dest.stat().st_size} bytes)")


def main() -> None:
    slugs = SLUGS
    if len(sys.argv) > 1:
        slugs = [s for s in sys.argv[1:] if s in SLUGS]
    for slug in slugs:
        try:
            process_slug(slug)
        except Exception as e:
            print(f"ERROR {slug}: {e}", file=sys.stderr)
            raise


if __name__ == "__main__":
    main()
