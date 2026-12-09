import { Container } from "@/components/layout/Container";
import { EditorialGrid } from "@/components/shared/EditorialGrid";
import { FilterChips } from "@/components/ui/FilterChips";
import { NAV_LABELS } from "@/constants/copy";
import type { SideProjectsSectionProps } from "@/features/work/types";
import { disciplineFilters, filterByDiscipline } from "@/features/work/utils/workUtils";

/** Work → Side projects: the discipline filter over the side-projects grid. */
export function SideProjectsSection({ items, discipline }: SideProjectsSectionProps) {
  return (
    <section className="pt-16 pb-section">
      <Container className="flex flex-col gap-10">
        <FilterChips label={NAV_LABELS.sideProjectFilter} items={disciplineFilters(discipline)} />
        <EditorialGrid recipe="sideProjects" items={filterByDiscipline(items, discipline)} />
      </Container>
    </section>
  );
}
