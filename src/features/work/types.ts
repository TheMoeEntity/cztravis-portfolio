import type { SELECTED_WORK_QUERY_RESULT } from "@/types/sanity.generated";
import type { EditorialItem } from "@/types/ui";

/** A side project as the grids need it: the shape every work query projects. */
export type ProjectCard = NonNullable<SELECTED_WORK_QUERY_RESULT["latest"]>[number];

export interface SelectedWorkProps {
  items: readonly EditorialItem[];
}
