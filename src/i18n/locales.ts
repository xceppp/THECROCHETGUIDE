export const LOCALES = ["en", "es", "fr", "it"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

/**
 * Locales search engines may index. Spanish, French, and Italian stay out of
 * this list until a language-quality review says they can be indexed. While
 * they are omitted they stay noindex and are left out of hreflang and the
 * sitemap. Add a code here only when that locale should be indexed.
 */
export const INDEXABLE_LOCALES: readonly Locale[] = ["en"];

export const LOCALE_LABELS: Record<Locale, string> = {
  en: "English",
  es: "Español",
  fr: "Français",
  it: "Italiano",
};

/** BCP 47 tags for html lang + Open Graph */
export const LOCALE_TAGS: Record<Locale, string> = {
  en: "en-US",
  es: "es",
  fr: "fr",
  it: "it",
};

export const OG_LOCALES: Record<Locale, string> = {
  en: "en_US",
  es: "es_ES",
  fr: "fr_FR",
  it: "it_IT",
};

/** Crochet terminology convention shown in each locale’s abbreviation glossary */
export const TERMINOLOGY_NOTE: Record<Locale, string> = {
  en: "U.S. crochet terms (sc, hdc, dc).",
  es: "Términos de crochet de uso común en América Latina (pb, mb, pa). Se indica el equivalente EE. UU. cuando importa.",
  fr: "Termes de crochet français standard (ms, m.b., br). L’équivalent américain est indiqué si nécessaire.",
  it: "Termini italiani standard (mb, m.a., m.a.l.). L’equivalente USA è indicato dove serve.",
};

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}
