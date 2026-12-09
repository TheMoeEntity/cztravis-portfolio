import { SideProjectsSection } from "@/features/work/components/SideProjectsSection";
import type { FilteredSideProjectsProps } from "@/features/work/types";
import { parseDiscipline } from "@/features/work/utils/workUtils";

/**
 * Reads the ?type= filter, which only exists per request, then renders the
 * section. Kept apart so only this part waits on the URL; the page around it
 * stays prerendered (see work/projects/page.tsx).
 */
export async function FilteredSideProjects({ items, searchParams }: FilteredSideProjectsProps) {
  const { type } = await searchParams;
  return <SideProjectsSection items={items} discipline={parseDiscipline(type)} />;
}
