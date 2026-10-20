import { getCollection, getEntry, type CollectionEntry } from "astro:content";
import { DEFAULT_LOCALE, type Locale } from "../i18n";
import { existsSync } from "node:fs";
import { join } from "node:path";

export type PostEntry = CollectionEntry<"posts">;

/** English published posts (source of truth for slugs). */
export async function getEnglishPosts(): Promise<PostEntry[]> {
  return getCollection("posts", ({ data }) => !data.draft);
}

/**
 * Resolved translation file path for a slug+locale.
 * Translations live at src/content/i18n/{locale}/{slug}.md
 */
export function translationFilePath(locale: Locale, slug: string): string {
  return join("src", "content", "i18n", locale, `${slug}.md`);
}

export function translationExists(locale: Locale, slug: string): boolean {
  if (locale === DEFAULT_LOCALE) return true;
  return existsSync(translationFilePath(locale, slug));
}

/**
 * Load a post for a locale. English comes from the posts collection.
 * Other locales come from the postsI18n collection (id = `${locale}/${slug}`).
 */
export async function getLocalizedPost(
  locale: Locale,
  slug: string,
): Promise<PostEntry | CollectionEntry<"postsI18n"> | null> {
  if (locale === DEFAULT_LOCALE) {
    const entry = await getEntry("posts", slug);
    if (!entry || entry.data.draft) return null;
    return entry;
  }

  try {
    const entry = await getEntry("postsI18n", `${locale}/${slug}`);
    if (!entry || entry.data.draft) return null;
    return entry;
  } catch {
    return null;
  }
}

export async function listLocalizedPosts(
  locale: Locale,
): Promise<Array<PostEntry | CollectionEntry<"postsI18n">>> {
  if (locale === DEFAULT_LOCALE) return getEnglishPosts();

  const all = await getCollection(
    "postsI18n",
    ({ id, data }) => id.startsWith(`${locale}/`) && !data.draft,
  );
  return all;
}

/** Slugs that have a complete translation file for the locale. */
export async function translatedSlugSet(locale: Locale): Promise<Set<string>> {
  if (locale === DEFAULT_LOCALE) {
    const posts = await getEnglishPosts();
    return new Set(posts.map((p) => p.id));
  }
  const posts = await getCollection(
    "postsI18n",
    ({ id, data }) => id.startsWith(`${locale}/`) && !data.draft,
  );
  return new Set(posts.map((p) => p.id.slice(locale.length + 1)));
}

/** English slug from a posts or postsI18n entry id. */
export function postSlug(
  entry: PostEntry | CollectionEntry<"postsI18n">,
  locale: Locale = DEFAULT_LOCALE,
): string {
  if (locale === DEFAULT_LOCALE) return entry.id;
  const prefix = `${locale}/`;
  return entry.id.startsWith(prefix) ? entry.id.slice(prefix.length) : entry.id;
}

/**
 * Prefer a localized post when it exists; otherwise fall back to the English
 * entry so category grids are never empty while translations catch up.
 * Links always use the locale-prefixed URL; missing translations hit the
 * friendly unavailable page under [lang]/[slug].
 */
export async function listPostsForLocale(
  locale: Locale,
  category?: PostEntry["data"]["category"],
): Promise<Array<PostEntry | CollectionEntry<"postsI18n">>> {
  const english = await getEnglishPosts();
  const filtered = category
    ? english.filter((p) => p.data.category === category)
    : english;

  if (locale === DEFAULT_LOCALE) {
    return filtered.sort(sortPosts);
  }

  const translated = await listLocalizedPosts(locale);
  const bySlug = new Map(
    translated.map((p) => [postSlug(p, locale), p] as const),
  );

  return filtered
    .map((en) => bySlug.get(en.id) ?? en)
    .sort(sortPosts);
}

function sortPosts(
  a: PostEntry | CollectionEntry<"postsI18n">,
  b: PostEntry | CollectionEntry<"postsI18n">,
): number {
  const pin = Number(b.data.pinned) - Number(a.data.pinned);
  if (pin !== 0) return pin;
  return b.data.pubDate.getTime() - a.data.pubDate.getTime();
}
