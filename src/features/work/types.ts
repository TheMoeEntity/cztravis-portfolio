import type { PROJECT_QUERY_RESULT, SELECTED_WORK_QUERY_RESULT } from "@/types/sanity.generated";
import type { Discipline } from "@/types/content";
import type { EditorialItem, MediaImage, MetaItem, TabItem } from "@/types/ui";

/** A side project as the grids need it: the shape every work query projects. */
export type ProjectCard = NonNullable<SELECTED_WORK_QUERY_RESULT["latest"]>[number];

export interface SelectedWorkProps {
  items: readonly EditorialItem[];
}

/** A grid item that remembers its discipline, so the filter can apply to it. */
export interface DisciplineItem {
  discipline: string | null;
  item: EditorialItem;
}

/** Which Work tab is showing, and how many items each tab holds. */
export interface WorkTabsInput {
  active: "all" | "brandWork" | "sideProjects";
  brandCount: number;
  projectCount: number;
}

export interface WorkSwitchProps {
  tabs: readonly TabItem[];
}

export interface SideProjectsSectionProps {
  items: readonly DisciplineItem[];
  /** The ?type= value, or null for "All". */
  discipline: Discipline | null;
}

/** The URL's search parameters, as Next passes them to a page (a promise). */
export type WorkSearchParams = Promise<Record<string, string | string[] | undefined>>;

export interface FilteredSideProjectsProps {
  items: readonly DisciplineItem[];
  searchParams: WorkSearchParams;
}

/** A project as its page receives it (never null: the page 404s first). */
export type Project = NonNullable<PROJECT_QUERY_RESULT>;

/** An image slot on the project page: the image, or a placeholder label. */
export interface ProjectImageSlot {
  key: string;
  image?: MediaImage | null;
  /** Shown under the image ("01 · Start"); omitted where Figma has none. */
  caption?: string;
}

export interface ProjectImagesProps {
  supporting: readonly ProjectImageSlot[];
  crops: readonly ProjectImageSlot[];
}

export interface ProjectProcessProps {
  steps: readonly ProjectImageSlot[];
}

export interface ProjectCreditsProps {
  items: readonly MetaItem[];
}

/** URL data as Next passes it to a page: a promise, read inside Suspense. */
export interface ProjectDetailProps {
  params: Promise<{ slug: string }>;
}

/** Motion project → one breakdown loop, ready to play. */
export interface BreakdownClip {
  key: string;
  label: string;
  url: string;
  mimeType?: string | null;
  poster?: MediaImage | null;
}

export interface ProjectBreakdownProps {
  clips: readonly BreakdownClip[];
}
