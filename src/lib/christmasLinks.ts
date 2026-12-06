import { DEFAULT_LOCALE, localizePath, type Locale } from "../i18n";
import { getLocalizedPost } from "./i18nContent";
import { christmasLinkMeta, type ChristmasLink } from "./christmasSeo";

export type LocalizedChristmasLink = ChristmasLink & { href: string };

/**
 * English keeps the short curated blurbs. Other locales use the translated
 * article's own title and description, and fall back to English when a
 * translation is missing so a link is never dropped.
 */
export async function localizeChristmasLinks(
  links: ChristmasLink[],
  locale: Locale = DEFAULT_LOCALE,
): Promise<LocalizedChristmasLink[]> {
  return Promise.all(
    links.map(async (link) => {
      const href = localizePath(`/${link.slug}/`, locale);
      if (locale === DEFAULT_LOCALE) return { ...link, href };
      const entry = await getLocalizedPost(locale, link.slug);
      if (!entry) return { ...link, href };
      return {
        slug: link.slug,
        title: entry.data.title,
        answer: entry.data.description,
        href,
      };
    }),
  );
}

export function christmasLinksForSlugs(slugs: readonly string[]): ChristmasLink[] {
  return slugs
    .map((slug) => christmasLinkMeta(slug))
    .filter((link): link is ChristmasLink => link !== undefined);
}
