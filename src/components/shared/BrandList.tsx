import Link from "next/link";

import { MediaFrame } from "@/components/ui/MediaFrame";
import { shadeFor } from "@/lib/utils/gridUtils";
import { padIndex } from "@/lib/utils/textUtils";
import type { BrandListProps, BrandRowProps } from "@/types/ui";

/** Always three preview slots, as in Figma; missing ones show as plain blocks. */
const PREVIEW_SLOTS = 3;

/**
 * The numbered brand rows (Home and Work): 01 · name · cadence · three
 * previews, between hairlines. An ordered list, because the numbers mean
 * something: they're the brand order Travis sets in the Studio.
 */
export function BrandList({ brands }: BrandListProps) {
  return (
    <ol className="border-b border-line">
      {brands.map((brand) => (
        <li key={brand.href}>
          <BrandRow {...brand} />
        </li>
      ))}
    </ol>
  );
}

/**
 * One row. Column widths are Figma's (48 · 496 · 298 · 397 out of 1312) as
 * fractions, so the row scales down with the page.
 *
 * The whole row is clickable, but only the brand name is a link: its
 * ::after covers the row. Screen readers then hear one link named after the
 * brand, not a link wrapping a heading, a paragraph and three images.
 */
function BrandRow({ index, name, href, summary, previews }: BrandRowProps) {
  const slots = Array.from({ length: PREVIEW_SLOTS }, (_, i) => previews[i] ?? null);

  return (
    <article className="relative grid grid-cols-[3rem_minmax(0,1fr)] gap-x-6 gap-y-4 border-t border-line py-8 md:grid-cols-[48fr_496fr_298fr_397fr] md:items-start">
      <p className="text-label text-ink-muted uppercase">{padIndex(index)}</p>
      <h3 className="font-display text-display-64">
        <Link href={href} className="after:absolute after:inset-0 hover:underline">
          {name}
        </Link>
      </h3>
      <p className="col-start-2 text-body-sm text-ink-muted md:col-start-auto">{summary}</p>
      <div className="col-start-2 grid grid-cols-3 gap-2 md:col-start-auto">
        {slots.map((image, i) => (
          <MediaFrame
            key={i}
            image={image}
            ratio="4:5"
            shade={shadeFor(i)}
            sizes="(min-width: 1440px) 127px, (min-width: 768px) 9vw, 30vw"
          />
        ))}
      </div>
    </article>
  );
}
