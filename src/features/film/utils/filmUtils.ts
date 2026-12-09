import { FILM_STATUSES } from "@/constants/content";
import {
  FILM_META_PLACEHOLDER,
  PLACEHOLDER_TEXT,
  STORYBOARD_PLACEHOLDER_COUNT,
} from "@/constants/placeholders";
import { ROUTES } from "@/constants/routes";
import type { FilmBandProps, StoryboardFrame } from "@/features/film/types";
import type { FEATURED_FILM_QUERY_RESULT } from "@/types/sanity.generated";

/** Display label of a film status ("inDevelopment" → "In development"). */
export function filmStatusLabel(status: string | null | undefined): string | undefined {
  return FILM_STATUSES.find((option) => option.value === status)?.title;
}

/** The film's storyboard, or empty frames so the band keeps its shape. */
function storyboardFrames(film: FEATURED_FILM_QUERY_RESULT): StoryboardFrame[] {
  const frames = film?.storyboard ?? [];
  if (frames.length > 0) {
    return frames.map(({ _key, image }) => ({ key: _key, image }));
  }
  return Array.from({ length: STORYBOARD_PLACEHOLDER_COUNT }, (_, i) => ({ key: `frame-${i}` }));
}

/** Props for the Home film band, with Figma's placeholders where data is missing. */
export function toFilmBandProps(film: FEATURED_FILM_QUERY_RESULT): FilmBandProps {
  return {
    title: film?.title ?? PLACEHOLDER_TEXT.filmTitle,
    meta: film ? [filmStatusLabel(film.status), film.format] : FILM_META_PLACEHOLDER,
    logline: film?.logline ?? PLACEHOLDER_TEXT.logline,
    href: ROUTES.film,
    still: film?.still,
    poster: film?.poster,
    storyboard: storyboardFrames(film),
  };
}
