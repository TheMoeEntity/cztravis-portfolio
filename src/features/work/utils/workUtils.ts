import { DISCIPLINES } from "@/constants/content";
import { PLACEHOLDER_TEXT, SELECTED_WORK_PLACEHOLDERS } from "@/constants/placeholders";
import { ROUTES } from "@/constants/routes";
import type { ProjectCard } from "@/features/work/types";
import type { EditorialItem } from "@/types/ui";

/** The discipline's option, or undefined for a value the list doesn't know. */
function disciplineOf(value: string | null | undefined) {
  return DISCIPLINES.find((option) => option.value === value);
}

/** URL of a side project's page. */
export function projectHref(slug: string): string {
  return `${ROUTES.sideProjects}/${slug}`;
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

/** Figma's placeholder slots for Selected work, shown until projects exist. */
export function selectedWorkPlaceholders(): EditorialItem[] {
  return SELECTED_WORK_PLACEHOLDERS.map(([label, discipline], i) => ({
    key: `placeholder-${i}`,
    placeholderLabel: label,
    caption: [PLACEHOLDER_TEXT.projectTitle, discipline, PLACEHOLDER_TEXT.year],
  }));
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
