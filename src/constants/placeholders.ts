/*
 * The bracketed placeholder copy from Figma. The site shows these while
 * Travis hasn't supplied the real content yet, so a half-filled site still
 * looks deliberate. They live in one place so finding what's still missing is
 * a single search.
 */

/** Footer and contact page, until siteSettings.email is set. */

/** Availability line when siteSettings has no label of its own. */
export const AVAILABILITY_LABELS = {
  open: "Open to commissions",
  closed: "Not taking new work",
} as const;

/** Generic bracketed stand-ins, as Figma writes them. */
export const PLACEHOLDER_TEXT = {
  projectTitle: "[Project title]",
  year: "[Year]",
  brief: "[One short line describing the project, 15 words at most.]",
  meaning: "[One or two sentences on what this piece is about emotionally.]",
  role: "[Your role]",
  tools: "Photoshop, [other tools]",
  brandIntro: "[One line on the brand and what you make for them each week.]",
  overview:
    "[Two or three sentences: who the brand is, what the studio delivers for them, and your part in it.]",
  studio: "[Studio name]",
  startYear: "[Start year]",
  monthYear: "[Month Year]",
  deliverableTitle: "[Deliverable title]",
  type: "[Type]",
  date: "[Date]",
  statement: "[One-sentence statement of what you make and why.]",
  replyTime: '[Typical reply time, for example "within three days".]',
  noteTitle: "[Note title]",
  noteSummary: "[One-sentence summary.]",
  episodeSummary: "[One-sentence summary of the conversation.]",
  answer: "[Your answer.]",
  filmTitle: "[Film title]",
  logline: "[Logline: one or two sentences about the film.]",
  episodeTitle: "[Episode title]",
  director: "[Your name]",
  filmStatement:
    "[Two or three sentences on why you are making this film and what you want it to feel like.]",
  filmStill: "Film still or title card",
  shotDescription: "[Shot description]",
} as const;

/**
 * Home → Selected work while no projects exist: Figma's five placeholder
 * slots, as [placeholder label, discipline value].
 */
export const SELECTED_WORK_PLACEHOLDERS: readonly (readonly [string, string])[] = [
  ["Motion piece", "motion"],
  ["Poster", "poster"],
  ["Poster", "poster"],
  ["Identity", "identity"],
  ["Motion piece", "motion"],
];

/** Brand rows: the deliverable types, until a brand has deliverables. */
export const BRAND_TYPES_PLACEHOLDER = "[Social] · [Posters] · [Motion]";

/** Film status and format line, until a film exists. */
export const FILM_META_PLACEHOLDER = ["In development", "Short film"] as const;

/** Storyboard frames to show while a film has none. */
export const STORYBOARD_PLACEHOLDER_COUNT = 3;

/**
 * Work → Side projects while no projects exist: seven slots, so all three
 * rows of the grid recipe show. As [placeholder label, discipline value].
 */
export const SIDE_PROJECT_PLACEHOLDERS: readonly (readonly [string, string])[] = [
  ["Poster", "poster"],
  ["Motion piece", "motion"],
  ["Poster", "poster"],
  ["Identity", "identity"],
  ["Motion piece", "motion"],
  ["Motion piece", "motion"],
  ["Poster", "poster"],
];

/** Brand rows while no brands exist. */
export const BRAND_NAME_PLACEHOLDER = "[Brand name]";
export const BRAND_PLACEHOLDER_COUNT = 3;

/** Project page → Process, while a project has no steps: Figma's three. */
export const PROCESS_PLACEHOLDER_LABELS = ["Start", "Layers", "Final"] as const;

/** Project page image slots while a project has none. */
export const SUPPORTING_IMAGE_COUNT = 2;
export const DETAIL_CROP_COUNT = 3;

/** Brand page → deliverables while a brand has none: two month groups, as in Figma. */
export const DELIVERABLE_PLACEHOLDER_GROUPS = [7, 4] as const;

/** "[N] deliverables", the count over a placeholder month. */
export const DELIVERABLE_COUNT_PLACEHOLDER = "[N] deliverables";

/** About → bio, while the about page has no body: Figma's three paragraphs. */
export const BIO_PLACEHOLDERS = [
  "[Paragraph 1: who you are and where you work from.]",
  "[Paragraph 2: how you got into design and what you care about.]",
  "[Paragraph 3: where you are heading with film.]",
] as const;

/** About → Tools, until the about page lists them. */
export const TOOLS_PLACEHOLDER = ["Photoshop", "[Motion tool]", "[Editing tool]"] as const;

/** About → Services and the contact form's project types, until siteSettings lists them. */
export const SERVICES_PLACEHOLDER = ["Poster design", "Motion design", "Visual identity"] as const;

/** About → Questions, until the about page has its own. */
export const FAQ_PLACEHOLDER_QUESTIONS = [
  "How long does a project take?",
  "How does pricing work?",
  "How many revisions are included?",
] as const;

/** Notes → Archive while there are no notes: Figma's four rows, by kind value. */
export const NOTE_PLACEHOLDER_KINDS = ["episode", "essay", "episode", "behindTheScenes"] as const;

/** An essay's body until it's written. */
export const ESSAY_BODY_PLACEHOLDER = "[The essay, written in the Studio.]";
