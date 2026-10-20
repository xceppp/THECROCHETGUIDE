import type { ImageMetadata } from "astro";
import hero from "../assets/articles/how-to-crochet-a-plastic-bag-holder-result.jpg";
import detail from "../assets/articles/how-to-crochet-a-plastic-bag-holder-2.jpg";
import opening from "../assets/articles/how-to-crochet-a-plastic-bag-holder-3.jpg";
import hanging from "../assets/articles/how-to-crochet-a-plastic-bag-holder-5.jpg";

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
  /** What the offer is allowed to send people to. It may be a public page. */
  bonusTitle: string;
  bonusItems: string[];
};

export type OfferFact = { label: string; value: string };
export type OfferFeature = { title: string; text: string };
export type OfferStep = { title: string; text: string };

export type Offer = {
  id: string;
  enabled: boolean;
  title: string;
  headline: string;
  lede: string;
  badge: string;
  details: OfferFact[];
  features: OfferFeature[];
  steps: OfferStep[];
  images: OfferImage[];
  access: FreeArticleAccess | LockerAccess;
};

export const offers = {
  offer1: {
    id: "offer1",
    enabled: true,
    title: "Crochet Kitchen Plastic Bag Holder",
    headline: "Crochet Kitchen Plastic Bag Holder",
    lede: "A pale yellow mesh holder with two straps, a front oval, and three lemon appliqués. The written tutorial is already free on this site.",
    badge: "Public tutorial",
    details: [
      { label: "Difficulty", value: "Confident beginner" },
      { label: "Estimated time", value: "Several hours, plus sewing the lemons and straps" },
      {
        label: "Materials",
        value: "Worsted cotton, a 5.0 mm hook, a yarn needle, and stuffing for the lemons",
      },
      { label: "Made for", value: "A hanging place for clean, dry plastic grocery bags" },
    ],
    features: [
      {
        title: "Written instructions",
        text: "The stitch sequence is on the public tutorial, not in a separate file.",
      },
      {
        title: "Stitch diagrams",
        text: "Diagrams for the mesh, the front oval, the straps, and the lemons.",
      },
      {
        title: "Material checklist",
        text: "Yarn colors, hook size, and the shopping estimate published with the tutorial.",
      },
      {
        title: "Practical notes",
        text: "Where to hang it, and why plastic bags stay away from children and pets.",
      },
    ],
    steps: [
      {
        title: "Click the button",
        text: "Tap View Available Bonus. The offer wall opens only after that click.",
      },
      {
        title: "Review the offers",
        text: "A third-party offer may appear. What is offered can vary.",
      },
      {
        title: "Continue only if you choose",
        text: "You can leave. This site does not record whether an offer was completed.",
      },
      {
        title: "Open the tutorial",
        text: "If the provider accepts a completion, their offer can send you to the public tutorial. That page is also free here. There is no PDF.",
      },
    ],
    images: [
      {
        src: hero,
        alt: "Illustration of a pale yellow crochet mesh bag holder with two straps, a front oval, and three lemon appliqués, hanging from a cabinet knob",
        caption: "Illustration. The holder this tutorial describes.",
      },
      {
        src: detail,
        alt: "Illustration close-up of the lemon appliqués and mesh on the same pale yellow bag holder",
        caption: "Illustration. Lemon appliqués and mesh.",
      },
      {
        src: opening,
        alt: "Illustration close-up of the front oval and solid lower band on the pale yellow mesh holder",
        caption: "Illustration. The front opening.",
      },
      {
        src: hanging,
        alt: "Illustration of the pale yellow mesh holder hanging by two straps from a cabinet knob",
        caption: "Illustration. The holder on a knob.",
      },
    ],
    access: {
      kind: "locker",
      lockerId: "1xjpv1",
      ctaLabel: "View Available Bonus",
      note: "Some optional bonus resources may require completing a third-party promotional offer. Offer availability and requirements can vary. The tutorial is already free on this site. There is no PDF.",
      bonusTitle: "the public hanging bag-holder tutorial",
      bonusItems: ["The public tutorial link configured in the offer"],
    },
  },
} as const satisfies Record<string, Offer>;

export type OfferId = keyof typeof offers;

export function getOffer(id: string): Offer | undefined {
  const offer = offers[id as OfferId];
  if (!offer?.enabled) return undefined;
  return offer;
}
