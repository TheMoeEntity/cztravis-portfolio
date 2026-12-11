import { notFound } from "next/navigation";

import { OG_ALT, OG_EYEBROWS, OG_IMAGE_SIZE } from "@/constants/seo";
import { getBrand } from "@/features/brands/services/brandService";
import { ogCard } from "@/lib/og/ogCard";
import { ogEyebrow } from "@/lib/utils/ogUtils";

/** A brand's share card: its cover and name. */
export const alt = OG_ALT.brand;
export const size = OG_IMAGE_SIZE;
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const brand = await getBrand((await params).slug);
  if (!brand) notFound();
  return ogCard({
    eyebrow: ogEyebrow(OG_EYEBROWS.brand, brand.studio),
    title: brand.name,
    description: brand.intro,
    image: brand.seo?.image ?? brand.cover,
  });
}
