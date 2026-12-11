// From @sanity/image-url, not next-sanity/image: that one pulls in next/image,
// which server-only callers (share cards, structured data) don't need.
import { createImageUrlBuilder, isImageWithAsset } from "@sanity/image-url";

import { SANITY_IMAGE_PROJECT } from "@/lib/sanity/imageProject";
import type { SanityImageUrlOptions } from "@/types/og";
import type { MediaImage } from "@/types/ui";

const builder = createImageUrlBuilder({
  projectId: SANITY_IMAGE_PROJECT.projectId ?? "",
  dataset: SANITY_IMAGE_PROJECT.dataset ?? "",
});

/**
 * An absolute Sanity CDN URL for places outside <Image>: share cards and
 * structured data. With a height, it's cropped to that shape around the
 * hotspot Travis set in the Studio. Null when there's no uploaded image.
 */
export function sanityImageUrl(
  image: MediaImage | null | undefined,
  { width, height, format }: SanityImageUrlOptions,
): string | null {
  if (!image || !isImageWithAsset(image)) return null;
  let url = builder
    .image(image)
    .width(width)
    .fit(height ? "crop" : "max");
  if (height) url = url.height(height);
  url = format ? url.format(format) : url.auto("format");
  return url.url();
}
