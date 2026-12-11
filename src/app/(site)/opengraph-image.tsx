import { OG_ALT, OG_EYEBROWS, OG_IMAGE_SIZE } from "@/constants/seo";
import { SITE_DESCRIPTION, SITE_NAME } from "@/constants/site";
import { ogCard } from "@/lib/og/ogCard";
import { getSiteSettings } from "@/lib/sanity/siteSettings";

/*
 * The home page's share card: name, what Travis does, and the hero image.
 *
 * Every page has its own opengraph-image file, on purpose. A card file does
 * reach the pages below it, but each page also sets `openGraph` (through
 * pageMetadata), and Next merges metadata one level deep: the page's
 * openGraph object replaces the inherited one, image and all. A card in the
 * page's own folder wins over that object, so that's where each one lives.
 */
export const alt = OG_ALT.site;
export const size = OG_IMAGE_SIZE;
export const contentType = "image/png";

export default async function Image() {
  const settings = await getSiteSettings();
  return ogCard({
    eyebrow: settings?.jobTitle ?? OG_EYEBROWS.site,
    title: settings?.title ?? SITE_NAME,
    description: settings?.description ?? SITE_DESCRIPTION,
    image: settings?.hero?.image,
  });
}
