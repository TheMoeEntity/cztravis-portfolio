import Link from "next/link";

import { Caption } from "@/components/ui/Caption";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { GRID_RECIPES } from "@/constants/editorialGrid";
import { assignGridSlots, shadeFor, slotSizes } from "@/lib/utils/gridUtils";
import type { EditorialGridProps, GridSlot } from "@/types/ui";

/* Written out in full so Tailwind can find every class in the source. */
const SPAN_CLASS: Record<GridSlot["span"], string> = {
  3: "md:col-span-3",
  4: "md:col-span-4",
  5: "md:col-span-5",
  6: "md:col-span-6",
  7: "md:col-span-7",
  8: "md:col-span-8",
};

/**
 * The asymmetric image grid (Selected work, Side projects, deliverables).
 * Each item gets its width and ratio from the recipe, by position, so the
 * composition holds whatever editors add (see constants/editorialGrid.ts).
 *
 * Figures in a row align to the top and keep their own heights, as in Figma.
 * On phones it's a single column; each image keeps its ratio.
 */
export function EditorialGrid({ recipe, items, offset = 0 }: EditorialGridProps) {
  return (
    <ul className="grid grid-cols-1 items-start gap-x-6 gap-y-10 md:grid-cols-12 md:gap-y-12">
      {assignGridSlots(GRID_RECIPES[recipe], items, offset).map(
        ({ item, slot: { span, ratio } }, i) => {
          const figure = (
            <figure className="flex flex-col gap-3">
              <MediaFrame
                image={item.image}
                ratio={ratio}
                label={item.placeholderLabel}
                shade={shadeFor(offset + i)}
                sizes={slotSizes(span)}
              />
              <figcaption>
                <Caption parts={item.caption} />
              </figcaption>
            </figure>
          );
          return (
            <li key={item.key} className={SPAN_CLASS[span]}>
              {item.href ? (
                <Link href={item.href} className="block">
                  {figure}
                </Link>
              ) : (
                figure
              )}
            </li>
          );
        },
      )}
    </ul>
  );
}
