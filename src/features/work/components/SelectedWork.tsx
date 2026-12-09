import { Container } from "@/components/layout/Container";
import { EditorialGrid } from "@/components/shared/EditorialGrid";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { LINK_LABELS, SECTION_LABELS } from "@/constants/copy";
import { ROUTES } from "@/constants/routes";
import type { SelectedWorkProps } from "@/features/work/types";

/** Home → Selected work: label and "All work" link over the asymmetric grid. */
export function SelectedWork({ items }: SelectedWorkProps) {
  return (
    <section className="pt-section">
      <Container className="flex flex-col gap-10">
        <SectionHeader
          title={SECTION_LABELS.selectedWork}
          link={{ label: LINK_LABELS.allWork, href: ROUTES.work }}
        />
        <EditorialGrid recipe="selected" items={items} />
      </Container>
    </section>
  );
}
