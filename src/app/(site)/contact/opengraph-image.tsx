import { PAGE_DESCRIPTIONS, PAGE_TITLES } from "@/constants/copy";
import { OG_ALT, OG_EYEBROWS, OG_IMAGE_SIZE } from "@/constants/seo";
import { ogCard } from "@/lib/og/ogCard";

/** This page's share card (see app/(site)/opengraph-image.tsx for why each page has one). */
export const alt = OG_ALT.page;
export const size = OG_IMAGE_SIZE;
export const contentType = "image/png";

export default async function Image() {
  return ogCard({
    eyebrow: OG_EYEBROWS.site,
    title: PAGE_TITLES.contact,
    description: PAGE_DESCRIPTIONS.contact,
  });
}
