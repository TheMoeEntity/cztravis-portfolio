import { JSON_LD_IMAGE_WIDTH } from "@/constants/seo";
import { sanityImageUrl } from "@/lib/sanity/imageUrl";
import type { MediaImage } from "@/types/ui";

/** An image's absolute URL for structured data: full width, CDN-chosen format. */
export function jsonLdImage(image: MediaImage | null | undefined): string | null {
  return sanityImageUrl(image, { width: JSON_LD_IMAGE_WIDTH });
}
