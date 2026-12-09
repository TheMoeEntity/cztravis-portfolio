import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { PageSkeleton } from "@/components/layout/PageSkeleton";
import { NoteDetail } from "@/features/notes/components/NoteDetail";
import { getNote, getNotes } from "@/features/notes/services/noteService";
import { slugParams } from "@/lib/utils/collectionUtils";

export async function generateStaticParams() {
  const notes = await getNotes();
  return slugParams(notes.map((note) => note.slug));
}

export async function generateMetadata({ params }: PageProps<"/notes/[slug]">): Promise<Metadata> {
  const note = await getNote((await params).slug);
  // See the brand page: gives an unknown slug the 404 page's <title>.
  if (!note) notFound();
  return { title: note.title, description: note.summary };
}

/** A note's page. The slug is read inside Suspense (see the brand page for why). */
export default function NotePage({ params }: PageProps<"/notes/[slug]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <NoteDetail params={params} />
    </Suspense>
  );
}
