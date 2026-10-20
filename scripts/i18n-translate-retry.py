#!/usr/bin/env python3
"""Retry wrapper around i18n-translate-halloween-batch with backoff."""
from __future__ import annotations

import sys
import time

import i18n_translate_halloween_batch as batch

MAX_ATTEMPTS = 8
BASE_WAIT = 30


def process_with_retry(slug: str, locale: str) -> None:
    for attempt in range(1, MAX_ATTEMPTS + 1):
        try:
            batch.process_slug(slug, locale)
            return
        except Exception as e:
            wait = BASE_WAIT * attempt
            print(f"attempt {attempt} failed {locale}/{slug}: {e}", file=sys.stderr)
            if attempt == MAX_ATTEMPTS:
                raise
            print(f"sleep {wait}s", file=sys.stderr)
            time.sleep(wait)


def main() -> None:
    args = sys.argv[1:]
    locales = ["es"]
    if args and args[-1] in batch.LOCALES:
        locales = [args[-1]]
        args = args[:-1]
    slugs = args or [
        s for s in batch.SLUGS if s not in batch.SKIP_SLUGS
    ]
    for slug in slugs:
        for locale in locales:
            dest = batch.I18N / locale / f"{slug}.md"
            if dest.exists() and dest.stat().st_size > 8000:
                # likely already translated body
                text = dest.read_text(encoding="utf-8")
                if "translationOf:" in text and "## " in text and not text.split("---", 2)[2].lstrip().startswith("A "):
                    print(f"skip looks-done {locale}/{slug}")
                    continue
            process_with_retry(slug, locale)
            time.sleep(45)


if __name__ == "__main__":
    main()
