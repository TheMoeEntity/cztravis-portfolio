import { notFound } from "next/navigation";

import { NOTE_KINDS } from "@/constants/content";
import { OG_ALT, OG_IMAGE_SIZE } from "@/constants/seo";
import { getNote } from "@/features/notes/services/noteService";
import { ogCard } from "@/lib/og/ogCard";
import { optionTitle } from "@/lib/utils/collectionUtils";
import { formatShortDate } from "@/lib/utils/dateUtils";
import { ogEyebrow } from "@/lib/utils/ogUtils";

/** A note's share card: kind and date, title, cover. */
export const alt = OG_ALT.note;
export const size = OG_IMAGE_SIZE;
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const note = await getNote((await params).slug);
  if (!note) notFound();
  return ogCard({
    eyebrow: ogEyebrow(
      optionTitle(NOTE_KINDS, note.kind),
      note.date ? formatShortDate(note.date) : null,
    ),
    title: note.title,
    description: note.summary,
    image: note.seo?.image ?? note.cover,
  });
}
