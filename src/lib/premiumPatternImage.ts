import { getPostThumbnail } from "./postThumbnails";
import type { PremiumPattern } from "../data/premiumPatterns";

/** True when a real project picture is configured. Never invent one. */
export function patternHasImage(product: PremiumPattern): boolean {
  if (product.imageSrc) return true;
  if (product.articleSlug && getPostThumbnail(product.articleSlug)) return true;
  return false;
}
