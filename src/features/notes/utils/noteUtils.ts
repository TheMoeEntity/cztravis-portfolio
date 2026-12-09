import { NOTE_KINDS } from "@/constants/content";
import {
  DEFAULT_SERIES_NAME,
  EPISODE_META_LABELS,
  SECTION_LABELS,
  SERIES_DESCRIPTION,
} from "@/constants/copy";
import { NOTE_PLACEHOLDER_KINDS, PLACEHOLDER_TEXT } from "@/constants/placeholders";
import { ROUTES } from "@/constants/routes";
import type {
  GuestWorkItem,
  LatestNoteProps,
  Note,
  NoteRowProps,
  NotesIndex,
  NotesTeaserProps,
  NoteSummary,
} from "@/features/notes/types";
import { formatShortDate } from "@/lib/utils/dateUtils";
import { noteHref } from "@/lib/utils/routeUtils";
import { joinMeta } from "@/lib/utils/textUtils";
import type { LATEST_EPISODE_QUERY_RESULT } from "@/types/sanity.generated";
import type { MetaItem } from "@/types/ui";

/** Props for the Home notes teaser; the series line stands in until an episode exists. */
export function toNotesTeaserProps(
  episode: LATEST_EPISODE_QUERY_RESULT,
  seriesName: string | null | undefined,
): NotesTeaserProps {
  return {
    label: [SECTION_LABELS.notes, seriesName ?? DEFAULT_SERIES_NAME],
    title: episode?.title ?? PLACEHOLDER_TEXT.episodeTitle,
    summary: episode?.summary ?? SERIES_DESCRIPTION,
    href: episode?.slug ? noteHref(episode.slug) : ROUTES.notes,
    thumbnail: episode?.cover,
  };
}

/** Display label of a note kind ("behindTheScenes" → "Behind the scenes"). */
export function noteKindLabel(kind: string | null | undefined): string {
  return NOTE_KINDS.find((option) => option.value === kind)?.title ?? "";
}

/** "12 Nov 2026 · Essay", with Figma's "[Date]" while a date is missing. */
export function noteMeta(date: string | null | undefined, kind: string | null | undefined): string {
  return joinMeta([date ? formatShortDate(date) : PLACEHOLDER_TEXT.date, noteKindLabel(kind)]);
}

export function toNoteRow(note: NoteSummary): NoteRowProps {
  return {
    id: note._id,
    href: noteHref(note.slug ?? ""),
    date: note.date ? formatShortDate(note.date) : PLACEHOLDER_TEXT.date,
    kindLabel: noteKindLabel(note.kind),
    title: note.title ?? PLACEHOLDER_TEXT.noteTitle,
    summary: note.summary,
    thumbnail: note.cover,
  };
}

/** Figma's four archive rows, shown while there are no notes. */
export function archivePlaceholders(): NoteRowProps[] {
  return NOTE_PLACEHOLDER_KINDS.map((kind, i) => ({
    id: `placeholder-${i}`,
    href: ROUTES.notes,
    date: PLACEHOLDER_TEXT.date,
    kindLabel: noteKindLabel(kind),
    title: kind === "episode" ? PLACEHOLDER_TEXT.episodeTitle : PLACEHOLDER_TEXT.noteTitle,
    summary: PLACEHOLDER_TEXT.noteSummary,
  }));
}

/**
 * Splits the notes (newest first) into the featured episode and the archive.
 * "Latest" is the newest episode, not the newest note: the slot is the
 * layer0 series' shop window. If there's no episode yet it shows Figma's
 * placeholder, and every note goes to the archive.
 */
export function toNotesIndex(
  notes: readonly NoteSummary[],
  seriesName: string | null | undefined,
): NotesIndex {
  const episode = notes.find((note) => note.kind === "episode" && note.slug);
  const latest: LatestNoteProps = {
    label: [SECTION_LABELS.latest, seriesName ?? DEFAULT_SERIES_NAME],
    meta: noteMeta(episode?.date, "episode"),
    title: episode?.title ?? PLACEHOLDER_TEXT.episodeTitle,
    summary: episode?.summary ?? PLACEHOLDER_TEXT.episodeSummary,
    href: episode?.slug ? noteHref(episode.slug) : ROUTES.notes,
    cover: episode?.cover,
  };
  const rest = notes.filter((note) => note !== episode && note.slug);
  return { latest, archive: rest.length > 0 ? rest.map(toNoteRow) : archivePlaceholders() };
}

/** Episode page → the guest column: only the rows Travis filled in. */
export function episodeMeta(note: Note): MetaItem[] {
  const rows: [string, string | null | undefined][] = [
    [EPISODE_META_LABELS.guest, note.guestName],
    [EPISODE_META_LABELS.discipline, note.guestDiscipline],
    [EPISODE_META_LABELS.recorded, note.recordedOn ? formatShortDate(note.recordedOn) : null],
    [EPISODE_META_LABELS.runtime, note.runtime],
  ];
  return rows.flatMap(([label, value]) => (value ? [{ label, value }] : []));
}

/** Episode page → the guest's pieces, skipping any without a title. */
export function guestWorkItems(note: Note): GuestWorkItem[] {
  return (note.guestWork ?? []).flatMap(({ _key, image, title, year }) =>
    title ? [{ key: _key, image, title, year }] : [],
  );
}
