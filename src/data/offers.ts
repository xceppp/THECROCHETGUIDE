import type { ImageMetadata } from "astro";
import hero from "../assets/articles/how-to-crochet-a-plastic-bag-holder-result.jpg";
import detail from "../assets/articles/how-to-crochet-a-plastic-bag-holder-2.jpg";
import materials from "../assets/articles/how-to-crochet-a-plastic-bag-holder-1.jpg";

/**
 * OGAds lockers whose published script was inspected.
 * `1xjpv1` defines og_load() and does not call it by itself, so a click can
 * open it. The offer destination may be a public page. This site does not
 * pretend that page is a private download.
 */
export const LOCKER_CATALOG = {
  "1xjpv1": {
    scriptUrl: "https://trckapp.org/cl/js/1xjpv1",
    loadMethod: "javascript",
  },
} as const;

export type OfferImage = {
  src: ImageMetadata;
  alt: string;
  caption: string;
};

type FreeArticleAccess = {
  kind: "free-article";
  href: string;
  ctaLabel: string;
  note: string;
};

type LockerAccess = {
  kind: "locker";
  ctaLabel: string;
  note: string;
  lockerId: keyof typeof LOCKER_CATALOG;
  /** Separate resource the locker is allowed to gate. Never an existing free URL. */
  bonusTitle: string;
  bonusItems: string[];
};

export type Offer = {
  id: string;
  enabled: boolean;
  title: string;
  headline: string;
  lede: string;
  level: string;
  materials: string[];
  included: string[];
  images: OfferImage[];
  access: FreeArticleAccess | LockerAccess;
};

export const offers = {
  offer1: {
    id: "offer1",
    enabled: true,
    title: "Hanging plastic bag holder",
    headline: "Discover a Beautiful Crochet Kitchen Project",
    lede: "Explore the finished design, materials, and practical details of this handmade kitchen organizer. The written tutorial is free on this site.",
    level: "Confident beginner",
    materials: [
      "Worsted cotton in pale yellow, lemon yellow, and sage-olive",
      "5.0 mm hook, or the hook that matches the stated gauge",
      "A shopping estimate of 160–220 g total, not a weighed sample",
    ],
    included: [
      "The full stitch-by-stitch tutorial, free at its own URL",
      "The materials and gauge notes published with that tutorial",
      "Step diagrams for the mesh tube, front oval, straps, and lemons",
    ],
    images: [
      {
        src: hero,
        alt: "Illustration of a pale yellow crochet mesh bag holder with two straps, a front oval, and three lemon appliqués, hanging from a cabinet knob",
        caption: "Illustration. The hanging holder this campaign describes.",
      },
      {
        src: detail,
        alt: "Illustration close-up of the mesh, front oval, and lemon appliqués on the same pale yellow bag holder",
        caption: "Illustration. Mesh, oval, and lemons on the same holder.",
      },
      {
        src: materials,
        alt: "Illustration of pale yellow and lemon yarn, a small crochet lemon, a hook, scissors, stuffing, stitch markers, and a yarn needle",
        caption: "Illustration. Materials the tutorial lists for this holder.",
      },
    ],
    access: {
      kind: "locker",
      lockerId: "1xjpv1",
      ctaLabel: "Continue",
      note: "This opens a third-party promotional offer. The link in that offer can be the public tutorial. The same tutorial is already free on this site. There is no PDF.",
      bonusTitle: "the public hanging bag-holder tutorial",
      bonusItems: [
        "The public tutorial link configured in the offer",
      ],
    },
  },
} as const satisfies Record<string, Offer>;

export type OfferId = keyof typeof offers;

export function getOffer(id: string): Offer | undefined {
  const offer = offers[id as OfferId];
  if (!offer?.enabled) return undefined;
  return offer;
}
