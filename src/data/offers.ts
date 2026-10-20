import type { ImageMetadata } from "astro";
import hero from "../assets/offers/kitchen-campaign-hero.png";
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
    lede: "Give those crumpled grocery bags a proper home. A lemon-trimmed mesh holder that hangs from one knob, with a front opening for the next bag.",
    badge: "Kitchen project",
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
        text: "A clear path from the first round to the hanging straps.",
      },
      {
        title: "Stitch diagrams",
        text: "Pictures for the mesh, the front opening, the straps, and the lemons.",
      },
      {
        title: "Material checklist",
        text: "The yarn colors, hook, and how much to pick up before you start.",
      },
      {
        title: "Finishing notes",
        text: "How the holder hangs, and how to keep plastic bags out of little hands.",
      },
    ],
    steps: [
      {
        title: "Click the button",
        text: "Tap View Available Bonus to open the offer.",
      },
      {
        title: "Pick an offer",
        text: "Choose one of the available promotions. What appears can vary.",
      },
      {
        title: "Finish it",
        text: "Complete the steps that offer asks for.",
      },
      {
        title: "Open the holder guide",
        text: "When the offer is accepted, you continue to the plastic bag holder guide.",
      },
    ],
    images: [
      {
        src: hero,
        alt: "Illustration of a kitchen counter with crochet lemon projects, including a hanging bag, towel, coasters, and a potholder",
        caption: "Illustration. Campaign artwork for this kitchen project.",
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
      note: "Some optional bonus resources may require completing a third-party promotional offer. Offer availability and requirements can vary.",
      bonusTitle: "the plastic bag holder guide",
      bonusItems: ["The plastic bag holder guide"],
    },
  },
} as const satisfies Record<string, Offer>;

export type OfferId = keyof typeof offers;

export function getOffer(id: string): Offer | undefined {
  const offer = offers[id as OfferId];
  if (!offer?.enabled) return undefined;
  return offer;
}
