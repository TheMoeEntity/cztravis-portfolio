import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { PageSkeleton } from "@/components/layout/PageSkeleton";
import { NoteDetail } from "@/features/notes/components/NoteDetail";
import { getNote, getNotes } from "@/features/notes/services/noteService";
import { NOTE_KINDS } from "@/constants/content";
import { getSiteSettings } from "@/lib/sanity/siteSettings";
import { optionTitle, slugParams } from "@/lib/utils/collectionUtils";
import { noteHref } from "@/lib/utils/routeUtils";
import { pageMetadata } from "@/lib/utils/seoUtils";

export async function generateStaticParams() {
  const notes = await getNotes();
  return slugParams(notes.map((note) => note.slug));
}

export async function generateMetadata({ params }: PageProps<"/notes/[slug]">): Promise<Metadata> {
  const [note, settings] = await Promise.all([getNote((await params).slug), getSiteSettings()]);
  // Unknown slugs get a real 404 from src/proxy.ts; this is the fallback.
  if (!note) notFound();
  return pageMetadata({
    title: note.title,
    description: note.summary,
    path: noteHref(note.slug),
    seo: note.seo,
    keywords: [
      optionTitle(NOTE_KINDS, note.kind),
      note.kind === "episode" ? settings?.seriesName : null,
      note.guestName,
      note.guestDiscipline,
    ],
    siteKeywords: settings?.keywords,
    type: "article",
    publishedTime: note.date,
    modifiedTime: note._updatedAt,
  });
}

/** A note's page. The slug is read inside Suspense (see the brand page for why). */
export default function NotePage({ params }: PageProps<"/notes/[slug]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <NoteDetail params={params} />
    </Suspense>
  );
}
