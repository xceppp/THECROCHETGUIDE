/**
 * Every piece of branding lives here. Change the name, domain, author or social
 * handles in this file and the whole site follows.
 */

export const SITE = {
  name: "Crochet Explained",
  tagline: "Clear crochet answers, charts and tutorials",
  description:
    "Free crochet charts, conversion tables and step-by-step tutorials written in plain English. No fluff, no guesswork.",
  url: "https://www.crochetexplained.com",
  locale: "en-US",
  /**
   * The real publisher, shown in every byline and on /author/amine/. The bio
   * must stay within what the owner has confirmed: M. Amine publishes and
   * edits the site and checks instructions on paper. It must not claim that
   * the owner crochets, designed the patterns, or made and tested the
   * projects, and it uses no pronoun because none has been confirmed.
   */
  author: {
    name: "M. Amine",
    role: "Publisher and editor",
    url: "/author/amine/",
    bio: "M. Amine publishes Crochet Explained for beginners who want practical patterns and plain explanations: what to buy, how a stitch works, and where a size comes from a gauge calculation rather than a finished sample.",
  },
  /**
   * Contact address, confirmed by the owner. Setting this to an empty string
   * makes every page hide its email link and routes the contact page to the
   * fallback instead.
   */
  email: "crochetexplained@gmail.com",
} as const;

/**
 * AdSense publisher ID, e.g. "ca-pub-1234567890123456".
 * Leave it empty until Google approves the site. While it is empty no ad
 * markup is rendered at all, which is what you want during review — Google
 * rejects sites that ship empty ad containers.
 */
export const ADSENSE_CLIENT = "ca-pub-5737689254964633";

/** Ad unit slot IDs, copied from the AdSense dashboard once you have them. */
export const ADSENSE_SLOTS = {
  inArticle: "",
  belowTitle: "",
  footer: "",
} as const;

/**
 * Pinterest gives you a verification code when you claim the domain
 * (Settings > Claimed accounts > Claim website > Add HTML tag). Paste only the
 * content value here, not the whole tag. Requires the domain to be live first.
 */
export const PINTEREST_DOMAIN_VERIFY = "188ca0119c04dcf1a0be0c3824e6b61b";

/**
 * Google Search Console HTML-tag verification. Paste only the content value
 * from the meta tag Google gives you (not the whole tag).
 */
export const GOOGLE_SITE_VERIFICATION =
  "wk11YF_jgiO9ny1H-lGbQGFpeNjH_oC8KAVWcABtLcQ";

/**
 * Google Analytics 4 measurement ID, e.g. "G-XXXXXXXXXX".
 * Leave empty until the GA4 property exists — nothing loads while blank.
 * Used to track the Christmas traffic goal in GROWTH.md.
 */
export const GA_MEASUREMENT_ID = "G-WSPK5DR3Z5";
export const GTM_CONTAINER_ID = "GTM-5PCLM4W5";

/**
 * Only accounts that actually exist belong here. Every entry is rendered as a
 * live link in the footer and is published as a `sameAs` claim in the site's
 * structured data, so a handle that does not resolve is a broken link and a
 * false claim to Google at the same time. These two are owner-confirmed; the
 * canonical www URLs are used rather than a regional subdomain. Add TikTok and
 * Instagram here once those accounts are real.
 */
export const SOCIALS = [
  { name: "Pinterest", url: "https://www.pinterest.com/crochetexplained/" },
  {
    name: "Facebook",
    url: "https://www.facebook.com/profile.php?id=61595168916878",
  },
] as const;

export type CategoryId = "charts" | "skills" | "patterns" | "gear";

export const CATEGORIES: Record<
  CategoryId,
  { slug: string; label: string; blurb: string }
> = {
  charts: {
    slug: "charts",
    label: "Charts & Tools",
    blurb:
      "Printable conversion tables and quick answers for when you are mid-project and need a number, not an essay.",
  },
  skills: {
    slug: "tutorials",
    label: "Tutorials",
    blurb:
      "One technique per page, explained slowly, with the mistakes people actually make.",
  },
  patterns: {
    slug: "free-patterns",
    label: "Free Patterns",
    blurb:
      "Free patterns hosted here, plus hand-picked links to designers we trust. Every external link goes straight to the designer.",
  },
  gear: {
    slug: "gear",
    label: "Hooks & Yarn",
    blurb:
      "What to buy, what to skip, and what actually helps if your hands hurt.",
  },
};

export const NAV = [
  { label: "Start Here", href: "/start-here/" },
  { label: "Tutorials", href: "/tutorials/" },
  { label: "Charts & Tools", href: "/charts/" },
  { label: "Free Patterns", href: "/free-patterns/" },
  { label: "Premium PDFs", href: "/premium-patterns/" },
  { label: "Hooks & Yarn", href: "/gear/" },
  { label: "About", href: "/about/" },
];

/**
 * Override the occasion calendar skin.
 *
 * - `null`     → follow the date windows in src/lib/occasions.ts
 * - `false`    → kill switch, always default palette
 * - occasion id (e.g. `"halloween"`, `"christmas"`) → force that occasion
 *   for local preview before its window opens
 */
export const OCCASION_THEME_FORCE: string | false | null = false;

/**
 * The guided route through the site, in teaching order.
 *
 * This is the spine of the reader experience: it powers the Start Here page,
 * the "Step N of M" marker on each article, and the previous/next links at the
 * bottom of every article in the path.
 *
 * To reorder the course, move a slug. To add a new article to it, drop its
 * slug into a stage. Anything not listed here still publishes normally and
 * simply has no step navigation.
 *
 * Slugs must match the Markdown filenames in src/content/posts exactly.
 */
export const LEARNING_PATH: Array<{
  stage: string;
  blurb: string;
  slugs: string[];
}> = [
  {
    stage: "Before you pick up a hook",
    blurb:
      "Buy the right yarn and hook first. The wrong yarn makes learning genuinely harder, and most beginners buy it because it looks the nicest on the shelf.",
    slugs: ["what-you-need-to-start-crocheting", "left-handed-crochet"],
  },
  {
    /**
     * The hook-size and yarn-weight charts deliberately sit outside the course.
     * They are lookup tables, not steps: nobody reads a conversion chart
     * front to back, they open it when they need a number. Leaving them in
     * put three reference tables between the reader and their first stitch.
     * Both still publish, and both live in Charts & Tools.
     */
    stage: "Learn to read crochet",
    blurb:
      "Crochet has its own shorthand and two rival dialects. Twenty minutes here and patterns stop looking like code.",
    slugs: ["crochet-abbreviations-chart", "how-to-read-a-crochet-pattern"],
  },
  {
    stage: "Your first stitches",
    blurb:
      "Five stitches build almost everything. Learn them, then learn the one thing that makes edges come out straight.",
    slugs: ["basic-crochet-stitches", "crochet-turning-chain"],
  },
  {
    stage: "Shaping and working in circles",
    blurb:
      "Everything that is not a rectangle is made here — hats, toys, bags, anything round or curved.",
    slugs: ["crochet-increase-decrease", "crochet-in-the-round"],
  },
  {
    stage: "Color and finishing",
    blurb:
      "Finishing is most of the difference between handmade and homemade, and it is the part everyone rushes.",
    slugs: ["changing-yarn-color-crochet", "weaving-in-ends-and-blocking"],
  },
  {
    stage: "Make things that actually fit",
    blurb:
      "The last two steps: get the size right, then go find something worth making.",
    slugs: ["crochet-gauge", "where-to-find-free-crochet-patterns"],
  },
];
