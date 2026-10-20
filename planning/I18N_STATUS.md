# Multilingual implementation status

**Updated:** 2026-10-20  
**Deploy rule:** Locales stay `noindex` until article coverage is 100%. Do not announce the site as fully multilingual until then.

## Done

| Item | Status |
|---|---|
| Phase 1 audit | `planning/I18N_AUDIT.md` |
| Astro `i18n` routing (`en` unprefixed; `/es/` `/fr/` `/it/`) | Live in `astro.config.mjs` |
| UI dictionaries (en/es/fr/it) | `src/i18n/ui.ts` |
| Path helpers + language switcher | `src/i18n/`, `LanguageSwitcher.astro` in header |
| Locale article routes | `src/pages/[lang]/[slug].astro` |
| Missing-translation page (no silent EN under `/es/`) | Built into `[slug].astro` |
| Coverage script | `node scripts/i18n-coverage.mjs` → `planning/I18N_COVERAGE.json` |
| Production build with i18n scaffolding | **300 pages**, build OK |
| Non-EN pages | `noindex` until coverage complete |

## In progress

- Full translation of **69** published English articles × **3** locales (**207** files)
- Parallel translation agents writing to `src/content/i18n/{es,fr,it}/`
- Footer / cookie consent / tool pages / course page localization
- Locale-aware sitemap (enable only at 100% coverage)

## Counts (refresh with coverage script)

See `planning/I18N_COVERAGE.json`.

## Not done yet (must finish before “complete”)

1. 100% article translations es/fr/it  
2. Localized static pages: start-here, tutorials, charts, tools, about, contact, legal, 404  
3. Localized Footer + CookieConsent strings wired end-to-end  
4. Localized LEARNING_PATH stage blurbs  
5. RSS per locale (optional but preferred)  
6. Remove `localeGateNoindex` only after coverage = 100%  
7. Deploy with approval  

## Exact URLs (once translations exist)

- `https://www.crochetexplained.com/`
- `https://www.crochetexplained.com/es/`
- `https://www.crochetexplained.com/fr/`
- `https://www.crochetexplained.com/it/`
- Article example: `/how-to-crochet-a-plastic-bag-holder/` ↔ `/es/how-to-crochet-a-plastic-bag-holder/`
