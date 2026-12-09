/** An RGB colour, 0–255 per channel. */
export type Rgb = readonly [number, number, number];

/** A generated test image: a diagonal gradient with a soft disc. */
export interface GradientImageSpec {
  width: number;
  height: number;
  from: Rgb;
  to: Rgb;
}

/** A document id and whether it already exists (published or as a draft). */
export interface SeedPlan<T extends { _id: string }> {
  existing: Set<string>;
  missing: T[];
}

/**
 * Fields to fill on an existing document, only where empty. Keys may be
 * dotted paths ("hero.image").
 */
export interface FieldFill {
  id: string;
  fields: Record<string, unknown>;
}

/** Which of a fill's keys are empty on the document, or why it's skipped. */
export interface FillPlan {
  id: string;
  keys: string[];
  /** "draft": someone has unpublished edits open; "absent": no such document. */
  skipped?: "draft" | "absent";
}
