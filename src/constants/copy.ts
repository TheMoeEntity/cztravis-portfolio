/*
 * Fixed interface copy from Figma: section labels, link texts and series
 * descriptions that aren't content Travis edits. One place, so a wording
 * change is a one-line edit and the same label never drifts between pages.
 */

export const SECTION_LABELS = {
  selectedWork: "Selected work",
  brandWork: "Brand work",
  sideProjects: "Side projects",
  film: "Film",
  storyboard: "Storyboard",
  notes: "Notes",
  meaning: "Meaning",
  process: "Process",
  credits: "Credits",
  overview: "Overview",
  deliverables: "Deliverables",
  note: "Note",
  toolsAndServices: "Tools and services",
  tools: "Tools",
  services: "Services",
  questions: "Questions",
  latest: "Latest",
  archive: "Archive",
  breakdown: "Breakdown",
  chapters: "Chapters",
  conversation: "The conversation",
  guestWork: "The work we talked about",
  processStoryboard: "Process · Storyboard",
} as const;

/** Contact form field labels and the send button (the form posts in Phase 5). */
export const CONTACT_FORM_LABELS = {
  name: "Name",
  email: "Email",
  projectType: "Project type",
  message: "Message",
  send: "Send message",
} as const;

/** What the contact form says back. Field errors name the fix, not the rule. */
export const CONTACT_MESSAGES = {
  nameRequired: "Please tell me your name.",
  nameTooLong: "That name is longer than 100 characters.",
  emailInvalid: "That email doesn't look right. Check it for typos.",
  projectTypeRequired: "Choose the closest project type.",
  messageTooShort: "Tell me a little more about the project (a sentence or two).",
  messageTooLong: "That's over 5,000 characters. Trim it a little, or email me directly.",
  fixErrors: "Some fields need a look before this can be sent.",
  tooMany: "You've sent a few messages in a row. Please wait 15 minutes, or email me directly.",
  unavailable: "The form couldn't send just now. Please email me directly at",
  sending: "Sending…",
  successTitle: "Thanks, message received.",
  successBody: "I read every message myself and reply from my own inbox.",
} as const;

/** The mobile nav overlay's button and dialog. */
export const MENU_LABELS = {
  open: "Open menu",
  close: "Close menu",
  dialog: "Site menu",
} as const;

/** The floating button that returns to the top of the page. */
export const SCROLL_TOP_LABEL = "Back to top";

/** The bar shown while previewing drafts outside the Studio. */
export const PREVIEW_COPY = {
  label: "Draft preview",
  status: "You're seeing unpublished changes.",
  exit: "Exit preview",
  unavailable: "Preview isn't set up: add SANITY_API_READ_TOKEN (see .env.example).",
} as const;

/** "Written by …" under an essay's title. */
export const AUTHOR_PREFIX = "Written by";

/** Labels of the "Next …" footers and their way back. */
export const NEXT_LABELS = {
  project: "Next project",
  brand: "Next brand",
  backToProjects: "All",
  backToWork: "All work",
  note: "Next note",
  backToNotes: "All notes",
} as const;

/** Film page → Credits rows. */
export const FILM_CREDIT_LABELS = {
  director: "Director",
  format: "Format",
  year: "Year",
} as const;

/** Film page footer: links to the newest note about the film, else to Notes. */
export const FOLLOW_FILM_LABEL = "Follow this film in Notes";

/** Episode page → the guest column. */
export const EPISODE_META_LABELS = {
  guest: "Guest",
  discipline: "Discipline",
  recorded: "Recorded",
  runtime: "Runtime",
} as const;

/** Breadcrumb over a brand's title. */
export const BRAND_BREADCRUMB = "Work / Brand work";

/** Credits rows on a project page. */
export const CREDIT_LABELS = {
  role: "Role",
  tools: "Tools",
  year: "Year",
  client: "Client",
} as const;

/** The meta row on a brand page. */
export const BRAND_META_LABELS = {
  studio: "Studio",
  role: "Role",
  cadence: "Cadence",
  period: "Period",
} as const;

/** "2023 to present" / "2021 to 2024". */
export const PERIOD_PRESENT = "present";

/** Load-more link under a brand's deliverables. */
export const SHOW_EARLIER_LABEL = "Show earlier work";

export const LINK_LABELS = {
  allWork: "All work",
  viewAllBrandWork: "View all brand work",
  viewAllSideProjects: "View all side projects",
  startProject: "Start a project",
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

export const PAGE_TITLES = {
  work: "Work",
  notes: "Notes",
  about: "About",
  contact: "Contact",
  film: "Film",
} as const;

/** Work index tabs, in Figma's order. */
export const WORK_TAB_LABELS = {
  all: "All",
  brandWork: "Brand work",
  sideProjects: "Side projects",
} as const;

/** Accessible names for navigation landmarks that have no visible heading. */
export const NAV_LABELS = {
  workSections: "Work sections",
  sideProjectFilter: "Filter side projects",
} as const;

/** The "no filter" option of every filter row. */
export const FILTER_ALL_LABEL = "All";

/** Page intros from Figma, used until siteSettings has its own. */
export const DEFAULT_INTROS = {
  notes:
    "Process writing and layer0, a series where we sit down with creatives to uncover the real story behind the work.",
  work: "Weekly brand deliverables and personal side projects, kept apart.",
  brandWork: "Weekly deliverables made at Omen studioz for the brands I work with.",
  sideProjects: "Posters, motion and identity work made on my own terms.",
} as const;

/** Meta descriptions for pages whose visible intro doesn't fit as one. */
export const PAGE_DESCRIPTIONS = {
  about: "Who CZ.Travis is, how the work gets made, and the tools behind it.",
  contact: "Start a project with CZ.Travis: posters, motion, brand identity and film.",
} as const;

/** Brand page → Note, until the brand has its own credits note. */
export function defaultBrandNote(studio: string, brand: string): string {
  return `Produced at ${studio} for ${brand}. Shared with the studio's and the brand's permission. All rights belong to the brand.`;
}

/** "1 deliverable" / "12 deliverables". */
export function deliverableCount(count: number): string {
  return `${count} ${count === 1 ? "deliverable" : "deliverables"}`;
}

/** The 404 page, improvised from the site's own type (Figma has no 404 frame). */
export const NOT_FOUND_COPY = {
  eyebrow: "404",
  title: "Not found",
  intro: "This page doesn't exist, or it has moved. The work is still here.",
  metaTitle: "Page not found",
} as const;
