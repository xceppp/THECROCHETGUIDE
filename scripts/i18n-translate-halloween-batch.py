#!/usr/bin/env python3
"""One-off batch EN→es/fr/it for Halloween slugs. Preserves markdown structure."""
from __future__ import annotations

import re
import sys
import time
from pathlib import Path

from deep_translator import MyMemoryTranslator

ROOT = Path(__file__).resolve().parents[1]
POSTS = ROOT / "src" / "content" / "posts"
I18N = ROOT / "src" / "content" / "i18n"

SLUGS = [
    "halloween-crochet-wallets",
    "halloween-crochet-card-wallet",
    "ghost-crochet-wallet",
    "ghost-crochet-mini-wallet",
    "pumpkin-crochet-wallet",
    "witch-hat-crochet-wallet",
    "spiderweb-crochet-wallet",
    "black-cat-crochet-wallet",
    "halloween-crochet-airpods-case",
    "gothic-bat-earbuds-pouch",
    "halloween-granny-square-variations",
    "free-pattern-halloween-coasters",
]

LOCALES = {"es": "es", "fr": "fr", "it": "it"}

SKIP_SLUGS = {
    "halloween-granny-square-variations",
    "ghost-crochet-mini-wallet",
    "halloween-crochet-card-wallet",
    "free-pattern-halloween-coasters",
    "gothic-bat-earbuds-pouch",
}  # already hand-translated

CHUNK = 3500
SLEEP = 3.5


def split_frontmatter(text: str) -> tuple[str, str, str]:
    if not text.startswith("---"):
        raise ValueError("No frontmatter")
    end = text.index("---", 3)
    fm = text[3:end].strip()
    body = text[end + 3 :].lstrip("\n")
    return text[: end + 3], fm, body


def translate_field(value: str, tr: MyMemoryTranslator) -> str:
    value = value.strip()
    if not value or value.startswith("[") or value.startswith("{"):
        return value
    if value.startswith('"') and value.endswith('"'):
        inner = value[1:-1]
        return '"' + tr.translate(inner) + '"'
    return tr.translate(value)


def translate_frontmatter(fm: str, tr: MyMemoryTranslator, slug: str) -> str:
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
        if m and m.group(2) in ("title", "description", "quickAnswer"):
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
        out.append(f'translationOf: "{slug}"')
    return "\n".join(out)


def protect_segments(text: str) -> tuple[str, list[tuple[str, str]]]:
    """Replace non-translatable blocks with placeholders."""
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
        r"\*\*Rows? \d+[–\-][^*]+\*\*",
        r"\*\*Rnd \d+[^*]*\*\*",
        r"\*\*Round \d+[^*]*\*\*",
        r"\*\*Row \d+[^*]*\*\*",
        r"\*\*Stage \d+[^*]*\*\*",
        r"\(\d+\)",
        r"US G/6 \(4\.0 mm\)",
        r"\d+ sc",
        r"\d+ dc",
        r"ch \d+",
        r"sc2tog",
    ]
    out = text
    for pat in patterns:
        out = re.sub(pat, repl, out, flags=re.IGNORECASE)
    return out, protected


def restore_segments(text: str, protected: list[tuple[str, str]]) -> str:
    for token, original in protected:
        text = text.replace(token, original)
    return text


def translate_body(body: str, tr: MyMemoryTranslator) -> str:
    parts = re.split(r"(\n##+ .+\n)", body)
    chunks_out: list[str] = []
    for part in parts:
        if not part.strip():
            chunks_out.append(part)
            continue
        if part.startswith("\n##") or part.startswith("##"):
            m = re.match(r"^(#+\s+)(.+)(\n?)$", part.strip(), re.DOTALL)
            if m:
                hashes, title, nl = m.group(1), m.group(2), m.group(3) or "\n"
                chunks_out.append(f"\n{hashes}{tr.translate(title)}{nl}")
                time.sleep(SLEEP)
            else:
                chunks_out.append(part)
            continue
        protected, store = protect_segments(part)
        translated = ""
        for i in range(0, len(protected), CHUNK):
            piece = protected[i : i + CHUNK]
            if piece.strip():
                translated += tr.translate(piece)
            else:
                translated += piece
            time.sleep(SLEEP)
        chunks_out.append(restore_segments(translated, store))
    return "".join(chunks_out)


def translate_divs_and_figs(body: str, tr: MyMemoryTranslator) -> str:
    """Second pass: translate tip/warning/figcaption/caption text only."""

    def trans_inner(html: str) -> str:
        inner = re.sub(r"<[^>]+>", " ", html)
        inner = re.sub(r"\s+", " ", inner).strip()
        if not inner or len(inner) < 8:
            return html
        t = tr.translate(inner)
        # Only replace text nodes crudely for figcaption
        if html.startswith("<figcaption>"):
            return f"<figcaption>{t}</figcaption>"
        if "class=\"tip\"" in html or "class=\"warning\"" in html:
            return re.sub(
                r">([^<]+)<",
                lambda m: ">" + (tr.translate(m.group(1).strip()) if m.group(1).strip() else m.group(1)) + "<",
                html,
                count=1,
            )
        return html

    for pat in [r"<figcaption>[\s\S]*?</figcaption>", r"<div class=\"(?:tip|warning)\">[\s\S]*?</div>"]:
        body = re.sub(pat, lambda m: trans_inner(m.group(0)), body)
        time.sleep(SLEEP)
    return body


def translate_alt(body: str, tr: MyMemoryTranslator) -> str:
    def alt_repl(m: re.Match) -> str:
        alt = m.group(1)
        if len(alt) < 12:
            return m.group(0)
        return f'alt="{tr.translate(alt)}"'

    return re.sub(r'alt="([^"]+)"', alt_repl, body)


def process_slug(slug: str, locale: str) -> None:
    if slug in SKIP_SLUGS:
        dest = I18N / locale / f"{slug}.md"
        if dest.exists():
            print(f"skip existing hand {locale}/{slug}")
            return
    src = POSTS / f"{slug}.md"
    dest = I18N / locale / f"{slug}.md"
    if dest.exists() and dest.stat().st_size > 500:
        body_peek = dest.read_text(encoding="utf-8").split("---", 2)[-1][:80].lower()
        if "translationof" in dest.read_text(encoding="utf-8").lower() and not body_peek.startswith(
            "\na ghost wallet"
        ) and not body_peek.startswith("\na halloween wallet"):
            print(f"skip existing {locale}/{slug}")
            return
    text = src.read_text(encoding="utf-8")
    _, fm, body = split_frontmatter(text)
    lang = {"es": "spanish", "fr": "french", "it": "italian"}.get(locale, locale)
    tr = MyMemoryTranslator(source="english", target=lang)
    new_fm = translate_frontmatter(fm, tr, slug)
    time.sleep(SLEEP)
    new_body = translate_body(body, tr)
    new_body = translate_divs_and_figs(new_body, tr)
    new_body = translate_alt(new_body, tr)
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_text(f"---\n{new_fm}\n---\n\n{new_body}", encoding="utf-8")
    print(f"wrote {dest.relative_to(ROOT)}")


def main() -> None:
    slugs = SLUGS
    locales_to_run = list(LOCALES.keys())
    args = sys.argv[1:]
    if args and args[-1] in LOCALES:
        locales_to_run = [args[-1]]
        args = args[:-1]
    if args:
        slugs = [s for s in args if s in SLUGS]
    for slug in slugs:
        for locale in locales_to_run:
            try:
                process_slug(slug, locale)
            except Exception as e:
                print(f"ERROR {locale}/{slug}: {e}", file=sys.stderr)


if __name__ == "__main__":
    main()
