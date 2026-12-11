import { notFound } from "next/navigation";

import { DISCIPLINES } from "@/constants/content";
import { OG_ALT, OG_EYEBROWS, OG_IMAGE_SIZE } from "@/constants/seo";
import { getProject } from "@/features/work/services/workService";
import { ogCard } from "@/lib/og/ogCard";
import { optionTitle } from "@/lib/utils/collectionUtils";
import { ogEyebrow } from "@/lib/utils/ogUtils";

/** A project's share card: the cover (or the Studio's share image) and title. */
export const alt = OG_ALT.project;
export const size = OG_IMAGE_SIZE;
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const project = await getProject((await params).slug);
  if (!project) notFound();
  return ogCard({
    eyebrow: ogEyebrow(
      OG_EYEBROWS.project,
      optionTitle(DISCIPLINES, project.discipline),
      project.year,
    ),
    title: project.title,
    description: project.brief,
    image: project.seo?.image ?? project.cover,
  });
}
