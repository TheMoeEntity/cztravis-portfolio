import { DEFAULT_INTROS, PAGE_TITLES, WORK_TAB_LABELS } from "@/constants/copy";
import { OG_ALT, OG_IMAGE_SIZE } from "@/constants/seo";
import { ogCard } from "@/lib/og/ogCard";
import { getSiteSettings } from "@/lib/sanity/siteSettings";

/** This page's share card (see app/(site)/opengraph-image.tsx for why each page has one). */
export const alt = OG_ALT.page;
export const size = OG_IMAGE_SIZE;
export const contentType = "image/png";

export default async function Image() {
  const settings = await getSiteSettings();
  return ogCard({
    eyebrow: PAGE_TITLES.work,
    title: WORK_TAB_LABELS.sideProjects,
    description: settings?.sideProjectsIntro ?? DEFAULT_INTROS.sideProjects,
  });
}
