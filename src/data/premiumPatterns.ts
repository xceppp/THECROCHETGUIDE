import { DEFAULT_LOCALE, t, type Locale } from "../i18n";

/**
 * Premium PDF registry. One edit here turns a pattern on, points it at a
 * real Etsy listing, or attaches sample pages.
 *
 * To add a listing later:
 * 1. Set `status` to "published" only when a real project image exists
 *    (`articleSlug` with a site image, or `imageSrc`).
 * 2. Set `articleSlug` to the exact tutorial filename, without ".md".
 * 3. Leave `etsyListingUrl` empty until the listing is live. The button
 *    then opens ETSY_SHOP_URL and is labeled as the shop, not as a listing.
 * 4. When the listing exists, set `etsyListingUrl` to the full
 *    Etsy listing URL (www.etsy.com or the shop subdomain). Any other URL is ignored.
 * 5. Add real PDF page images to `pdfPreviewImages` only after those
 *    files exist. Do not invent pages, prices, or reviews.
 * 6. Restart the dev server so the in-article slots pick up a new slug.
 *
 * Draft and archived entries stay off the site.
 */

export const ETSY_SHOP_URL = "https://www.etsy.com/shop/CrochetExplainedArt";

/** Verified listing pages. No prices or discounts are stored here. */
export const HOME_OFFER_LISTINGS = {
  kitchen_duo:
    "https://crochetexplainedart.etsy.com/listing/4600598994/crochet-plastic-bag-holder-pattern-pdf",
  seasonal_keychain_duo:
    "https://crochetexplainedart.etsy.com/listing/4602643881/crochet-pumpkin-keychain-pattern-pdf",
} as const;

const LISTING_URL =
  /^https:\/\/(?:www\.etsy\.com|crochetexplainedart\.etsy\.com)\/listing\/\d+/;

export const PREMIUM_CATEGORIES = [
  { id: "kitchen", label: "Kitchen Crochet" },
  { id: "storage", label: "Storage & Organization" },
  { id: "christmas", label: "Christmas Patterns" },
  { id: "bags", label: "Bags & Accessories" },
] as const;

export type PremiumCategoryId = (typeof PREMIUM_CATEGORIES)[number]["id"];
export type PremiumStatus = "draft" | "published" | "archived";
export type PremiumLevel = "beginner" | "intermediate" | "advanced";

export type PdfPreviewImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type PremiumPattern = {
  id: string;
  title: string;
  /** Short label for the mobile bar. */
  stickyLabel: string;
  description: string;
  category: PremiumCategoryId;
  imageAlt: string;
  /**
   * Public path, used when the picture is not an article asset.
   * Leave empty rather than inventing a thumbnail.
   */
  imageSrc?: string;
  imageWidth?: number;
  imageHeight?: number;
  /** Real PDF pages only. Empty means the card shows the project picture. */
  pdfPreviewImages: PdfPreviewImage[];
  /** Exact content slug. Omit when no tutorial exists. */
  articleSlug?: string;
  /**
   * Full Etsy listing URL. Empty falls back to the shop homepage.
   * The shop homepage is never treated as a listing.
   */
  etsyListingUrl?: string;
  difficulty?: PremiumLevel;
  status: PremiumStatus;
  featured?: boolean;
  /** Product-specific offer headline. */
  headline: string;
  benefits: string[];
};

export const PREMIUM_PATTERNS: PremiumPattern[] = [
  {
    id: "lemon-plastic-bag-holder",
    title: "Crochet Lemon Plastic Bag Holder",
    stickyLabel: "Lemon bag holder",
    description:
      "A hanging mesh dispenser with a front opening, two straps, and lemon appliqués. The printable edition follows the free tutorial.",
    category: "kitchen",
    imageAlt:
      "Illustration of a pale yellow crochet mesh bag holder with lemon appliqués and a front opening.",
    pdfPreviewImages: [],
    articleSlug: "how-to-crochet-a-plastic-bag-holder",
    etsyListingUrl: HOME_OFFER_LISTINGS.kitchen_duo,
    difficulty: "beginner",
    status: "published",
    featured: true,
    headline: "Print the lemon mesh bag holder",
    benefits: [
      "A PDF you can print and keep by the hook",
      "The same lemon holder as this free tutorial",
      "Delivered by Etsy, with nothing shipped",
    ],
  },
  {
    id: "christmas-tree-plastic-bag-holder",
    title: "Crochet Christmas Tree Plastic Bag Holder",
    stickyLabel: "Christmas tree bag holder",
    description:
      "A hollow Christmas tree that holds grocery bags, with a brown trunk and shell rows. The printable edition follows the free tutorial.",
    category: "christmas",
    imageAlt:
      "Illustration of a forest-green crochet Christmas tree bag holder with a brown trunk.",
    pdfPreviewImages: [],
    articleSlug: "crochet-christmas-tree-plastic-bag-holder",
    difficulty: "intermediate",
    status: "published",
    featured: true,
    headline: "Print the Christmas tree bag holder",
    benefits: [
      "A PDF you can print and keep by the hook",
      "The same tree holder as this free tutorial",
      "Delivered by Etsy, with nothing shipped",
    ],
  },
  {
    id: "christmas-garlic-holder",
    title: "Crochet Christmas Garlic Holder",
    stickyLabel: "Christmas garlic holder",
    description:
      "A small mesh garlic holder shaped like a Christmas tree, with scalloped branches and a gold star. The printable edition follows the free tutorial.",
    category: "christmas",
    imageAlt:
      "Illustration of a forest-green crochet Christmas tree garlic holder with a gold star and red berries.",
    imageSrc: "/images/christmas-tree-garlic-holder/hero.webp",
    imageWidth: 1600,
    imageHeight: 1200,
    pdfPreviewImages: [],
    articleSlug: "crochet-christmas-tree-garlic-holder",
    etsyListingUrl:
      "https://crochetexplainedart.etsy.com/listing/4601094226/christmas-tree-garlic-holder-crochet",
    difficulty: "beginner",
    status: "published",
    featured: false,
    headline: "Print the Christmas garlic holder",
    benefits: [
      "A PDF you can print and keep by the hook",
      "The same garlic holder as this free tutorial",
      "Delivered by Etsy, with nothing shipped",
    ],
  },
  {
    id: "no-slip-kitchen-towel-holder",
    title: "Crochet No-Slip Kitchen Towel Holder",
    stickyLabel: "Kitchen towel holder",
    description:
      "A short cotton strap with one wooden ring above and one below. Left unpublished while the free tutorial's counts are still unfinished.",
    category: "kitchen",
    imageAlt:
      "Illustration of a dusty-rose crochet towel holder with two wooden rings.",
    pdfPreviewImages: [],
    articleSlug: "crochet-no-slip-kitchen-towel-holder",
    etsyListingUrl:
      "https://crochetexplainedart.etsy.com/listing/4601021162/crochet-towel-holder-pattern-pdf-no-slip",
    difficulty: "beginner",
    status: "draft",
    featured: false,
    headline: "Print the kitchen towel holder",
    benefits: [
      "A PDF you can print and keep by the hook",
      "The same project as the free tutorial",
      "Delivered by Etsy, with nothing shipped",
    ],
  },
  {
    id: "plastic-bag-holder",
    title: "Crochet Plastic Bag Holder",
    stickyLabel: "Plastic bag holder",
    description:
      "A separate plain holder, not the lemon mesh tutorial. Hidden until it has its own article image and a real listing.",
    category: "storage",
    imageAlt: "",
    pdfPreviewImages: [],
    status: "draft",
    featured: false,
    headline: "Print the plastic bag holder",
    benefits: [
      "A PDF you can print and keep by the hook",
      "The same project as the free tutorial",
      "Delivered by Etsy, with nothing shipped",
    ],
  },
];

export type EtsyDestination = {
  url: string;
  type: "listing" | "shop";
};

const CATEGORY_KEYS = {
  kitchen: "premium.cat.kitchen",
  storage: "premium.cat.storage",
  christmas: "premium.cat.christmas",
  bags: "premium.cat.bags",
} as const;

/** Listing URL when it is a real Etsy listing. Otherwise the shop homepage. */
export function destinationFor(product: PremiumPattern): EtsyDestination {
  const url = product.etsyListingUrl?.trim();
  if (url && LISTING_URL.test(url)) return { url, type: "listing" };
  return { url: ETSY_SHOP_URL, type: "shop" };
}

export function categoryLabel(id: PremiumCategoryId, locale: Locale = DEFAULT_LOCALE): string {
  return t(locale, CATEGORY_KEYS[id]);
}

export function publishedPatterns(): PremiumPattern[] {
  return PREMIUM_PATTERNS.filter((product) => product.status === "published");
}

/** Article slugs that should receive the in-article slots. */
export function publishedArticleSlugs(): string[] {
  return publishedPatterns()
    .map((product) => product.articleSlug)
    .filter((slug): slug is string => Boolean(slug));
}

export function patternForArticle(slug: string): PremiumPattern | undefined {
  return publishedPatterns().find((product) => product.articleSlug === slug);
}

export function offerCta(
  _product: PremiumPattern,
  kind: "card" | "preview" | "sticky" | "grid" | "close",
  locale: Locale = DEFAULT_LOCALE,
): string {
  if (kind === "sticky") return t(locale, "premium.ctaSticky");
  return t(locale, "premium.cta");
}
