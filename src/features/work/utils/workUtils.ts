import type { Thing } from "schema-dts";

import { PAGE_TITLES } from "@/constants/copy";
import { jsonLdImage } from "@/lib/sanity/jsonLdImage";
import { optionTitle } from "@/lib/utils/collectionUtils";
import {
  breadcrumbJsonLd,
  creativeWorkJsonLd,
  youTubeVideo,
} from "@/lib/utils/structuredDataUtils";
import { DISCIPLINES } from "@/constants/content";
import { FILTER_ALL_LABEL, WORK_TAB_LABELS } from "@/constants/copy";
import { CREDIT_LABELS } from "@/constants/copy";
import { PERSONAL_WORK_LABEL } from "@/constants/content";
import {
  DETAIL_CROP_COUNT,
  PLACEHOLDER_TEXT,
  PROCESS_PLACEHOLDER_LABELS,
  SELECTED_WORK_PLACEHOLDERS,
  SIDE_PROJECT_PLACEHOLDERS,
  SUPPORTING_IMAGE_COUNT,
} from "@/constants/placeholders";
import { padIndex } from "@/lib/utils/textUtils";
import { ROUTES } from "@/constants/routes";
import type {
  BreakdownClip,
  DisciplineItem,
  Project,
  ProjectCard,
  ProjectImageSlot,
  ProjectImagesProps,
  WorkTabsInput,
} from "@/features/work/types";
import type { Discipline } from "@/types/content";
import type { EditorialItem, MediaImage, MetaItem, SwitchItem, TabItem } from "@/types/ui";
import { projectHref } from "@/lib/utils/routeUtils";

/** The discipline's option, or undefined for a value the list doesn't know. */
function disciplineOf(value: string | null | undefined) {
  return DISCIPLINES.find((option) => option.value === value);
}

/** A project as a grid item: cover, link and "Title · Poster · 2026" caption. */
export function projectToGridItem(project: ProjectCard): EditorialItem {
  const discipline = disciplineOf(project.discipline);
  return {
    key: project._id,
    href: project.slug ? projectHref(project.slug) : undefined,
    image: project.cover,
    placeholderLabel: discipline?.placeholder ?? "Project",
    caption: [project.title, discipline?.singular, project.year?.toString()],
  };
}

/** Placeholder grid items from [label, discipline value] pairs. */
function placeholderItems(slots: readonly (readonly [string, string])[]): DisciplineItem[] {
  return slots.map(([label, discipline], i) => ({
    discipline,
    item: {
      key: `placeholder-${i}`,
      placeholderLabel: label,
      caption: [
        PLACEHOLDER_TEXT.projectTitle,
        disciplineOf(discipline)?.singular,
        PLACEHOLDER_TEXT.year,
      ],
    },
  }));
}

/** Figma's placeholder slots for Selected work, shown until projects exist. */
export function selectedWorkPlaceholders(): EditorialItem[] {
  return placeholderItems(SELECTED_WORK_PLACEHOLDERS).map(({ item }) => item);
}

/** Side projects as filterable grid items, or Figma's seven placeholders while there are none. */
export function sideProjectItems(projects: readonly ProjectCard[]): DisciplineItem[] {
  if (projects.length === 0) return placeholderItems(SIDE_PROJECT_PLACEHOLDERS);
  return projects.map((project) => ({
    discipline: project.discipline,
    item: projectToGridItem(project),
  }));
}

/** The items of one discipline, or all of them when no filter is set. */
export function filterByDiscipline(
  items: readonly DisciplineItem[],
  discipline: Discipline | null,
): EditorialItem[] {
  return items
    .filter((entry) => discipline === null || entry.discipline === discipline)
    .map(({ item }) => item);
}

/**
 * Reads the ?type= filter. Anything that isn't a known discipline (a typo,
 * an old link, a repeated parameter) means "All", never an error page.
 */
export function parseDiscipline(value: string | string[] | undefined): Discipline | null {
  if (typeof value !== "string") return null;
  return disciplineOf(value)?.value ?? null;
}

/** URL of the side-projects list filtered to one discipline (or all). */
export function sideProjectsFilterHref(discipline: Discipline | null): string {
  return discipline ? `${ROUTES.sideProjects}?type=${discipline}` : ROUTES.sideProjects;
}

/** The filter row: "All" first, then every discipline. */
export function disciplineFilters(active: Discipline | null): SwitchItem[] {
  return [
    { label: FILTER_ALL_LABEL, href: sideProjectsFilterHref(null), isActive: active === null },
    ...DISCIPLINES.map(({ value, title }) => ({
      label: title,
      href: sideProjectsFilterHref(value),
      isActive: active === value,
    })),
  ];
}

/** The three Work tabs with their counts; "All" counts both kinds. */
export function workTabs({ active, brandCount, projectCount }: WorkTabsInput): TabItem[] {
  const tab = (key: WorkTabsInput["active"], href: string, count: number): TabItem => ({
    label: WORK_TAB_LABELS[key],
    href,
    count,
    isActive: key === active,
  });
  return [
    tab("all", ROUTES.work, brandCount + projectCount),
    tab("brandWork", ROUTES.brandWork, brandCount),
    tab("sideProjects", ROUTES.sideProjects, projectCount),
  ];
}

/**
 * What Selected work shows: Travis's picks, else the latest projects, else
 * the placeholders. Picks that point at a deleted project come back null
 * from GROQ and are skipped.
 */
export function selectedWorkItems(
  picked: readonly (ProjectCard | null)[] | null,
  latest: readonly ProjectCard[],
): EditorialItem[] {
  const picks = (picked ?? []).filter((p): p is ProjectCard => p !== null);
  const source = picks.length > 0 ? picks : latest;
  return source.length > 0 ? source.map(projectToGridItem) : selectedWorkPlaceholders();
}

/** "Poster · 2026", the label over a project's title. */
export function projectEyebrow(project: Project): string[] {
  return [
    disciplineOf(project.discipline)?.singular ?? "",
    project.year?.toString() ?? PLACEHOLDER_TEXT.year,
  ];
}

/**
 * Exactly `count` image slots: the project's images first, then empty
 * placeholder slots, so the layout keeps Figma's shape while images are
 * missing.
 */
export function imageSlots(
  images: readonly (MediaImage | null)[] | null,
  count: number,
  prefix: string,
): ProjectImageSlot[] {
  return Array.from({ length: count }, (_, i) => ({
    key: `${prefix}-${i}`,
    image: images?.[i] ?? null,
  }));
}

/** The process steps captioned "01 · Start", or Figma's three placeholder steps. */
export function processSlots(process: Project["process"]): ProjectImageSlot[] {
  const steps = process ?? [];
  if (steps.length > 0) {
    return steps.map((step, i) => ({
      key: step._key,
      image: step.image,
      caption: `${padIndex(i + 1)} · ${step.label}`,
    }));
  }
  return PROCESS_PLACEHOLDER_LABELS.map((label, i) => ({
    key: `process-${i}`,
    caption: `${padIndex(i + 1)} · ${label}`,
  }));
}

/** The supporting images (two) and detail crops (three) of a graphic project. */
export function projectImageSlots(project: Project): ProjectImagesProps {
  return {
    supporting: imageSlots(project.supportingImages, SUPPORTING_IMAGE_COUNT, "supporting"),
    crops: imageSlots(project.detailCrops, DETAIL_CROP_COUNT, "crop"),
  };
}

/** Credits rows; a project without a client is labelled "Personal work". */
export function projectCredits(project: Project): MetaItem[] {
  const tools = project.credits?.tools ?? [];
  return [
    { label: CREDIT_LABELS.role, value: project.credits?.role ?? PLACEHOLDER_TEXT.role },
    {
      label: CREDIT_LABELS.tools,
      value: tools.length > 0 ? tools.join(", ") : PLACEHOLDER_TEXT.tools,
    },
    { label: CREDIT_LABELS.year, value: project.year?.toString() ?? PLACEHOLDER_TEXT.year },
    { label: CREDIT_LABELS.client, value: project.credits?.client ?? PERSONAL_WORK_LABEL },
  ];
}

/** Motion project → the breakdown loops that have a clip uploaded. */
export function breakdownClips(project: Project): BreakdownClip[] {
  return (project.breakdown ?? []).flatMap(({ _key, label, poster, url, mimeType }) =>
    url ? [{ key: _key, label: label ?? "", url, mimeType, poster }] : [],
  );
}

/** A side project's structured data: the work itself, and Work › Side projects › title. */
export function projectJsonLd(project: Project, base: string): Thing[] {
  const path = projectHref(project.slug);
  const discipline = optionTitle(DISCIPLINES, project.discipline);
  const description = project.seo?.description ?? project.brief;
  const cover = jsonLdImage(project.cover);
  return [
    creativeWorkJsonLd({
      base,
      path,
      name: project.title,
      description,
      image: jsonLdImage(project.seo?.image) ?? cover,
      dateCreated: project.year,
      genre: discipline,
      keywords: [discipline, project.credits?.client],
      video: youTubeVideo({
        embed: project.video,
        name: project.title,
        description,
        posterUrl: cover,
        uploadDate: project._createdAt,
      }),
    }),
    breadcrumbJsonLd(base, [
      { name: PAGE_TITLES.work, path: ROUTES.work },
      { name: WORK_TAB_LABELS.sideProjects, path: ROUTES.sideProjects },
      { name: project.title, path },
    ]),
  ];
}
