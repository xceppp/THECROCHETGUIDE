import type { ImageMetadata } from "astro";

/**
 * Eager map of article images so listing cards can show the finished-result
 * photo (or the first step shot) without each page importing files by hand.
 */
const modules = import.meta.glob<{ default: ImageMetadata }>(
  "../assets/articles/*.{jpg,jpeg,png,webp}",
  { eager: true },
);

function findBySuffix(slug: string, suffix: string): ImageMetadata | undefined {
  const needle = `/${slug}${suffix}`;
  for (const [path, mod] of Object.entries(modules)) {
    if (path.replace(/\\/g, "/").endsWith(needle)) return mod.default;
  }
  return undefined;
}

/**
 * Prefer a listing miniature (`-thumb`) when one exists, then the
 * finished-result shot, then the first step image. Store photos use
 * the thumb name so the cards match the shop.
 * The Halloween card wallet lead uses the multi-appliqué variations flat lay
 * as its listing miniature (ghost, pumpkin, bat, spider, cat).
 */
export function getPostThumbnail(slug: string): ImageMetadata | undefined {
  /** Snowman listing uses the marketing promo, not the plain hat shot. */
  if (slug === "snowman-wink-crochet-hat") {
    return (
      findBySuffix(slug, "-thumb.png") ??
      findBySuffix(slug, "-thumb.webp") ??
      findBySuffix(slug, "-thumb.jpg") ??
      findBySuffix(slug, "-thumb.jpeg")
    );
  }

  const listing =
    findBySuffix(slug, "-thumb.jpg") ??
    findBySuffix(slug, "-thumb.jpeg") ??
    findBySuffix(slug, "-thumb.png") ??
    findBySuffix(slug, "-thumb.webp");
  if (listing) return listing;

  if (slug === "halloween-crochet-card-wallet") {
    return (
      findBySuffix(slug, "-variations.jpg") ??
      findBySuffix(slug, "-variations.jpeg") ??
      findBySuffix(slug, "-variations.png") ??
      findBySuffix(slug, "-variations.webp") ??
      findBySuffix(slug, "-result.jpg")
    );
  }

  return (
    findBySuffix(slug, "-result.jpg") ??
    findBySuffix(slug, "-result.jpeg") ??
    findBySuffix(slug, "-result.png") ??
    findBySuffix(slug, "-result.webp") ??
    findBySuffix(slug, "-1.jpg") ??
    findBySuffix(slug, "-1.jpeg") ??
    findBySuffix(slug, "-1.png") ??
    findBySuffix(slug, "-1.webp")
  );
}

/**
 * Top image on the article page. Listing cards use `getPostThumbnail`.
 * Navy lace keeps the worn mug photo here; its closer worn shot is the
 * listing miniature only.
 */
export function getArticleHero(slug: string): ImageMetadata | undefined {
  if (slug === "navy-lace-fingerless-gloves") {
    return (
      findBySuffix(slug, "-result.jpg") ??
      findBySuffix(slug, "-result.jpeg") ??
      findBySuffix(slug, "-result.png") ??
      findBySuffix(slug, "-result.webp") ??
      getPostThumbnail(slug)
    );
  }
  /** Keep the finished hat on the article; the promo is the listing thumb. */
  if (slug === "snowman-wink-crochet-hat") {
    return (
      findBySuffix(slug, "-result.jpg") ??
      findBySuffix(slug, "-result.jpeg") ??
      findBySuffix(slug, "-result.png") ??
      findBySuffix(slug, "-result.webp") ??
      getPostThumbnail(slug)
    );
  }
  return getPostThumbnail(slug);
}
