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
