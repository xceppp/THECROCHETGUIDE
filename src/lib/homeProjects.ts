/** PDF listings the owner verified. The lemon holder leads the homepage. */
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
] as const;

/** Slugs shown in the row directly under the lemon card. */
export const MAIN_AFTER_LEAD = [
  "crochet-christmas-tree-garlic-holder",
  "striped-crochet-phone-crossbody-bag",
  "how-to-crochet-a-strap-bag",
  "halloween-crochet-airpods-case",
] as const;

const MORE_PROJECT_SLUGS = [
  "halloween-crochet-wallets",
  "crochet-christmas-tree-plastic-bag-holder",
  "pumpkin-crochet-wallet",
  "ghost-crochet-wallet",
  "black-cat-crochet-wallet",
  "witch-hat-crochet-wallet",
  "spiderweb-crochet-wallet",
  "free-pattern-halloween-coasters",
  "easy-crochet-christmas-ornaments",
  "crochet-christmas-gift-ideas",
  "how-to-crochet-a-christmas-gift-card-holder",
  "halloween-crochet-card-wallet",
  "how-to-crochet-a-pumpkin-zipper-pouch",
] as const;

const featuredSlugs = FEATURED_PDFS.map((item) => item.slug);
const leadSlug = featuredSlugs[0];
const afterLead = new Set<string>(MAIN_AFTER_LEAD);
const restFeatured = featuredSlugs.filter(
  (slug) => slug !== leadSlug && !afterLead.has(slug),
);

/** Lemon bag holder first, garlic and the bags next, then the other PDFs. */
export const HOME_PROJECT_SLUGS = [
  leadSlug,
  ...MAIN_AFTER_LEAD,
  ...restFeatured,
  ...MORE_PROJECT_SLUGS,
] as const;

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
