import type { MediaImage } from "@/types/ui";

export interface NoteRowProps {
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
