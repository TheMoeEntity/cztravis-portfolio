import { Container } from "@/components/layout/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FilterChips } from "@/components/ui/FilterChips";
import { SECTION_LABELS } from "@/constants/copy";
import { DeliverablesBrowser } from "@/features/brands/components/DeliverablesBrowser";
import type { DeliverablesSectionProps } from "@/features/brands/types";
import { deliverableFilters } from "@/features/brands/utils/brandUtils";

/** Brand page → Deliverables: label and type filter, then the month groups. */
export function DeliverablesSection({ brand, type, initialPage }: DeliverablesSectionProps) {
  return (
    <section className="pb-section">
      <Container className="flex flex-col gap-16">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <Eyebrow as="h2">{SECTION_LABELS.deliverables}</Eyebrow>
          <FilterChips
            label={`Filter ${brand.name} deliverables`}
            items={deliverableFilters({
              slug: brand.slug ?? "",
              types: brand.types ?? [],
              active: type,
            })}
          />
        </div>
        {/* Keyed by filter: a new filter starts from its own first page. */}
        <DeliverablesBrowser
          key={type ?? "all"}
          brandId={brand._id}
          type={type}
          initialPage={initialPage}
        />
      </Container>
    </section>
  );
}
