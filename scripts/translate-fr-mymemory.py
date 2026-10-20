#!/usr/bin/env python3
"""Fallback EN→fr via MyMemory (rate-limited). Same structure as wallet batch."""
from __future__ import annotations

import json
import re
import sys
import time
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
POSTS = ROOT / "src" / "content" / "posts"
I18N = ROOT / "src" / "content" / "i18n" / "fr"

SLUGS = [
    "halloween-crochet-wallets",
    "ghost-crochet-wallet",
    "pumpkin-crochet-wallet",
    "witch-hat-crochet-wallet",
    "spiderweb-crochet-wallet",
    "black-cat-crochet-wallet",
    "halloween-crochet-airpods-case",
]

CHUNK = 400
SLEEP = 1.5


def split_frontmatter(text: str) -> tuple[str, str]:
    end = text.index("---", 3)
    return text[3:end].strip(), text[end + 3 :].lstrip("\n")


def my_tr(text: str) -> str:
    if not text.strip():
        return text
    q = urllib.parse.quote(text[:4500])
    url = f"https://api.mymemory.translated.net/get?q={q}&langpair=en|fr"
    for attempt in range(5):
        try:
            with urllib.request.urlopen(url, timeout=60) as resp:
                data = json.load(resp)
            out = data.get("responseData", {}).get("translatedText", text)
            if out and "MYMEMORY WARNING" not in out.upper():
                return out
        except Exception:
            pass
        time.sleep(SLEEP * (attempt + 2))
    return text


def translate_fm(fm: str, slug: str) -> str:
    lines = fm.split("\n")
    out = []
    in_tags = False
    has_tr = False
    for line in lines:
        if line.strip().startswith("translationOf:"):
            has_tr = True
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
        m = re.match(r"^(\s*)(title|description|quickAnswer|time|size|yarn|hook|yardage):\s*(\".*\")", line)
        if m:
            indent, key, val = m.groups()
            inner = val[1:-1]
            out.append(f'{indent}{key}: "{my_tr(inner)}"')
            time.sleep(SLEEP)
            continue
        out.append(line)
    if not has_tr:
        out.append(f'translationOf: "{slug}"')
    return "\n".join(out)


def translate_body(body: str) -> str:
    parts = re.split(r"(\n#{1,6} .+\n)", body)
    out = []
    for part in parts:
        if re.match(r"\n?#{1,6} ", part):
            h = part.strip()
            lvl, title = h.split(" ", 1)
            out.append(f"\n{lvl} {my_tr(title)}\n")
            time.sleep(SLEEP)
            continue
        if not part.strip():
            out.append(part)
            continue
        buf = ""
        for i in range(0, len(part), CHUNK):
            buf += my_tr(part[i : i + CHUNK])
            time.sleep(SLEEP)
        out.append(buf)
    return "".join(out)


def postprocess(t: str) -> str:
    reps = [
        ("Diagram. ", "Diagramme. "),
        ("Illustration. ", "Illustration. "),
        ("single crochet", "maille serrée"),
        ("Single crochet", "Maille serrée"),
        ("half double crochet", "demi-bride"),
        ("Half double crochet", "Demi-bride"),
    ]
    for a, b in reps:
        t = t.replace(a, b)
    return t


def go(slug: str) -> None:
    src = POSTS / f"{slug}.md"
    dest = I18N / f"{slug}.md"
    fm, body = split_frontmatter(src.read_text(encoding="utf-8"))
    new_fm = translate_fm(fm, slug)
    new_body = translate_body(body)
    dest.write_text(f"---\n{postprocess(new_fm)}\n---\n\n{postprocess(new_body)}", encoding="utf-8")
    print(f"wrote {dest} ({dest.stat().st_size})")


if __name__ == "__main__":
    for slug in (sys.argv[1:] or SLUGS):
        go(slug)
