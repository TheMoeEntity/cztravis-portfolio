import { ROUTES } from "@/constants/routes";
import type { FaqItem } from "@/features/about/types";
import type { StoryboardFrame } from "@/features/film/types";
import type { NoteRowProps } from "@/features/notes/types";
import type { BrandRowProps, EditorialItem, MetaItem, SocialLinkItem, TabItem } from "@/types/ui";

/*
 * Sample props for the kitchen sink, copied from the Figma placeholders. No
 * images: every frame shows its placeholder, which is the state most of the
 * site will launch in.
 */

/** Grid items labelled like Figma's placeholders: "[MOTION PIECE, 3:2]" over "… · MOTION · …". */
function gridItems(prefix: string, labels: readonly string[]): EditorialItem[] {
  return labels.map((label, i) => ({
    key: `${prefix}-${i}`,
    href: `${ROUTES.sideProjects}/${prefix}-${i}`,
    placeholderLabel: label,
    caption: ["[Project title]", label.replace(" piece", ""), "[Year]"],
  }));
}

/** Home → Selected work, in Figma's order. */
export const SAMPLE_GRID_ITEMS = gridItems("selected", [
  "Motion piece",
  "Poster",
  "Poster",
  "Identity",
  "Motion piece",
]);

/** Work → Side projects: seven items, so all three recipe rows show. */
export const SAMPLE_SIDE_PROJECTS = gridItems("side", [
  "Poster",
  "Motion piece",
  "Poster",
  "Identity",
  "Motion piece",
  "Motion piece",
  "Poster",
]);

export const SAMPLE_DELIVERABLES: EditorialItem[] = Array.from({ length: 7 }, (_, i) => ({
  key: `deliverable-${i}`,
  placeholderLabel: "Deliverable",
  caption: ["[Deliverable title]", "[Type]", "[Date]"],
}));

export const SAMPLE_BRANDS: BrandRowProps[] = ["Speakeasy", "Bosswoods", "Cocofest"].map(
  (name, i) => ({
    index: i + 1,
    name,
    href: `${ROUTES.brandWork}/${name.toLowerCase()}`,
    summary: "Weekly deliverables [Social] · [Posters] · [Motion]",
    previews: [],
  }),
);

export const SAMPLE_NOTES: NoteRowProps[] = [
  { kindLabel: "Episode", title: "[Episode title]" },
  { kindLabel: "Essay", title: "[Note title]" },
  { kindLabel: "Behind the scenes", title: "[Note title]" },
].map((note, i) => ({
  ...note,
  id: `sample-${i}`,
  href: `${ROUTES.notes}/sample-${i}`,
  date: "[Date]",
  summary: "[One-sentence summary.]",
}));

export const SAMPLE_CREDITS: MetaItem[] = [
  { label: "Role", value: "[Your role]" },
  { label: "Tools", value: "Photoshop, [other tools]" },
  { label: "Year", value: "[Year]" },
  { label: "Client", value: '[Client or "Personal work"]' },
];

export const SAMPLE_BRAND_META: MetaItem[] = [
  { label: "Studio", value: "[Studio name]" },
  { label: "Role", value: "[Your role]" },
  { label: "Cadence", value: "Weekly deliverables" },
  { label: "Period", value: "[Start year] to present" },
];

export const SAMPLE_TABS: TabItem[] = [
  { label: "All", count: 12, href: ROUTES.work, isActive: true },
  { label: "Brand work", count: 8, href: ROUTES.brandWork, isActive: false },
  { label: "Side projects", count: 4, href: ROUTES.sideProjects, isActive: false },
];

export const SAMPLE_FILTERS = ["All", "Posters", "Motion", "Identity"].map((label, i) => ({
  label,
  href: i === 0 ? ROUTES.sideProjects : `${ROUTES.sideProjects}?type=${label.toLowerCase()}`,
  isActive: i === 0,
}));

export const SAMPLE_STORYBOARD: StoryboardFrame[] = [1, 2, 3].map((scene) => ({
  key: `scene-${scene}`,
  caption: `Scene ${scene} · [Shot description]`,
}));

export const SAMPLE_FAQS: FaqItem[] = [
  "How long does a project take?",
  "How does pricing work?",
  "How many revisions are included?",
].map((question) => ({ question, answer: "[Your answer.]" }));

export const SAMPLE_SOCIALS: SocialLinkItem[] = [
  { label: "Instagram", url: "https://instagram.com/" },
  { label: "YouTube", url: "https://youtube.com/" },
];
