import { DEFAULT_INTROS, PAGE_TITLES } from "@/constants/copy";
import { OG_ALT, OG_EYEBROWS, OG_IMAGE_SIZE } from "@/constants/seo";
import { ogCard } from "@/lib/og/ogCard";
import { getSiteSettings } from "@/lib/sanity/siteSettings";

/** This page's share card (see app/(site)/opengraph-image.tsx for why each page has one). */
export const alt = OG_ALT.page;
export const size = OG_IMAGE_SIZE;
export const contentType = "image/png";

export default async function Image() {
  const settings = await getSiteSettings();
  return ogCard({
    eyebrow: OG_EYEBROWS.site,
    title: PAGE_TITLES.notes,
    description: settings?.notesIntro ?? DEFAULT_INTROS.notes,
  });
}
