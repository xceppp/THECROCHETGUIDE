export {
  LOCALES,
  DEFAULT_LOCALE,
  INDEXABLE_LOCALES,
  LOCALE_LABELS,
  LOCALE_TAGS,
  OG_LOCALES,
  TERMINOLOGY_NOTE,
  isLocale,
  type Locale,
} from "./locales";

export {
  normalizePath,
  localeFromPath,
  stripLocalePrefix,
  localizePath,
  switchLocalePath,
  absoluteLocalizedUrl,
} from "./paths";

export { t, UI, type UiKey } from "./ui";
// UiKey re-exported for typed dictionary lookups in components.

import type { CategoryId } from "../config";
import { t, type UiKey } from "./ui";
import type { Locale } from "./locales";
import { localizePath } from "./paths";

const CATEGORY_KEYS: Record<
  CategoryId,
  { label: UiKey; blurb: UiKey; href: string }
> = {
  charts: {
    label: "cat.charts",
    blurb: "cat.charts.blurb",
    href: "/charts/",
  },
  skills: {
    label: "cat.skills",
    blurb: "cat.skills.blurb",
    href: "/tutorials/",
  },
  patterns: {
    label: "cat.patterns",
    blurb: "cat.patterns.blurb",
    href: "/free-patterns/",
  },
  gear: {
    label: "cat.gear",
    blurb: "cat.gear.blurb",
    href: "/gear/",
  },
};

export function localizedCategories(locale: Locale) {
  return (Object.keys(CATEGORY_KEYS) as CategoryId[]).map((id) => {
    const meta = CATEGORY_KEYS[id];
    return {
      id,
      label: t(locale, meta.label),
      blurb: t(locale, meta.blurb),
      href: localizePath(meta.href, locale),
    };
  });
}

export function localizedNav(locale: Locale) {
  return [
    { label: t(locale, "nav.startHere"), href: localizePath("/start-here/", locale) },
    { label: t(locale, "nav.tutorials"), href: localizePath("/tutorials/", locale) },
    { label: t(locale, "nav.charts"), href: localizePath("/charts/", locale) },
    { label: t(locale, "nav.patterns"), href: localizePath("/free-patterns/", locale) },
    { label: t(locale, "nav.premium"), href: localizePath("/premium-patterns/", locale) },
    { label: t(locale, "nav.gear"), href: localizePath("/gear/", locale) },
    { label: t(locale, "nav.about"), href: localizePath("/about/", locale) },
  ];
}

export function categoryLabel(locale: Locale, id: CategoryId): string {
  return t(locale, CATEGORY_KEYS[id].label);
}
