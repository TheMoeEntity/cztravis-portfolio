import type { GridRecipe, PlaceholderShade, SlottedItem } from "@/types/ui";

/**
 * Pairs each item with its slot in a grid recipe, row by row. When the items
 * outnumber the recipe's slots, the rows start again from the top, so a long
 * list keeps the same rhythm. An empty recipe places nothing. `offset` starts
 * at a later slot, so a grid can continue where the previous one stopped.
 */
export function assignGridSlots<T>(
  recipe: GridRecipe,
  items: readonly T[],
  offset = 0,
): SlottedItem<T>[] {
  const slots = recipe.flat();
  return items.flatMap((item, i) => {
    const slot = slots[(offset + i) % slots.length];
    return slot ? [{ item, slot }] : [];
  });
}

/** Cycles Figma's three placeholder tans, so neighbouring blocks never share a shade. */
export function shadeFor(index: number): PlaceholderShade {
  return ((index % 3) + 1) as PlaceholderShade;
}

/**
 * The `sizes` hint for an image filling `span` of 12 columns, so the browser
 * downloads a file no wider than it needs. Full width on phones, a share of
 * the viewport from 768px, and a fixed width once the 1440px column stops
 * growing (1312px of content inside the 64px gutters).
 */
export function slotSizes(span: number): string {
  const share = span / 12;
  return `(min-width: 1440px) ${Math.round(1312 * share)}px, (min-width: 768px) ${Math.round(share * 100)}vw, 100vw`;
}
