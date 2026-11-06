import { listingForSlug } from "./homeProjects";

/** Articles that force Etsy traffic for the first N homepage/article visits. */
export const ETSY_PDF_UNLOCK_VISIT = 4;

const FUNNEL_KEYS: Record<string, string> = {
  "snowman-wink-crochet-hat": "ce-pdf-gate:snowman-wink-crochet-hat",
  "how-to-crochet-a-plastic-bag-holder":
    "ce-pdf-gate:how-to-crochet-a-plastic-bag-holder",
};

export function etsyPdfFunnelKey(slug: string): string | undefined {
  return FUNNEL_KEYS[slug];
}

export function etsyPdfFunnelUrl(slug: string): string | undefined {
  if (!FUNNEL_KEYS[slug]) return undefined;
  return listingForSlug(slug);
}

export function isEtsyPdfFunnelSlug(slug: string): boolean {
  return Boolean(FUNNEL_KEYS[slug]);
}
