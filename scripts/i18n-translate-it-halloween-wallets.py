#!/usr/bin/env python3
"""EN→it for Halloween wallet/coaster slugs. Preserves paths; post-processes IT crochet voice."""
from __future__ import annotations

import re
import sys
import time
from pathlib import Path

from deep_translator import GoogleTranslator

ROOT = Path(__file__).resolve().parents[1]
POSTS = ROOT / "src" / "content" / "posts"
I18N = ROOT / "src" / "content" / "i18n" / "it"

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

CHUNK = 4500
SLEEP = 2.0


def tr_translate(tr: GoogleTranslator, text: str, retries: int = 8) -> str:
    from deep_translator.exceptions import TooManyRequests

    for attempt in range(retries):
        try:
            return tr.translate(text)
        except TooManyRequests:
            time.sleep(min(60, 5 * (attempt + 1)))
    return tr.translate(text)


def split_frontmatter(text: str) -> tuple[str, str]:
    if not text.startswith("---"):
        raise ValueError("No frontmatter")
    end = text.index("---", 3)
    fm = text[3:end].strip()
    body = text[end + 3 :].lstrip("\n")
    return fm, body


def translate_field(value: str, tr: GoogleTranslator) -> str:
    value = value.strip()
    if not value or value.startswith("[") or value.startswith("{"):
        return value
    if value.startswith('"') and value.endswith('"'):
        inner = value[1:-1]
        return '"' + tr_translate(tr, inner).replace('"', '\\"') + '"'
    return tr_translate(tr, value)


def translate_frontmatter(fm: str, tr: GoogleTranslator, slug: str) -> str:
    lines = fm.split("\n")
    out: list[str] = []
    in_tags = False
    tag_inline = False
    for line in lines:
        if line.strip().startswith("translationOf:"):
            out.append(f'translationOf: "{slug}"')
            continue
        if line.strip().startswith("tags:"):
            in_tags = True
            rest = line.split(":", 1)[1].strip()
            if rest.startswith("["):
                tag_inline = True
                inner = rest.strip("[]")
                tags = [t.strip().strip('"') for t in inner.split(",") if t.strip()]
                translated = ", ".join(f'"{tr_translate(tr, t)}"' for t in tags)
                out.append(f"tags: [{translated}]")
                if rest.endswith("]"):
                    in_tags = False
                    tag_inline = False
            else:
                out.append(line)
            continue
        if in_tags and not tag_inline:
            if line.strip().startswith("- "):
                tag = line.strip()[2:].strip('"')
                out.append(f'  - "{tr_translate(tr, tag)}"')
            else:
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
    if not any(l.strip().startswith("translationOf:") for l in out):
        out.append(f'translationOf: "{slug}"')
    return "\n".join(out)


def protect_segments(text: str) -> tuple[str, list[tuple[str, str]]]:
    protected: list[tuple[str, str]] = []

    def repl(m: re.Match) -> str:
        token = f"⟦P{len(protected)}⟧"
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
        r"https?://[^\s\"')]+",
        r"\*\*(?:Row|Rows|Rnd|Round|Stage|Foundation|Checkpoint)[^*]*\*\*",
        r"\|\s*---\s*\|",
        r"⟦P\d+⟧",
    ]
    out = text
    for pat in patterns:
        out = re.sub(pat, repl, out, flags=re.IGNORECASE)
    return out, protected


def restore_segments(text: str, protected: list[tuple[str, str]]) -> str:
    for token, original in protected:
        text = text.replace(token, original)
    return text


def translate_heading(line: str, tr: GoogleTranslator) -> str:
    m = re.match(r"^(#{1,6}\s+)(.+)$", line.strip())
    if not m:
        return line
    prefix, title = m.group(1), m.group(2)
    if title.startswith("⟦"):
        return line
    return f"{prefix}{tr_translate(tr, title)}"


def translate_body(body: str, tr: GoogleTranslator) -> str:
    lines = body.split("\n")
    out_lines: list[str] = []
    buf: list[str] = []
    for line in lines:
        if re.match(r"^#{1,6}\s+", line):
            if buf:
                chunk = "\n".join(buf)
                protected, store = protect_segments(chunk)
                translated = ""
                for i in range(0, len(protected), CHUNK):
                    piece = protected[i : i + CHUNK]
                    translated += tr_translate(tr, piece) if piece.strip() else piece
                    time.sleep(SLEEP)
                out_lines.append(restore_segments(translated, store))
                buf = []
            out_lines.append(translate_heading(line, tr))
            time.sleep(SLEEP)
        else:
            buf.append(line)
    if buf:
        chunk = "\n".join(buf)
        protected, store = protect_segments(chunk)
        translated = ""
        for i in range(0, len(protected), CHUNK):
            piece = protected[i : i + CHUNK]
            translated += tr_translate(tr, piece) if piece.strip() else piece
            time.sleep(SLEEP)
        out_lines.append(restore_segments(translated, store))
    return "\n".join(out_lines)


def translate_divs(body: str, tr: GoogleTranslator) -> str:
    def trans_div(m: re.Match) -> str:
        html = m.group(0)
        inner = re.sub(r"<[^>]+>", " ", html)
        inner = re.sub(r"\s+", " ", inner).strip()
        if not inner:
            return html
        t = tr_translate(tr, inner)
        cls = "warning" if "warning" in html else "tip"
        return f'<div class="{cls}">\n\n{t}\n\n</div>'

    return re.sub(r'<div class="(?:tip|warning)">[\s\S]*?</div>', trans_div, body)


def translate_figcaptions(body: str, tr: GoogleTranslator) -> str:
    def fc(m: re.Match) -> str:
        inner = m.group(1).strip()
        if len(inner) < 6:
            return m.group(0)
        return f"<figcaption>{tr_translate(tr, inner)}</figcaption>"

    return re.sub(r"<figcaption>([\s\S]*?)</figcaption>", fc, body)


def translate_image_captions(body: str, tr: GoogleTranslator) -> str:
    def img(m: re.Match) -> str:
        alt, path, cap = m.group(1), m.group(2), m.group(3)
        alt_t = tr_translate(tr, alt) if len(alt) > 10 else alt
        if cap:
            cap_t = tr_translate(tr, cap)
            return f'![{alt_t}]({path} "{cap_t}")'
        return f"![{alt_t}]({path})"

    return re.sub(
        r'!\[([^\]]*)\]\(([^)]+)\)(?:\s+"([^"]*)")?',
        img,
        body,
    )


def translate_alt_attrs(body: str, tr: GoogleTranslator) -> str:
    def alt(m: re.Match) -> str:
        s = m.group(1)
        if len(s) < 15:
            return m.group(0)
        return f'alt="{tr_translate(tr, s)}"'

    return re.sub(r'alt="([^"]+)"', alt, body)


def post_process_it(text: str) -> str:
    """Align with src/content/i18n/it voice; keep US pattern abbreviations in tables."""
    reps = [
        (r"\bDomande frequenti\b", "Domande frequenti"),
        (r"## Frequently asked", "## Domande frequenti"),
        (r"### Frequently asked", "### Domande frequenti"),
        (r"\bIllustration\.", "Illustrazione."),
        (r"\bDiagram\.", "Diagramma."),
        (r"\bConcept illustration\b", "Illustrazione concettuale"),
        (r"\bUS terms\b", "Termini americani"),
        (r"\bUS terms\.", "Termini americani."),
        (r"Termini USA", "Termini americani"),
        (r"\bBeginner\b", "Principiante"),
        (r"\bIntermediate\b", "Intermedio"),
        (r"single crochet", "maglia bassa"),
        (r"Single crochet", "Maglia bassa"),
        (r"half double crochet", "mezza maglia alta"),
        (r"Half double crochet", "Mezza maglia alta"),
        (r"double crochet", "maglia alta lunga"),
        (r"Double crochet", "Maglia alta lunga"),
        (r"maglia bassa two together", "due maglie basse insieme"),
        (r"maglia bassa three together", "tre maglie basse insieme"),
        (r"\| sc \|", "| mb |"),
        (r"\| sc2tog \|", "| mb2ins |"),
        (r"\| sc3tog \|", "| mb3ins |"),
        (r"\| hdc \|", "| m.a. |"),
        (r"\bsc in\b", "mb in"),
        (r"\bSc in\b", "Mb in"),
        (r"\b2 sc\b", "2 mb"),
        (r"\b3 sc\b", "3 mb"),
        (r"\b4 sc\b", "4 mb"),
        (r"\b5 sc\b", "5 mb"),
        (r"\b6 sc\b", "6 mb"),
        (r"\b7 sc\b", "7 mb"),
        (r"\b8 sc\b", "8 mb"),
        (r"\b9 sc\b", "9 mb"),
        (r"\b10 sc\b", "10 mb"),
        (r"\b11 sc\b", "11 mb"),
        (r"\b12 sc\b", "12 mb"),
        (r"\b13 sc\b", "13 mb"),
        (r"\b14 sc\b", "14 mb"),
        (r"\b15 sc\b", "15 mb"),
        (r"\b16 sc\b", "16 mb"),
        (r"\b17 sc\b", "17 mb"),
        (r"\b18 sc\b", "18 mb"),
        (r"\bsc 6\b", "mb 6"),
        (r"\bsc 7\b", "mb 7"),
        (r"\bSc 6\b", "Mb 6"),
        (r"\bsc2tog\b", "mb2ins"),
        (r"\bsc3tog\b", "mb3ins"),
        (r"\bhdc\b", "m.a."),
        (r"\bHdc\b", "M.a."),
        (r"\bch 1\b", "cat 1"),
        (r"\bCh 1\b", "Cat 1"),
        (r"\bchain 1\b", "catenella 1"),
        (r"\bChain 1\b", "Catenella 1"),
        (r"\| ch \|", "| cat |"),
        (r"\| sl st \|", "| maglia bassissima |"),
        (r"Maglia bassa in maglia bassa", "Maglia bassa"),
        (r"maglia bassa in maglia bassa", "maglia bassa"),
    ]
    for pat, repl in reps:
        text = re.sub(pat, repl, text)
    # Restore abbrev table meanings that should stay bilingual
    text = text.replace("| mb | single crochet |", "| mb | maglia bassa |")
    text = text.replace("| mb2ins |", "| sc2tog |")
    text = text.replace("mb2ins", "sc2tog")
    text = text.replace("mb3ins", "sc3tog")
    return text


def process(slug: str) -> None:
    src = POSTS / f"{slug}.md"
    dest = I18N / f"{slug}.md"
    if dest.exists() and dest.stat().st_size > 8000:
        print(f"skip existing {dest.relative_to(ROOT)}")
        return
    text = src.read_text(encoding="utf-8")
    fm, body = split_frontmatter(text)
    tr = GoogleTranslator(source="en", target="it")
    new_fm = translate_frontmatter(fm, tr, slug)
    time.sleep(SLEEP)
    new_body = translate_body(body, tr)
    new_body = translate_divs(new_body, tr)
    new_body = translate_figcaptions(new_body, tr)
    new_body = translate_image_captions(new_body, tr)
    new_body = translate_alt_attrs(new_body, tr)
    new_body = post_process_it(new_body)
    new_fm = post_process_it(new_fm)
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_text(f"---\n{new_fm}\n---\n\n{new_body}", encoding="utf-8")
    print(f"wrote {dest.relative_to(ROOT)} ({dest.stat().st_size} bytes)")


def main() -> None:
    slugs = SLUGS
    if len(sys.argv) > 1:
        slugs = [s for s in sys.argv[1:] if s in SLUGS]
    for slug in slugs:
        try:
            process(slug)
        except Exception as e:
            print(f"ERROR {slug}: {e}", file=sys.stderr)
            raise


if __name__ == "__main__":
    main()
