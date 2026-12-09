/*
 * Fixed option lists shared by the Sanity schemas (dropdowns and radios in the
 * Studio) and the site (filter chips, labels). Defining each list once means a
 * new discipline shows up in the Studio and on the Work page together, and the
 * two can never disagree.
 *
 * `value` is stored in the content (never rename it without a migration);
 * `title` is the label people see and can change freely.
 */

/**
 * Side-project disciplines: the filter on Work → Side projects. `singular`
 * is the caption label ("[Project title] · Poster · 2026"); `placeholder`
 * names an empty image slot ("[MOTION PIECE, 3:2]"), both as in Figma.
 */
export const DISCIPLINES = [
  { value: "poster", title: "Posters", singular: "Poster", placeholder: "Poster" },
  { value: "motion", title: "Motion", singular: "Motion", placeholder: "Motion piece" },
  { value: "identity", title: "Identity", singular: "Identity", placeholder: "Identity" },
] as const;

/** Kinds of weekly brand deliverable. */
export const DELIVERABLE_TYPES = [
  { value: "social", title: "Social" },
  { value: "poster", title: "Posters" },
  { value: "motion", title: "Motion" },
] as const;

/** Kinds of note. Episodes are the layer0 series; the others are writing. */
export const NOTE_KINDS = [
  { value: "episode", title: "Episode" },
  { value: "essay", title: "Essay" },
  { value: "behindTheScenes", title: "Behind the scenes" },
] as const;

/** Production stages of a film. */
export const FILM_STATUSES = [
  { value: "inDevelopment", title: "In development" },
  { value: "preProduction", title: "Pre-production" },
  { value: "inProduction", title: "In production" },
  { value: "postProduction", title: "Post-production" },
  { value: "released", title: "Released" },
] as const;

/** Social platforms the footer and contact page can link to. */
export const SOCIAL_PLATFORMS = [
  { value: "instagram", title: "Instagram" },
  { value: "youtube", title: "YouTube" },
  { value: "behance", title: "Behance" },
  { value: "vimeo", title: "Vimeo" },
  { value: "x", title: "X" },
  { value: "linkedin", title: "LinkedIn" },
] as const;

/** Where a contact-form inquiry is in its life. */
export const INQUIRY_STATUSES = [
  { value: "new", title: "New" },
  { value: "replied", title: "Replied" },
  { value: "archived", title: "Archived" },
] as const;

/** A brief must stay a one-liner (Figma: "15 words at most"). */
export const BRIEF_MAX_WORDS = 15;

/** Fallback for credits when a project has no client. */
export const PERSONAL_WORK_LABEL = "Personal work";

/** Deliverables loaded per page on a brand page ("Show earlier work" loads the next). */
export const DELIVERABLES_PAGE_SIZE = 24;
