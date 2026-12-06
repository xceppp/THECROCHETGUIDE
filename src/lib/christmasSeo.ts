/**
 * Christmas gift / holiday SEO cluster.
 * Powers related-post ranking, the /christmas/ menu, in-article topic links,
 * hub ItemList schema, and sitemap priority.
 */

export type ChristmasLink = {
  slug: string;
  title: string;
  /** Short answer-style blurb for AEO / internal anchor context. */
  answer: string;
};

/** Pillar + supporting hubs Google/answer engines should treat as the topic core. */
export const CHRISTMAS_HUBS: ChristmasLink[] = [
  {
    slug: "christmas-crochet",
    title: "Christmas crochet",
    answer:
      "Every Christmas project in one place: gifts, ornaments, hats, and trees you can finish before the holiday.",
  },
  {
    slug: "last-minute-christmas-crochet-gifts",
    title: "Last-minute Christmas crochet gifts",
    answer:
      "Evening and no-measure Christmas crochet gifts you can still finish before the handoff.",
  },
  {
    slug: "crochet-gifts-for-grandma",
    title: "Crochet gifts for grandma",
    answer:
      "Handmade Christmas gifts for grandma: monograms, forever roses, cozy wearables, and ornaments.",
  },
  {
    slug: "personalized-crochet-gift-ideas",
    title: "Personalized crochet gift ideas",
    answer:
      "Personalized crochet gifts use initials, short names, custom colors, or a single forever rose.",
  },
  {
    slug: "crochet-christmas-gift-ideas",
    title: "Crochet Christmas gift ideas",
    answer:
      "Christmas crochet gifts sorted by one evening, a weekend, or longer projects already on this site.",
  },
];

/** Full topical cluster used for related ranking and ItemList schema. */
export const CHRISTMAS_GIFT_CLUSTER = [
  ...CHRISTMAS_HUBS.map((hub) => hub.slug),
  "floral-crochet-alphabet-a-to-z",
  "crochet-rose-bouquet-collection",
  "crochet-christmas-tree-hat",
  "snowman-wink-crochet-hat",
  "10-christmas-crochet-ornament-patterns",
  "easy-crochet-christmas-ornaments",
  "how-to-crochet-a-christmas-gift-card-holder",
  "how-to-crochet-a-christmas-tree",
  "crochet-spiral-christmas-tree-ornament",
  "christmas-granny-square-variations",
  "yarn-for-christmas-crochet",
  "elegant-twist-crochet-ear-warmer",
  "navy-lace-fingerless-gloves",
  "how-to-crochet-a-simple-flower",
  "how-to-crochet-a-snowflake",
  "crochet-mug-cozy-for-beginners",
  "how-to-crochet-a-chunky-beanie",
  "crochet-christmas-tree-garlic-holder",
  "crochet-christmas-tree-plastic-bag-holder",
] as const;

const CLUSTER_SET = new Set<string>(CHRISTMAS_GIFT_CLUSTER);
const HUB_SET = new Set(CHRISTMAS_HUBS.map((hub) => hub.slug));

/** Spoke pages get curated backlinks into hubs + sibling intents. */
const SPOKE_BACKLINKS: Record<string, string[]> = {
  "floral-crochet-alphabet-a-to-z": [
    "personalized-crochet-gift-ideas",
    "crochet-gifts-for-grandma",
    "christmas-crochet",
    "crochet-rose-bouquet-collection",
    "how-to-crochet-a-simple-flower",
    "how-to-crochet-a-christmas-gift-card-holder",
  ],
  "crochet-rose-bouquet-collection": [
    "personalized-crochet-gift-ideas",
    "crochet-gifts-for-grandma",
    "christmas-crochet",
    "floral-crochet-alphabet-a-to-z",
    "how-to-crochet-a-simple-flower",
    "crochet-christmas-gift-ideas",
  ],
  "crochet-christmas-tree-hat": [
    "christmas-crochet",
    "crochet-gifts-for-grandma",
    "crochet-christmas-gift-ideas",
    "snowman-wink-crochet-hat",
    "elegant-twist-crochet-ear-warmer",
    "yarn-for-christmas-crochet",
  ],
  "snowman-wink-crochet-hat": [
    "christmas-crochet",
    "crochet-gifts-for-grandma",
    "crochet-christmas-tree-hat",
    "crochet-christmas-gift-ideas",
    "elegant-twist-crochet-ear-warmer",
    "10-christmas-crochet-ornament-patterns",
  ],
  "10-christmas-crochet-ornament-patterns": [
    "christmas-crochet",
    "crochet-christmas-gift-ideas",
    "easy-crochet-christmas-ornaments",
    "crochet-gifts-for-grandma",
    "how-to-crochet-a-snowflake",
    "yarn-for-christmas-crochet",
  ],
  "easy-crochet-christmas-ornaments": [
    "christmas-crochet",
    "10-christmas-crochet-ornament-patterns",
    "crochet-christmas-gift-ideas",
    "crochet-gifts-for-grandma",
    "how-to-crochet-a-snowflake",
    "personalized-crochet-gift-ideas",
  ],
  "how-to-crochet-a-christmas-gift-card-holder": [
    "last-minute-christmas-crochet-gifts",
    "christmas-crochet",
    "crochet-christmas-gift-ideas",
    "crochet-gifts-for-grandma",
    "personalized-crochet-gift-ideas",
    "floral-crochet-alphabet-a-to-z",
  ],
  "last-minute-christmas-crochet-gifts": [
    "christmas-crochet",
    "crochet-gifts-for-grandma",
    "personalized-crochet-gift-ideas",
    "crochet-christmas-gift-ideas",
    "how-to-crochet-a-christmas-gift-card-holder",
    "floral-crochet-alphabet-a-to-z",
    "easy-crochet-christmas-ornaments",
    "crochet-mug-cozy-for-beginners",
  ],
  "how-to-crochet-a-christmas-tree": [
    "christmas-crochet",
    "crochet-christmas-gift-ideas",
    "crochet-spiral-christmas-tree-ornament",
    "10-christmas-crochet-ornament-patterns",
    "yarn-for-christmas-crochet",
    "crochet-gifts-for-grandma",
  ],
  "crochet-spiral-christmas-tree-ornament": [
    "christmas-crochet",
    "easy-crochet-christmas-ornaments",
    "10-christmas-crochet-ornament-patterns",
    "how-to-crochet-a-christmas-tree",
    "crochet-christmas-gift-ideas",
    "yarn-for-christmas-crochet",
  ],
  "christmas-granny-square-variations": [
    "christmas-crochet",
    "crochet-christmas-gift-ideas",
    "crochet-gifts-for-grandma",
    "yarn-for-christmas-crochet",
    "easy-crochet-christmas-ornaments",
    "personalized-crochet-gift-ideas",
  ],
  "yarn-for-christmas-crochet": [
    "christmas-crochet",
    "crochet-christmas-gift-ideas",
    "10-christmas-crochet-ornament-patterns",
    "how-to-crochet-a-snowflake",
    "crochet-gifts-for-grandma",
    "personalized-crochet-gift-ideas",
  ],
  "elegant-twist-crochet-ear-warmer": [
    "crochet-gifts-for-grandma",
    "crochet-christmas-gift-ideas",
    "christmas-crochet",
    "navy-lace-fingerless-gloves",
    "snowman-wink-crochet-hat",
    "how-to-crochet-a-chunky-beanie",
  ],
  "navy-lace-fingerless-gloves": [
    "crochet-gifts-for-grandma",
    "crochet-christmas-gift-ideas",
    "christmas-crochet",
    "elegant-twist-crochet-ear-warmer",
    "personalized-crochet-gift-ideas",
    "how-to-crochet-a-chunky-beanie",
  ],
  "how-to-crochet-a-simple-flower": [
    "personalized-crochet-gift-ideas",
    "floral-crochet-alphabet-a-to-z",
    "crochet-rose-bouquet-collection",
    "crochet-gifts-for-grandma",
    "crochet-mug-cozy-for-beginners",
    "christmas-crochet",
  ],
  "how-to-crochet-a-snowflake": [
    "christmas-crochet",
    "easy-crochet-christmas-ornaments",
    "crochet-christmas-gift-ideas",
    "yarn-for-christmas-crochet",
    "10-christmas-crochet-ornament-patterns",
    "crochet-gifts-for-grandma",
  ],
  "crochet-mug-cozy-for-beginners": [
    "crochet-christmas-gift-ideas",
    "crochet-gifts-for-grandma",
    "personalized-crochet-gift-ideas",
    "how-to-crochet-a-simple-flower",
    "christmas-crochet",
    "how-to-crochet-a-christmas-gift-card-holder",
  ],
  "how-to-crochet-a-chunky-beanie": [
    "crochet-christmas-gift-ideas",
    "crochet-gifts-for-grandma",
    "christmas-crochet",
    "elegant-twist-crochet-ear-warmer",
    "snowman-wink-crochet-hat",
    "crochet-christmas-tree-hat",
  ],
  "crochet-christmas-tree-garlic-holder": [
    "christmas-crochet",
    "crochet-christmas-gift-ideas",
    "how-to-crochet-a-christmas-tree",
    "crochet-christmas-tree-plastic-bag-holder",
    "crochet-gifts-for-grandma",
    "yarn-for-christmas-crochet",
  ],
  "crochet-christmas-tree-plastic-bag-holder": [
    "christmas-crochet",
    "crochet-christmas-gift-ideas",
    "crochet-christmas-tree-garlic-holder",
    "how-to-crochet-a-christmas-tree",
    "crochet-gifts-for-grandma",
    "yarn-for-christmas-crochet",
  ],
};

const LINK_META: Record<string, ChristmasLink> = Object.fromEntries(
  [
    ...CHRISTMAS_HUBS,
    {
      slug: "floral-crochet-alphabet-a-to-z",
      title: "Floral crochet alphabet A to Z",
      answer: "Crochet monogram letters with floral trim for personalized gifts and name banners.",
    },
    {
      slug: "crochet-rose-bouquet-collection",
      title: "Crochet rose bouquet collection",
      answer: "Nine wired stem roses for forever-flower gifts in custom colors.",
    },
    {
      slug: "crochet-christmas-tree-hat",
      title: "Crochet Christmas tree hat",
      answer: "Adult Christmas tree beanie with snowy ruffle tiers for festive gift photos.",
    },
    {
      slug: "snowman-wink-crochet-hat",
      title: "Snowman wink crochet hat",
      answer: "Playful snowman beanie from a flat rectangle — a novelty Christmas gift hat.",
    },
    {
      slug: "10-christmas-crochet-ornament-patterns",
      title: "10 Christmas crochet ornament patterns",
      answer: "Ten mini ornaments for tree décor or to tie onto wrapped gifts.",
    },
    {
      slug: "easy-crochet-christmas-ornaments",
      title: "Easy crochet Christmas ornaments",
      answer: "Fifteen ornament ideas plus one complete flat star pattern.",
    },
    {
      slug: "how-to-crochet-a-christmas-gift-card-holder",
      title: "Christmas gift card holder",
      answer: "Last-minute crochet pocket for one standard ID-1 gift card.",
    },
    {
      slug: "how-to-crochet-a-christmas-tree",
      title: "How to crochet a Christmas tree",
      answer: "Standing cone, flat triangle, or stacked-round Christmas trees.",
    },
    {
      slug: "crochet-spiral-christmas-tree-ornament",
      title: "Spiral Christmas tree ornament",
      answer: "Hanging spiral tree ornament with star and bell finishing.",
    },
    {
      slug: "christmas-granny-square-variations",
      title: "Christmas granny square variations",
      answer: "Red and green granny layouts that avoid muddy Christmas colors.",
    },
    {
      slug: "yarn-for-christmas-crochet",
      title: "Yarn for Christmas crochet",
      answer: "Which yarn works for ornaments, gifts, sparkle accents, and candle safety.",
    },
    {
      slug: "elegant-twist-crochet-ear-warmer",
      title: "Elegant twist crochet ear warmer",
      answer: "Fast cozy headwear gift when you do not know a full hat size.",
    },
    {
      slug: "navy-lace-fingerless-gloves",
      title: "Navy lace fingerless gloves",
      answer: "Fingerless gloves for cold hands — a practical grandma Christmas gift.",
    },
    {
      slug: "how-to-crochet-a-simple-flower",
      title: "How to crochet a simple flower",
      answer: "Flat five-petal flower used for monograms, cozies, and gift trim.",
    },
    {
      slug: "how-to-crochet-a-snowflake",
      title: "How to crochet a snowflake",
      answer: "Three-round snowflake that needs stiffening before it hangs flat.",
    },
    {
      slug: "crochet-mug-cozy-for-beginners",
      title: "Crochet mug cozy for beginners",
      answer: "Evening gift sized from the real mug, including the handle.",
    },
    {
      slug: "how-to-crochet-a-chunky-beanie",
      title: "How to crochet a chunky beanie",
      answer: "Weekend beanie gift sized from a hat the person already wears.",
    },
    {
      slug: "crochet-christmas-tree-garlic-holder",
      title: "Christmas tree garlic holder",
      answer: "Kitchen Christmas tree gift that stores garlic in mesh branches.",
    },
    {
      slug: "crochet-christmas-tree-plastic-bag-holder",
      title: "Christmas tree plastic bag holder",
      answer: "Hollow Christmas tree that holds grocery bags for a useful kitchen gift.",
    },
  ].map((link) => [link.slug, link]),
);

export function isChristmasGiftClusterSlug(slug: string): boolean {
  return CLUSTER_SET.has(slug);
}

export function isChristmasHubSlug(slug: string): boolean {
  return HUB_SET.has(slug);
}

export function christmasLinkMeta(slug: string): ChristmasLink | undefined {
  return LINK_META[slug];
}

/**
 * Curated internal backlinks for a Christmas-cluster page.
 * Hubs link to sibling hubs + top spokes. Spokes link via SPOKE_BACKLINKS.
 */
export function christmasBacklinksFor(slug: string): ChristmasLink[] {
  if (!CLUSTER_SET.has(slug)) return [];

  if (HUB_SET.has(slug)) {
    const hubPeers = CHRISTMAS_HUBS.filter((hub) => hub.slug !== slug);
    const spokeDefaults = [
      "floral-crochet-alphabet-a-to-z",
      "crochet-rose-bouquet-collection",
      "crochet-christmas-tree-hat",
      "10-christmas-crochet-ornament-patterns",
      "how-to-crochet-a-christmas-gift-card-holder",
      "yarn-for-christmas-crochet",
      "easy-crochet-christmas-ornaments",
      "snowman-wink-crochet-hat",
    ]
      .map((spoke) => LINK_META[spoke])
      .filter(Boolean) as ChristmasLink[];
    return [...hubPeers, ...spokeDefaults].slice(0, 10);
  }

  const mapped = (SPOKE_BACKLINKS[slug] ?? CHRISTMAS_HUBS.map((hub) => hub.slug))
    .map((id) => LINK_META[id])
    .filter((link): link is ChristmasLink => Boolean(link) && link.slug !== slug);

  return mapped.slice(0, 6);
}

/** Prefer other Christmas-gift cluster posts, then same-category, then newest. */
export function christmasRelatedRank(
  currentSlug: string,
  entrySlug: string,
  sameCategory: boolean,
  pubDateMs: number,
): [number, number, number] {
  const currentInCluster = CLUSTER_SET.has(currentSlug);
  const entryInCluster = CLUSTER_SET.has(entrySlug);
  const clusterBoost =
    currentInCluster && entryInCluster ? 0 : entryInCluster ? 1 : 2;
  return [clusterBoost, sameCategory ? 0 : 1, -pubDateMs];
}

/** ItemList for Christmas hub pages — helps Google + answer engines map the topic. */
export function christmasHubItemListForSite(siteUrl: string) {
  const origin = siteUrl.replace(/\/$/, "");
  return {
    "@type": "ItemList",
    name: "Christmas crochet gift guides",
    description:
      "US-term Christmas crochet guides for handmade gifts, grandma presents, personalized monograms, and ornaments.",
    numberOfItems: CHRISTMAS_HUBS.length,
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    itemListElement: CHRISTMAS_HUBS.map((hub, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: hub.title,
      description: hub.answer,
      url: `${origin}/${hub.slug}/`,
    })),
  };
}

export const CHRISTMAS_PILLAR_SLUG = "christmas-crochet";

/** Hub slugs get the strongest sitemap priority during Christmas season. */
export const CHRISTMAS_SITEMAP_PRIORITY = new Map<string, number>([
  ["christmas-crochet", 1.0],
  ["last-minute-christmas-crochet-gifts", 1.0],
  ["crochet-gifts-for-grandma", 1.0],
  ["personalized-crochet-gift-ideas", 1.0],
  ["crochet-christmas-gift-ideas", 0.95],
  ["floral-crochet-alphabet-a-to-z", 0.9],
  ["crochet-rose-bouquet-collection", 0.9],
  ["crochet-christmas-tree-hat", 0.9],
  ["snowman-wink-crochet-hat", 0.9],
  ["10-christmas-crochet-ornament-patterns", 0.9],
  ["easy-crochet-christmas-ornaments", 0.85],
  ["how-to-crochet-a-christmas-gift-card-holder", 0.9],
  ["yarn-for-christmas-crochet", 0.85],
]);
