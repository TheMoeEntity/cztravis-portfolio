import { EditorialGrid } from "@/components/shared/EditorialGrid";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { MonthGridProps } from "@/features/brands/types";

/** Deliverables in month groups: "November 2026 · 12 deliverables" over each grid. */
export function MonthGrid({ months }: MonthGridProps) {
  // Each month continues the grid recipe where the previous one stopped, as
  // in Figma (a 7-item month, then a 4-item month in the 4:5 row).
  const offsets = months.map((_, i) =>
    months.slice(0, i).reduce((sum, month) => sum + month.items.length, 0),
  );
  return (
    <div className="flex flex-col gap-16">
      {months.map(({ key, label, countLabel, items }, i) => (
        <section key={key} className="flex flex-col gap-6">
          <header className="flex items-baseline justify-between gap-6 border-t border-line pt-12">
            <DisplayHeading as="h3" size={36}>
              {label}
            </DisplayHeading>
            <Eyebrow>{countLabel}</Eyebrow>
          </header>
          <EditorialGrid recipe="deliverables" items={items} offset={offsets[i]} />
        </section>
      ))}
    </div>
  );
}
