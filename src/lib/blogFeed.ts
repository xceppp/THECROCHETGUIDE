import type { CollectionEntry } from "astro:content";
import { PINNED_HOME_SLUGS } from "./homeProjects";
import { postSlug } from "./i18nContent";
import { DEFAULT_LOCALE, type Locale } from "../i18n";

/** Posts per classic blog index page. */
export const BLOG_PAGE_SIZE = 10;

/** Slugs shown with a Most read badge on the blog index. */
export const MOST_READ_SLUGS = [
  "snowman-wink-crochet-hat",
  "how-to-crochet-a-plastic-bag-holder",
] as const;

export function isMostReadSlug(slug: string): boolean {
  return (MOST_READ_SLUGS as readonly string[]).includes(slug);
}

export function sortPostsNewestFirst(
  posts: CollectionEntry<"posts">[],
): CollectionEntry<"posts">[] {
  return [...posts].sort(
    (a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime(),
  );
}

/**
 * Pinned homepage slugs first, in PINNED_HOME_SLUGS order, then the rest
 * newest to oldest.
 */
export function orderHomeFeed<
  T extends CollectionEntry<"posts"> | CollectionEntry<"postsI18n">,
>(posts: T[], locale: Locale = DEFAULT_LOCALE): T[] {
  const bySlug = new Map(
    posts.map((post) => [postSlug(post, locale), post] as const),
  );
  const pinned: T[] = [];
  const used = new Set<string>();
  for (const slug of PINNED_HOME_SLUGS) {
    const post = bySlug.get(slug);
    if (!post) continue;
    pinned.push(post);
    used.add(slug);
  }
  const rest = posts
    .filter((post) => !used.has(postSlug(post, locale)))
    .sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());
  return [...pinned, ...rest];
}

/** Page 1 is `/`. Later pages are `/page/2/`, `/page/3/`, … */
export function blogPageHref(page: number, localePath = ""): string {
  const prefix = localePath.replace(/\/$/, "");
  if (page <= 1) return prefix ? `${prefix}/` : "/";
  return `${prefix}/page/${page}/`;
}
