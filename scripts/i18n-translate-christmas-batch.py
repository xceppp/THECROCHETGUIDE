#!/usr/bin/env python3
"""One-off batch EN→es/fr/it for Christmas i18n slugs. Preserves markdown structure."""
from __future__ import annotations

import re
import sys
import time
from pathlib import Path

from deep_translator import GoogleTranslator

ROOT = Path(__file__).resolve().parents[1]
POSTS = ROOT / "src" / "content" / "posts"
I18N = ROOT / "src" / "content" / "i18n"

SLUGS = [
    "easy-crochet-christmas-ornaments",
    "christmas-granny-square-variations",
    "yarn-for-christmas-crochet",
    "crochet-bag-charm-ideas",
    "crochet-christmas-gift-ideas",
]

LOCALES = {"es": "es", "fr": "fr", "it": "it"}

# Hand-translated; do not overwrite
SKIP_EXISTING = {
    ("fr", "how-to-crochet-a-christmas-gift-card-holder"),
    ("it", "how-to-crochet-a-christmas-gift-card-holder"),
    ("es", "how-to-crochet-a-christmas-gift-card-holder"),
}

CHUNK = 4500
SLEEP = 2.5
MAX_RETRIES = 8


def split_frontmatter(text: str) -> tuple[str, str, str]:
    if not text.startswith("---"):
        raise ValueError("No frontmatter")
    end = text.index("---", 3)
    fm = text[3:end].strip()
    body = text[end + 3 :].lstrip("\n")
    return text[: end + 3], fm, body


def translate_field(value: str, tr: GoogleTranslator) -> str:
    value = value.strip()
    if not value or value.startswith("[") or value.startswith("{"):
        return value
    if value.startswith('"') and value.endswith('"'):
        inner = value[1:-1]
        return '"' + tr.translate(inner) + '"'
    return tr.translate(value)


def translate_frontmatter(fm: str, tr: GoogleTranslator, slug: str) -> str:
    lines = fm.split("\n")
    out: list[str] = []
    in_tags = False
    has_translation = False
    for line in lines:
        if line.strip().startswith("translationOf:"):
            has_translation = True
            out.append(f"translationOf: {slug}")
            continue
        if line.strip().startswith("tags:"):
            in_tags = True
            out.append(line)
            continue
        if in_tags:
            if line.strip().startswith("-"):
                m = re.match(r'^(\s*-\s*)"(.*)"\s*$', line)
                if m:
                    out.append(f'{m.group(1)}"{tr.translate(m.group(2))}"')
                else:
                    out.append(line)
            else:
                out.append(line)
            if line.strip().endswith("]"):
                in_tags = False
            continue
        m = re.match(r"^(\s*)(\w+):\s*(.*)$", line)
        if m and m.group(2) in ("title", "description", "quickAnswer", "pinTitle"):
            indent, key, val = m.groups()
            if val.startswith('"'):
                out.append(f"{indent}{key}: {translate_field(val, tr)}")
            else:
                out.append(line)
            continue
        if m and m.group(2) in ("time", "size", "yarn", "hook", "yardage"):
            indent, key, val = m.groups()
            if val.startswith('"'):
                out.append(f'{indent}{key}: {translate_field(val, tr)}')
            else:
                out.append(line)
            continue
        out.append(line)
    if not has_translation:
        out.append(f"translationOf: {slug}")
    return "\n".join(out)


def protect_segments(text: str) -> tuple[str, list[tuple[str, str]]]:
    protected: list[tuple[str, str]] = []

    def repl(m: re.Match) -> str:
        token = f"⟦PROT{len(protected)}⟧"
        protected.append((token, m.group(0)))
        return token

    patterns = [
        r"!\[[^\]]*\]\([^)]+\)(?:\s+\"[^\"]*\")?",
        r"<figure class=\"diagram\">[\s\S]*?</figure>",
        r"<div class=\"(?:tip|warning)\">[\s\S]*?</div>",
        r"`[^`]+`",
        r"\[[^\]]+\]\(/[^)]+\)",
        r"/diagrams/[^\s\"')]+",
        r"\../../assets/[^\s\"')]+",
        r"\|[^\n]+\|",
        r"^\s*\|[^\n]+\|\s*$",
        r"\*\*Rows? \d+[–\-][^*]+\*\*",
        r"\*\*Rnd \d+[^*]*\*\*",
        r"\*\*Round \d+[^*]*\*\*",
        r"\*\*Row \d+[^*]*\*\*",
        r"\*\*Stage \d+[^*]*\*\*",
        r"\*\*Etapa \d+[^*]*\*\*",
        r"\*\*Étape \d+[^*]*\*\*",
        r"\*\*Fase \d+[^*]*\*\*",
        r"\(\d+\)",
        r"US G/6 \(4\.0 mm\)",
        r"US H/8 \(5\.0 mm\)",
        r"\d+ sc",
        r"\d+ dc",
        r"ch \d+",
        r"sc2tog",
        r"3\.370",
        r"2\.125",
        r"ID-1",
    ]
    out = text
    for pat in patterns:
        out = re.sub(pat, repl, out, flags=re.IGNORECASE | re.MULTILINE)
    return out, protected


def restore_segments(text: str, protected: list[tuple[str, str]]) -> str:
    for token, original in protected:
        text = text.replace(token, original)
    return text


def tr_call(tr: GoogleTranslator, piece: str) -> str:
    for attempt in range(MAX_RETRIES):
        try:
            return tr.translate(piece)
        except Exception as e:
            msg = str(e).lower()
            if "too many requests" in msg or "server error" in msg:
                time.sleep(15 * (attempt + 1))
                continue
            raise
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
    lines = body.split("\n")
    out: list[str] = []
    buf: list[str] = []
    for line in lines:
        if re.match(r"^#{1,6} ", line) or re.match(r"^#### ", line):
            if buf:
                out.append(tr_chunk("\n".join(buf) + "\n", tr).rstrip("\n"))
                buf = []
            m = re.match(r"^(#{1,6}\s+)(.+)$", line)
            if m:
                prefix, title = m.groups()
                out.append(prefix + tr.translate(title))
            else:
                out.append(line)
            continue
        buf.append(line)
    if buf:
        out.append(tr_chunk("\n".join(buf), tr).rstrip("\n"))
    return "\n".join(out) + ("\n" if body.endswith("\n") else "")


def translate_divs_and_figs(body: str, tr: GoogleTranslator) -> str:
    def trans_figcaption(html: str) -> str:
        m = re.search(r"<figcaption>([\s\S]*?)</figcaption>", html)
        if not m:
            return html
        inner = m.group(1).strip()
        if len(inner) < 8:
            return html
        return f"<figcaption>{tr.translate(inner)}</figcaption>"

    def trans_div(html: str) -> str:
        inner = re.sub(r"<[^>]+>", "\n", html)
        parts = [p.strip() for p in inner.split("\n") if p.strip()]
        if not parts:
            return html
        trans = [tr.translate(p) for p in parts]
        time.sleep(SLEEP)
        cls = "tip" if 'class="tip"' in html else "warning"
        return (
            f'<div class="{cls}">\n\n'
            + "\n\n".join(trans)
            + "\n\n</div>"
        )

    body = re.sub(
        r"<figcaption>[\s\S]*?</figcaption>",
        lambda m: trans_figcaption(m.group(0)),
        body,
    )
    body = re.sub(
        r'<div class="(?:tip|warning)">[\s\S]*?</div>',
        lambda m: trans_div(m.group(0)),
        body,
    )
    return body


def translate_alt_and_titles(body: str, tr: GoogleTranslator) -> str:
    def alt_repl(m: re.Match) -> str:
        alt = m.group(1)
        if len(alt) < 10:
            return m.group(0)
        return f'alt="{tr.translate(alt)}"'

    body = re.sub(r'alt="([^"]+)"', alt_repl, body)

    def title_repl(m: re.Match) -> str:
        t = m.group(1)
        if len(t) < 10:
            return m.group(0)
        return f'title="{tr.translate(t)}"'

    body = re.sub(
        r'!\[[^\]]*\]\([^)]+\)\s+"([^"]+)"',
        lambda m: m.group(0).replace(
            f'"{m.group(1)}"', f'"{tr.translate(m.group(1))}"'
        )
        if len(m.group(1)) >= 10
        else m.group(0),
        body,
    )
    return body


def process_slug(slug: str, locale: str) -> None:
    if (locale, slug) in SKIP_EXISTING:
        print(f"skip hand {locale}/{slug}")
        return
    src = POSTS / f"{slug}.md"
    dest = I18N / locale / f"{slug}.md"
    if dest.exists() and dest.stat().st_size > 800 and slug != "crochet-christmas-gift-ideas":
        print(f"skip existing {locale}/{slug}")
        return
    if not src.exists():
        print(f"missing source {slug}")
        return
    text = src.read_text(encoding="utf-8")
    _, fm, body = split_frontmatter(text)
    tr = GoogleTranslator(source="en", target=locale)
    new_fm = translate_frontmatter(fm, tr, slug)
    time.sleep(SLEEP)
    new_body = translate_body(body, tr)
    new_body = translate_divs_and_figs(new_body, tr)
    new_body = translate_alt_and_titles(new_body, tr)
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_text(f"---\n{new_fm}\n---\n\n{new_body}", encoding="utf-8")
    print(f"wrote {dest.relative_to(ROOT)}")


def main() -> None:
    slugs = SLUGS
    if len(sys.argv) > 1:
        slugs = sys.argv[1:]
    for slug in slugs:
        for locale in LOCALES:
            try:
                process_slug(slug, locale)
            except Exception as e:
                print(f"ERROR {locale}/{slug}: {e}", file=sys.stderr)


if __name__ == "__main__":
    main()
