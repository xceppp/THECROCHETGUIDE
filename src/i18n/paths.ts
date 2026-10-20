import { DEFAULT_LOCALE, isLocale, type Locale } from "./locales";

/** Strip trailing slash except for root. */
export function normalizePath(pathname: string): string {
  const clean = pathname.split("?")[0]?.split("#")[0] || "/";
  if (clean === "/") return "/";
  return clean.replace(/\/+$/, "") || "/";
}

/** Detect locale from a pathname. Default English has no prefix. */
export function localeFromPath(pathname: string): Locale {
  const parts = normalizePath(pathname).split("/").filter(Boolean);
  const first = parts[0];
  if (first && isLocale(first) && first !== DEFAULT_LOCALE) return first;
  return DEFAULT_LOCALE;
}

/** Path without the locale prefix (always starts with /). */
export function stripLocalePrefix(pathname: string): string {
  const norm = normalizePath(pathname);
  const parts = norm.split("/").filter(Boolean);
  if (parts[0] && isLocale(parts[0]) && parts[0] !== DEFAULT_LOCALE) {
    const rest = parts.slice(1).join("/");
    return rest ? `/${rest}/` : "/";
  }
  return norm === "/" ? "/" : `${norm}/`;
}

/** Prefix a site-root path with the locale (English unchanged). */
export function localizePath(path: string, locale: Locale): string {
  const bare = stripLocalePrefix(path);
  if (locale === DEFAULT_LOCALE) return bare;
  if (bare === "/") return `/${locale}/`;
  return `/${locale}${bare}`;
}

/**
 * Switch the current pathname to another locale, preserving the article slug
 * or static page path.
 */
export function switchLocalePath(pathname: string, target: Locale): string {
  return localizePath(stripLocalePrefix(pathname), target);
}

/** Absolute URL for a localized path. */
export function absoluteLocalizedUrl(
  path: string,
  locale: Locale,
  site = "https://www.crochetexplained.com",
): string {
  return new URL(localizePath(path, locale), site).href;
}
