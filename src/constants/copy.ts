/*
 * Fixed interface copy from Figma: section labels, link texts and series
 * descriptions that aren't content Travis edits. One place, so a wording
 * change is a one-line edit and the same label never drifts between pages.
 */

export const SECTION_LABELS = {
  selectedWork: "Selected work",
  brandWork: "Brand work",
  film: "Film",
  storyboard: "Storyboard",
  notes: "Notes",
} as const;

export const LINK_LABELS = {
  allWork: "All work",
  viewFilm: "View film",
  watch: "Watch",
} as const;

/** Home → Brand work, right of the section label. */
export const HOME_BRAND_WORK_NOTE = "Weekly deliverables for brands I work with at Omen studioz";

/** The episode series, until siteSettings.seriesName is set. */
export const DEFAULT_SERIES_NAME = "layer0";

/** What the series is: the Home teaser's line under the episode title. */
export const SERIES_DESCRIPTION =
  "Conversations with creatives about the craft, the process and the choices behind the work.";

/** A brand's cadence, until the brand document sets its own. */
export const DEFAULT_CADENCE = "Weekly deliverables";
