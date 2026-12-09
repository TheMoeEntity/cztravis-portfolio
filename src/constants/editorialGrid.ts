import type { GridRecipe, GridRecipeName } from "@/types/ui";

/*
 * The editorial grid's fixed compositions, measured from Figma.
 *
 * Every grid in the design sits on 12 columns with 24px gutters: a third is
 * 4 columns, a half 6, a quarter 3, and the Home grid's odd-looking 755px and
 * 533px figures are exactly 7 and 5 columns. Each recipe lists its rows; items
 * fill the slots in order and the rows repeat for longer lists.
 *
 * Editors choose content and order, never size. That's what keeps the
 * composition intact a year from now.
 */
export const GRID_RECIPES: Record<GridRecipeName, GridRecipe> = {
  /** Home → Selected work, and Work → All. */
  selected: [
    [
      { span: 7, ratio: "3:2" },
      { span: 5, ratio: "4:5" },
    ],
    [
      { span: 4, ratio: "1:1" },
      { span: 4, ratio: "4:5" },
      { span: 4, ratio: "3:2" },
    ],
  ],
  /** Work → Side projects. */
  sideProjects: [
    [
      { span: 4, ratio: "4:5" },
      { span: 8, ratio: "3:2" },
    ],
    [
      { span: 4, ratio: "1:1" },
      { span: 4, ratio: "4:5" },
      { span: 4, ratio: "3:2" },
    ],
    [
      { span: 6, ratio: "3:2" },
      { span: 6, ratio: "3:2" },
    ],
  ],
  /** Brand work detail → one month of deliverables. */
  deliverables: [
    [
      { span: 6, ratio: "3:2" },
      { span: 3, ratio: "4:5" },
      { span: 3, ratio: "4:5" },
    ],
    [
      { span: 3, ratio: "1:1" },
      { span: 3, ratio: "1:1" },
      { span: 3, ratio: "1:1" },
      { span: 3, ratio: "1:1" },
    ],
    // Figma's second month shows this row on its own.
    [
      { span: 3, ratio: "4:5" },
      { span: 3, ratio: "4:5" },
      { span: 3, ratio: "4:5" },
      { span: 3, ratio: "4:5" },
    ],
  ],
};
