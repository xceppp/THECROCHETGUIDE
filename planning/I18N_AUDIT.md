# Multilingual audit — Crochet Explained

**Date:** 2026-10-20  
**Status:** Phase 1 complete — implementation in progress  
**Rule:** Do not expose incomplete locales in the sitemap until coverage is 100%.

## Stack

- Astro 5 static + Tailwind 4 + Markdown content collections
- Site: `https://www.crochetexplained.com`
- No existing i18n / hreflang / locale routing

## Content inventory (English)

| Kind | Count | Notes |
|---|---|---|
| Published posts | **69** | `draft: false` |
| Draft posts | 10 | Stay EN-only until published |
| Categories | 4 | charts 3, skills 26, patterns 38, gear 2 |
| Learning path lessons | 12 | 6 stages × 2 in `LEARNING_PATH` |
| Interactive tools | 3 | gauge calculator, stitch counter, pattern practice |
| Static pages | 15+ | home, about, contact, start-here, listings, privacy/terms, 404, author |

## Routes today (all English, no prefix)

- `/`, `/start-here/`, `/tutorials/`, `/charts/`, `/free-patterns/`, `/gear/`
- `/articles/`, `/[slug]/`
- `/crochet-gauge-calculator/`, `/crochet-stitch-counter/`, `/crochet-pattern-practice/`
- `/about/`, `/contact/`, `/author/amine/`, `/disclosures/`
- `/privacy-policy/`, `/privacy-eu/`, `/privacy-us/`, `/terms/`, `/cookie-settings/`
- `/rss.xml`, sitemap via `@astrojs/sitemap`

## Hardcoded English hotspots

- `src/config.ts` — SITE, NAV, CATEGORIES, LEARNING_PATH
- `src/layouts/BaseLayout.astro` — `og:locale` fixed `en_US`, meta chrome
- `src/components/Header.astro`, `Footer.astro`, `CookieConsent.astro`
- `PostCard`, `CategoryListing`, `StepNav`, `ArticleToolbar`, search UI
- Consent copy in `src/scripts/consent.ts`
- All Markdown bodies + image titles/alts

## SEO today

- Self-canonical via `absoluteCanonical(pathname)` — good base for per-locale canonicals
- No `hreflang`
- `og:locale` always `en_US`
- Sitemap is single-locale; article `lastmod` keyed by English slug only

## Analytics / ads (must preserve)

- GA4 `G-WSPK5DR3Z5`, GTM `GTM-5PCLM4W5`, AdSense `ca-pub-5737689254964633`
- Consent Mode timing in `consent.ts` — localize strings only; do not reset saved consent on language change

## Target locales

| Code | URL prefix | UI label | Crochet terms convention |
|---|---|---|---|
| `en` | none (default) | English | US (sc / hdc / dc) |
| `es` | `/es/` | Español | Latin American common (pb / mb / pa) + glossary |
| `fr` | `/fr/` | Français | Standard FR (ms / mb / db) + glossary |
| `it` | `/it/` | Italiano | Standard IT (mb / m.a. / m.a.l.) + glossary |

## Coverage target

- EN pages: unchanged
- ES / FR / IT: 100% of published public surface (69 posts + all chrome + tools + course + legal)
- Incomplete translations must not appear in sitemap or language switcher destinations until ready

## Implementation plan (locked)

1. Astro `i18n` with `prefixDefaultLocale: false`
2. UI dictionaries in `src/i18n/`
3. Translated posts in `src/content/i18n/{es,fr,it}/*.md` (same slug as EN)
4. Shared page views + thin locale route shells
5. Language switcher preserves article slug
6. hreflang + self-canonical + localized OG
7. Locale-scoped search index
8. QA script + coverage report before enabling sitemap for locales
