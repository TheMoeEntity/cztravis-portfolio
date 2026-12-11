import { PAGE_DESCRIPTIONS, PAGE_TITLES } from "@/constants/copy";
import { OG_ALT, OG_IMAGE_SIZE } from "@/constants/seo";
import { SITE_NAME } from "@/constants/site";
import { getAboutPage } from "@/features/about/services/aboutService";
import { ogCard } from "@/lib/og/ogCard";
import { getSiteSettings } from "@/lib/sanity/siteSettings";
import { ogEyebrow } from "@/lib/utils/ogUtils";

/** About's share card: Travis's name and portrait. */
export const alt = OG_ALT.page;
export const size = OG_IMAGE_SIZE;
export const contentType = "image/png";

export default async function Image() {
  const [settings, about] = await Promise.all([getSiteSettings(), getAboutPage()]);
  return ogCard({
    eyebrow: ogEyebrow(PAGE_TITLES.about, settings?.jobTitle),
    title: settings?.ownerName ?? settings?.title ?? SITE_NAME,
    description: about?.statement ?? PAGE_DESCRIPTIONS.about,
    image: about?.seo?.image ?? about?.portrait,
  });
}
