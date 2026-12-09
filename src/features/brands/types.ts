import type { FEATURED_BRANDS_QUERY_RESULT } from "@/types/sanity.generated";
import type { BrandRowProps } from "@/types/ui";

/** A brand as the brand rows need it. */
export type BrandSummary = NonNullable<FEATURED_BRANDS_QUERY_RESULT["first"]>[number];

export interface BrandWorkSectionProps {
  brands: readonly BrandRowProps[];
}
