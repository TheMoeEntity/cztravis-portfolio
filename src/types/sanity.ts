import type { Brand, SiteSettings } from "@/types/sanity.generated";

/** Parameters of the "new deliverable for this brand" Studio template. */
export interface DeliverableTemplateParams {
  brandId: string;
}

/**
 * A document as the seed script writes it: the generated document type
 * without the fields Sanity sets itself.
 */
export type SeedDocument<T extends { _id: string }> = Omit<T, "_createdAt" | "_updatedAt" | "_rev">;

/** Every document type the seed script writes. Add a type here to seed it. */
export type SeededDocument = SeedDocument<SiteSettings> | SeedDocument<Brand>;
