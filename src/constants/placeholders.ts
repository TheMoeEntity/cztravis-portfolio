/*
 * The bracketed placeholder copy from Figma. The site shows these while
 * Travis hasn't supplied the real content yet, so a half-filled site still
 * looks deliberate. They live in one place so finding what's still missing is
 * a single search.
 */

/** Footer and contact page, until siteSettings.email is set. */
export const EMAIL_PLACEHOLDER = "[your email]";

/** Availability line when siteSettings has no label of its own. */
export const AVAILABILITY_LABELS = {
  open: "Open to commissions",
  closed: "Not taking new work",
} as const;

/** Generic bracketed stand-ins, as Figma writes them. */
export const PLACEHOLDER_TEXT = {
  projectTitle: "[Project title]",
  year: "[Year]",
  filmTitle: "[Film title]",
  logline: "[Logline: one or two sentences about the film.]",
  episodeTitle: "[Episode title]",
} as const;

/**
 * Home → Selected work while no projects exist: Figma's five placeholder
 * slots, as [placeholder label, caption discipline].
 */
export const SELECTED_WORK_PLACEHOLDERS: readonly (readonly [string, string])[] = [
  ["Motion piece", "Motion"],
  ["Poster", "Poster"],
  ["Poster", "Poster"],
  ["Identity", "Identity"],
  ["Motion piece", "Motion"],
];

/** Brand rows: the deliverable types, until a brand has deliverables. */
export const BRAND_TYPES_PLACEHOLDER = "[Social] · [Posters] · [Motion]";

/** Film status and format line, until a film exists. */
export const FILM_META_PLACEHOLDER = ["In development", "Short film"] as const;

/** Storyboard frames to show while a film has none. */
export const STORYBOARD_PLACEHOLDER_COUNT = 3;
