import { describe, expect, it } from "vitest";

import { assignGridSlots, shadeFor, slotSizes } from "@/lib/utils/gridUtils";
import type { GridRecipe } from "@/types/ui";

const RECIPE: GridRecipe = [
  [
    { span: 7, ratio: "3:2" },
    { span: 5, ratio: "4:5" },
  ],
  [{ span: 6, ratio: "1:1" }],
];

describe("assignGridSlots", () => {
  const ratios = (count: number) =>
    assignGridSlots(
      RECIPE,
      Array.from({ length: count }, (_, i) => i),
    ).map((s) => s.slot.ratio);

  it("fills slots row by row and keeps each item with its slot", () => {
    expect(ratios(2)).toEqual(["3:2", "4:5"]);
    expect(assignGridSlots(RECIPE, ["a", "b"])[1]).toEqual({
      item: "b",
      slot: { span: 5, ratio: "4:5" },
    });
  });

  it("starts the recipe again when items outnumber slots", () => {
    expect(ratios(5)).toEqual(["3:2", "4:5", "1:1", "3:2", "4:5"]);
  });

  it("returns nothing for no items or an empty recipe", () => {
    expect(assignGridSlots(RECIPE, [])).toEqual([]);
    expect(assignGridSlots([], ["a", "b"])).toEqual([]);
  });
});

describe("shadeFor", () => {
  it("cycles 1, 2, 3", () => {
    expect([0, 1, 2, 3, 4].map(shadeFor)).toEqual([1, 2, 3, 1, 2]);
  });
});

describe("slotSizes", () => {
  it("caps at the 1312px content width and scales below it", () => {
    expect(slotSizes(6)).toBe("(min-width: 1440px) 656px, (min-width: 768px) 50vw, 100vw");
    expect(slotSizes(12)).toBe("(min-width: 1440px) 1312px, (min-width: 768px) 100vw, 100vw");
  });
});

describe("assignGridSlots with an offset", () => {
  it("continues the recipe from the given slot, wrapping around", () => {
    const recipe: GridRecipe = [
      [{ span: 6, ratio: "3:2" }],
      [
        { span: 3, ratio: "1:1" },
        { span: 3, ratio: "4:5" },
      ],
    ];
    const slotted = assignGridSlots(recipe, ["a", "b", "c"], 1);
    expect(slotted.map((s) => s.slot.ratio)).toEqual(["1:1", "4:5", "3:2"]);
  });
});
