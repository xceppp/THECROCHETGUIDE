/** PDF listings the owner verified. */
export const FEATURED_PDFS = [
  {
    slug: "how-to-crochet-a-plastic-bag-holder",
    listing:
      "https://crochetexplainedart.etsy.com/listing/4600598994/crochet-plastic-bag-holder-pattern-pdf",
  },
  {
    slug: "crochet-no-slip-kitchen-towel-holder",
    listing:
      "https://crochetexplainedart.etsy.com/listing/4601021162/crochet-towel-holder-pattern-pdf-no-slip",
  },
  {
    slug: "crochet-christmas-tree-garlic-holder",
    listing:
      "https://crochetexplainedart.etsy.com/listing/4601094226/christmas-tree-garlic-holder-crochet",
  },
  {
    slug: "how-to-crochet-a-pumpkin-step-by-step",
    listing:
      "https://crochetexplainedart.etsy.com/listing/4602643881/crochet-pumpkin-keychain-pattern-pdf",
  },
  {
    slug: "how-to-crochet-a-drawstring-bag",
    listing:
      "https://crochetexplainedart.etsy.com/listing/4602647049/pumpkin-treat-bag-crochet-pattern-pdf",
  },
  {
    slug: "how-to-crochet-a-christmas-tree",
    listing:
      "https://crochetexplainedart.etsy.com/listing/4602655633/christmas-tree-crochet-keyring-pdf",
  },
  {
    slug: "elegant-twist-crochet-ear-warmer",
    listing:
      "https://crochetexplainedart.etsy.com/listing/4604881041/crochet-ear-warmer-pattern-pdf-twisted",
  },
  {
    slug: "snowman-wink-crochet-hat",
    listing:
      "https://crochetexplainedart.etsy.com/listing/4603572277/winking-snowman-crochet-hat-pattern-pdf",
  },
  {
    slug: "navy-lace-fingerless-gloves",
    listing:
      "https://crochetexplainedart.etsy.com/listing/4602919232/crochet-fingerless-gloves-pattern-pdf",
  },
  {
    slug: "10-christmas-crochet-ornament-patterns",
    listing:
      "https://crochetexplainedart.etsy.com/listing/4603437262/10-christmas-crochet-ornament-patterns",
  },
  {
    slug: "floral-crochet-alphabet-a-to-z",
    listing:
      "https://crochetexplainedart.etsy.com/listing/4614383986/crochet-alphabet-keychain-pattern-pdf",
  },
  {
    slug: "crochet-rose-bouquet-collection",
    listing:
      "https://crochetexplainedart.etsy.com/listing/4624701317/crochet-flower-bouquet-pattern-pdf-9",
  },
  {
    slug: "crochet-christmas-tree-hat",
    listing:
      "https://crochetexplainedart.etsy.com/listing/4626308433/christmas-tree-hat-crochet-pattern",
  },
] as const;

/**
 * Homepage lead order. Remaining posts follow by newest date.
 * Floral alphabet first, then snowman, lemon bag holder, navy gloves,
 * striped phone bag, twist headband, AirPods cat case, black cat wallet.
 */
export const PINNED_HOME_SLUGS = [
  "crochet-christmas-tree-hat",
  "crochet-rose-bouquet-collection",
  "floral-crochet-alphabet-a-to-z",
  "snowman-wink-crochet-hat",
  "how-to-crochet-a-plastic-bag-holder",
  "navy-lace-fingerless-gloves",
  "striped-crochet-phone-crossbody-bag",
  "elegant-twist-crochet-ear-warmer",
  "halloween-crochet-airpods-case",
  "black-cat-crochet-wallet",
] as const;

/** Homepage projects, kept in separate sections instead of one mixed grid. */
export const HOME_SECTIONS = [
  {
    id: "kitchen",
    slugs: [
      "crochet-no-slip-kitchen-towel-holder",
      "crochet-christmas-tree-garlic-holder",
    ],
  },
  {
    id: "everyday",
    slugs: [
      "striped-crochet-phone-crossbody-bag",
      "how-to-crochet-a-strap-bag",
      "how-to-crochet-a-lipstick-holder",
      "how-to-crochet-a-device-case",
    ],
  },
  {
    id: "christmas",
    slugs: [
      "snowman-wink-crochet-hat",
      "elegant-twist-crochet-ear-warmer",
      "10-christmas-crochet-ornament-patterns",
      "crochet-spiral-christmas-tree-ornament",
      "how-to-crochet-a-christmas-tree",
      "crochet-christmas-tree-plastic-bag-holder",
      "easy-crochet-christmas-ornaments",
      "crochet-christmas-gift-ideas",
      "how-to-crochet-a-christmas-gift-card-holder",
    ],
  },
  {
    id: "halloween",
    slugs: [
      "halloween-crochet-airpods-case",
      "how-to-crochet-a-pumpkin-step-by-step",
      "how-to-crochet-a-drawstring-bag",
      "halloween-crochet-wallets",
      "pumpkin-crochet-wallet",
      "ghost-crochet-wallet",
      "black-cat-crochet-wallet",
      "witch-hat-crochet-wallet",
      "spiderweb-crochet-wallet",
      "free-pattern-halloween-coasters",
      "halloween-crochet-card-wallet",
      "how-to-crochet-a-pumpkin-zipper-pouch",
    ],
  },
] as const;

export const HOME_PROJECT_SLUGS = HOME_SECTIONS.flatMap((section) => section.slugs);

/** Flat homepage list: pinned first, then remaining shelf projects once each. */
export const FLAT_HOME_SLUGS = (() => {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const slug of [...PINNED_HOME_SLUGS, ...HOME_PROJECT_SLUGS]) {
    if (seen.has(slug)) continue;
    seen.add(slug);
    out.push(slug);
  }
  return out;
})();

const LISTING_BY_SLUG = new Map<string, string>(
  FEATURED_PDFS.map((item) => [item.slug, item.listing]),
);

/** Shop page for homepage cards that do not have a listing URL yet. */
export const HOME_SHOP_URL = "https://crochetexplainedart.etsy.com";

export function listingForSlug(slug: string): string | undefined {
  return LISTING_BY_SLUG.get(slug);
}

/** Exact listing when one was supplied. Otherwise the shop. */
export function pdfHrefForSlug(slug: string): string {
  const bare = slug.includes("/") ? slug.slice(slug.lastIndexOf("/") + 1) : slug;
  return LISTING_BY_SLUG.get(bare) ?? HOME_SHOP_URL;
}
