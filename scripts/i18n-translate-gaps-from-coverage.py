#!/usr/bin/env python3
"""Fill missing i18n files from planning/I18N_COVERAGE.json. Skips substantial existing bodies."""
from __future__ import annotations

import json
import re
import sys
import time
from pathlib import Path

from deep_translator import GoogleTranslator
from deep_translator.exceptions import TooManyRequests

ROOT = Path(__file__).resolve().parents[1]
POSTS = ROOT / "src" / "content" / "posts"
I18N = ROOT / "src" / "content" / "i18n"
COVERAGE = ROOT / "planning" / "I18N_COVERAGE.json"

CHUNK = 4500
SLEEP = 3.0
MIN_BODY = 500
MAX_RETRIES = 12


def body_length(text: str) -> int:
    if not text.startswith("---"):
        return len(text.strip())
    end = text.index("---", 3)
    return len(text[end + 3 :].strip())


def split_frontmatter(text: str) -> tuple[str, str]:
    if not text.startswith("---"):
        raise ValueError("No frontmatter")
    end = text.index("---", 3)
    return text[3:end].strip(), text[end + 3 :].lstrip("\n")


def tr_call(tr: GoogleTranslator, text: str) -> str:
    for attempt in range(MAX_RETRIES):
        try:
            if not text.strip():
                return text
            return tr.translate(text)
        except TooManyRequests:
            wait = min(90, 8 + attempt * 7)
            print(f"  rate limit, sleep {wait}s...", flush=True)
            time.sleep(wait)
        except Exception as e:
            if attempt == MAX_RETRIES - 1:
                raise
            print(f"  translate error {e}, retry...", flush=True)
            time.sleep(10)
    raise TooManyRequests()


def translate_field(value: str, tr: GoogleTranslator) -> str:
    value = value.strip()
    if not value or value.startswith("[") or value.startswith("{"):
        return value
    if value.startswith('"') and value.endswith('"'):
        inner = value[1:-1]
        return '"' + tr_call(tr, inner).replace('"', '\\"') + '"'
    return tr_call(tr, value)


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
                translated = ", ".join(f'"{tr_call(tr, t)}"' for t in tags)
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
                out.append(f'  - "{tr_call(tr, tag)}"')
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
    return f"{prefix}{tr_call(tr, title)}"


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
                    translated += tr_call(tr, piece) if piece.strip() else piece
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
            translated += tr_call(tr, piece) if piece.strip() else piece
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
        t = tr_call(tr, inner)
        cls = "warning" if "warning" in html else "tip"
        return f'<div class="{cls}">\n\n{t}\n\n</div>'

    return re.sub(r'<div class="(?:tip|warning)">[\s\S]*?</div>', trans_div, body)


def translate_figcaptions(body: str, tr: GoogleTranslator) -> str:
    def fc(m: re.Match) -> str:
        inner = m.group(1).strip()
        if len(inner) < 6:
            return m.group(0)
        return f"<figcaption>{tr_call(tr, inner)}</figcaption>"

    return re.sub(r"<figcaption>([\s\S]*?)</figcaption>", fc, body)


def translate_image_captions(body: str, tr: GoogleTranslator) -> str:
    def img(m: re.Match) -> str:
        alt, path, cap = m.group(1), m.group(2), m.group(3)
        alt_t = tr_call(tr, alt) if len(alt) > 10 else alt
        if cap:
            cap_t = tr_call(tr, cap)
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
        return f'alt="{tr_call(tr, s)}"'

    return re.sub(r'alt="([^"]+)"', alt, body)


def post_process_es(text: str) -> str:
    reps = [
        (r"## Frequently asked", "## Preguntas frecuentes"),
        (r"### Frequently asked", "### Preguntas frecuentes"),
        (r"\bIllustration\.", "Ilustración."),
        (r"\bConcept illustration\b", "Ilustración conceptual"),
        (r"\bUS terms\b", "Términos estadounidenses"),
        (r"single crochet", "punto bajo"),
        (r"Single crochet", "Punto bajo"),
        (r"half double crochet", "medio punto alto"),
        (r"Half double crochet", "Medio punto alto"),
        (r"double crochet", "punto alto"),
        (r"Double crochet", "Punto alto"),
        (r"\| sc \|", "| pb |"),
        (r"\| hdc \|", "| mb |"),
        (r"\| dc \|", "| pa |"),
        (r"\bsc2tog\b", "pb2j"),
        (r"\bsc3tog\b", "pb3j"),
        (r"\bhdc\b", "mb"),
        (r"\bHdc\b", "Mb"),
        (r"\b(\d+) sc\b", r"\1 pb"),
        (r"\bsc in\b", "pb en"),
        (r"\bSc in\b", "Pb en"),
        (r"\bch 1\b", "cad 1"),
        (r"\bCh 1\b", "Cad 1"),
        (r"\bchain 1\b", "cadena 1"),
        (r"\bChain 1\b", "Cadena 1"),
        (r"\| ch \|", "| cad |"),
        (r"\| sl st \|", "| pto resbalado |"),
    ]
    for pat, repl in reps:
        text = re.sub(pat, repl, text)
    return text


def post_process_fr(text: str) -> str:
    reps = [
        (r"## Frequently asked", "## Questions fréquentes"),
        (r"### Frequently asked", "### Questions fréquentes"),
        (r"\bIllustration\.", "Illustration."),
        (r"\bUS terms\b", "Termes américains"),
        (r"single crochet", "maille serrée"),
        (r"Single crochet", "Maille serrée"),
        (r"half double crochet", "demi-bride"),
        (r"Half double crochet", "Demi-bride"),
        (r"double crochet", "bride"),
        (r"Double crochet", "Bride"),
        (r"\| sc \|", "| ms |"),
        (r"\| hdc \|", "| m.b. |"),
        (r"\| dc \|", "| br |"),
        (r"\bsc2tog\b", "ms2ens"),
        (r"\bsc3tog\b", "ms3ens"),
        (r"\bhdc\b", "m.b."),
        (r"\bHdc\b", "M.b."),
        (r"\b(\d+) sc\b", r"\1 ms"),
        (r"\bsc in\b", "ms dans"),
        (r"\bSc in\b", "Ms dans"),
        (r"\bch 1\b", "ch 1"),
        (r"\| ch \|", "| ch |"),
        (r"\| sl st \|", "| ms serrée |"),
    ]
    for pat, repl in reps:
        text = re.sub(pat, repl, text)
    return text


def post_process_it(text: str) -> str:
    reps = [
        (r"## Frequently asked", "## Domande frequenti"),
        (r"### Frequently asked", "### Domande frequenti"),
        (r"\bIllustration\.", "Illustrazione."),
        (r"\bUS terms\b", "Termini americani"),
        (r"single crochet", "maglia bassa"),
        (r"Single crochet", "Maglia bassa"),
        (r"half double crochet", "mezza maglia alta"),
        (r"Half double crochet", "Mezza maglia alta"),
        (r"double crochet", "maglia alta"),
        (r"Double crochet", "Maglia alta"),
        (r"\| sc \|", "| mb |"),
        (r"\| hdc \|", "| m.a. |"),
        (r"\| dc \|", "| m.a.l. |"),
        (r"\bsc2tog\b", "mb2ins"),
        (r"\bsc3tog\b", "mb3ins"),
        (r"\bhdc\b", "m.a."),
        (r"\bHdc\b", "M.a."),
        (r"\b(\d+) sc\b", r"\1 mb"),
        (r"\bsc in\b", "mb in"),
        (r"\bSc in\b", "Mb in"),
        (r"\bch 1\b", "cat 1"),
        (r"\bCh 1\b", "Cat 1"),
        (r"\bchain 1\b", "catenella 1"),
        (r"\bChain 1\b", "Catenella 1"),
        (r"\| ch \|", "| cat |"),
        (r"\| sl st \|", "| maglia bassissima |"),
    ]
    for pat, repl in reps:
        text = re.sub(pat, repl, text)
    return text


POST = {"es": post_process_es, "fr": post_process_fr, "it": post_process_it}


def process(slug: str, locale: str) -> None:
    dest = I18N / locale / f"{slug}.md"
    if dest.exists():
        existing = dest.read_text(encoding="utf-8")
        if body_length(existing) > MIN_BODY:
            print(f"skip {locale}/{slug} (existing body)")
            return
    src = POSTS / f"{slug}.md"
    if not src.exists():
        print(f"missing source {slug}")
        return
    print(f"translate {locale}/{slug}...", flush=True)
    text = src.read_text(encoding="utf-8")
    fm, body = split_frontmatter(text)
    tr = GoogleTranslator(source="en", target=locale)
    new_fm = translate_frontmatter(fm, tr, slug)
    time.sleep(SLEEP)
    new_body = translate_body(body, tr)
    new_body = translate_divs(new_body, tr)
    new_body = translate_figcaptions(new_body, tr)
    new_body = translate_image_captions(new_body, tr)
    new_body = translate_alt_attrs(new_body, tr)
    pp = POST[locale]
    new_body = pp(new_body)
    new_fm = pp(new_fm)
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_text(f"---\n{new_fm}\n---\n\n{new_body}", encoding="utf-8")
    print(f"wrote {dest.relative_to(ROOT)} ({dest.stat().st_size} bytes)", flush=True)


def main() -> None:
    data = json.loads(COVERAGE.read_text(encoding="utf-8"))
    locales = sys.argv[1:] if len(sys.argv) > 1 else ["es", "fr", "it"]
    for locale in locales:
        if locale not in data["locales"]:
            continue
        slugs = data["locales"][locale]["missingSlugs"]
        for slug in slugs:
            try:
                process(slug, locale)
            except Exception as e:
                print(f"ERROR {locale}/{slug}: {e}", file=sys.stderr, flush=True)


if __name__ == "__main__":
    main()
