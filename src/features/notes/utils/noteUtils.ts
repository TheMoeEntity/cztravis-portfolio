import { DEFAULT_SERIES_NAME, SECTION_LABELS, SERIES_DESCRIPTION } from "@/constants/copy";
import { PLACEHOLDER_TEXT } from "@/constants/placeholders";
import { ROUTES } from "@/constants/routes";
import type { NotesTeaserProps } from "@/features/notes/types";
import type { LATEST_EPISODE_QUERY_RESULT } from "@/types/sanity.generated";

/** URL of a note's page. */
export function noteHref(slug: string): string {
  return `${ROUTES.notes}/${slug}`;
}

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
