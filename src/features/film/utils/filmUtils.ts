import { FILM_STATUSES } from "@/constants/content";
import { FILM_CREDIT_LABELS } from "@/constants/copy";
import {
  FILM_META_PLACEHOLDER,
  PLACEHOLDER_TEXT,
  STORYBOARD_PLACEHOLDER_COUNT,
} from "@/constants/placeholders";
import { ROUTES } from "@/constants/routes";
import type {
  FilmBandProps,
  FilmPageProps,
  StoryboardFrame,
  StoryboardInput,
  StoryboardOptions,
} from "@/features/film/types";
import { toVideoSource } from "@/lib/utils/playerUtils";
import { noteHref } from "@/lib/utils/routeUtils";
import type { FEATURED_FILM_QUERY_RESULT, FILM_PAGE_QUERY_RESULT } from "@/types/sanity.generated";

/** Display label of a film status ("inDevelopment" → "In development"). */
export function filmStatusLabel(status: string | null | undefined): string | undefined {
  return FILM_STATUSES.find((option) => option.value === status)?.title;
}

/**
 * A storyboard, or empty frames so the row keeps its shape. With captions
 * (the film page), each frame reads "Scene 1 · Shot description".
 */
function storyboardFrames(
  frames: StoryboardInput | null | undefined,
  { captions }: StoryboardOptions,
): StoryboardFrame[] {
  const list: StoryboardInput =
    frames && frames.length > 0
      ? frames
      : Array.from({ length: STORYBOARD_PLACEHOLDER_COUNT }, (_, i) => ({
          _key: `frame-${i}`,
          image: null,
          shot: null,
        }));
  return list.map(({ _key, image, shot }, i) => ({
    key: _key,
    image,
    caption: captions ? `Scene ${i + 1} · ${shot ?? PLACEHOLDER_TEXT.shotDescription}` : undefined,
  }));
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
    storyboard: storyboardFrames(film?.storyboard, { captions: false }),
  };
}

/** Props for the film page, with Figma's placeholders where data is missing. */
export function toFilmPageProps(film: FILM_PAGE_QUERY_RESULT): FilmPageProps {
  return {
    title: film?.title ?? PLACEHOLDER_TEXT.filmTitle,
    meta: film ? [filmStatusLabel(film.status), film.format] : FILM_META_PLACEHOLDER,
    logline: film?.logline ?? PLACEHOLDER_TEXT.logline,
    still: film?.still,
    video: toVideoSource(film?.video),
    credits: [
      { label: FILM_CREDIT_LABELS.director, value: film?.director ?? PLACEHOLDER_TEXT.director },
      { label: FILM_CREDIT_LABELS.format, value: film?.format ?? FILM_META_PLACEHOLDER[1] },
      { label: FILM_CREDIT_LABELS.year, value: film?.year?.toString() ?? PLACEHOLDER_TEXT.year },
    ],
    statement: film?.statement ?? PLACEHOLDER_TEXT.filmStatement,
    storyboard: storyboardFrames(film?.storyboard, { captions: true }),
    followHref: film?.latestNote?.slug ? noteHref(film.latestNote.slug) : ROUTES.notes,
  };
}
