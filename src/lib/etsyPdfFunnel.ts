import { FEATURED_PDFS, listingForSlug } from "./homeProjects";

/**
 * Homepage / feed clicks for every featured PDF article always open Etsy.
 * Snowman / lemon article pages stay gated forever (no free unlock).
 */
const FUNNEL_KEYS: Record<string, string> = Object.fromEntries(
  FEATURED_PDFS.map((item) => [item.slug, `ce-pdf-gate:${item.slug}`]),
);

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
