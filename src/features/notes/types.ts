import type { NOTE_QUERY_RESULT, NOTES_QUERY_RESULT } from "@/types/sanity.generated";
import type { ReactNode } from "react";

import type { MediaImage } from "@/types/ui";
import type { ChapterItem, VideoSource } from "@/types/video";

export interface NoteRowProps {
  /** Stable React key (a document id, or a placeholder's position). */
  id: string;
  href: string;
  /** Already formatted for display, e.g. "12 Nov 2026". */
  date: string;
  /** "Episode", "Essay", "Behind the scenes". */
  kindLabel: string;
  title: string;
  summary?: string | null;
  thumbnail?: MediaImage | null;
}

/** A row as NoteList renders it: its position picks the placeholder shade. */
export interface NoteRowItemProps extends NoteRowProps {
  index: number;
}

export interface NoteListProps {
  notes: readonly NoteRowProps[];
}

/** Home → Notes teaser, ready to render. */
export interface NotesTeaserProps {
  /** "Notes · layer0". */
  label: readonly string[];
  title: string;
  summary: string;
  href: string;
  thumbnail?: MediaImage | null;
}

export type NoteSummary = NOTES_QUERY_RESULT[number];

/** A note as its page receives it (never null: the page 404s first). */
export type Note = NonNullable<NOTE_QUERY_RESULT>;

/** Notes → Latest: the newest episode, large. */
export interface LatestNoteProps {
  /** "Latest · layer0". */
  label: readonly string[];
  /** "12 Nov 2026 · Episode". */
  meta: string;
  title: string;
  summary: string;
  href: string;
  cover?: MediaImage | null;
}

/** The Notes index split: the featured episode, then everything else. */
export interface NotesIndex {
  latest: LatestNoteProps;
  archive: NoteRowProps[];
}

export interface NoteDetailProps {
  params: Promise<{ slug: string }>;
}

/** Episode page: the player and chapters (one client island) with the page around them. */
export interface EpisodePlayerProps {
  source: VideoSource;
  poster?: MediaImage | null;
  title: string;
  chapters: readonly ChapterItem[];
  /** Left column (guest details), rendered on the server. */
  aside: ReactNode;
  /** Right column under the chapters (notes, quote, guest work), rendered on the server. */
  children: ReactNode;
}

export interface GuestWorkItem {
  key: string;
  image?: MediaImage | null;
  title: string;
  year?: number | null;
}

export interface GuestWorkProps {
  items: readonly GuestWorkItem[];
}

export interface NoteBodyProps {
  note: Note;
}
