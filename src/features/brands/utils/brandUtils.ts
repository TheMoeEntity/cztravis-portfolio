import { DEFAULT_CADENCE } from "@/constants/copy";
import { DELIVERABLE_TYPES } from "@/constants/content";
import { BRAND_TYPES_PLACEHOLDER } from "@/constants/placeholders";
import { ROUTES } from "@/constants/routes";
import type { BrandSummary } from "@/features/brands/types";
import type { BrandRowProps } from "@/types/ui";

/** URL of a brand's page. */
export function brandHref(slug: string): string {
  return `${ROUTES.brandWork}/${slug}`;
}

/**
 * "Weekly deliverables Social · Posters", in the fixed type order (not the
 * order deliverables happen to come back in). Figma's bracketed types stand
 * in until the brand has deliverables.
 */
export function brandSummary(cadence: string | null, types: readonly (string | null)[]): string {
  const labels = DELIVERABLE_TYPES.filter((t) => types.includes(t.value)).map((t) => t.title);
  return `${cadence ?? DEFAULT_CADENCE} ${labels.length > 0 ? labels.join(" · ") : BRAND_TYPES_PLACEHOLDER}`;
}

export function toBrandRow(brand: BrandSummary, index: number): BrandRowProps {
  return {
    index: index + 1,
    name: brand.name,
    href: brand.slug ? brandHref(brand.slug) : ROUTES.brandWork,
    summary: brandSummary(brand.cadence, brand.types ?? []),
    previews: brand.previews ?? [],
  };
}

/** Featured brands, else the first brands by position; deleted picks are skipped. */
export function featuredBrandRows(
  picked: readonly (BrandSummary | null)[] | null,
  first: readonly BrandSummary[],
): BrandRowProps[] {
  const picks = (picked ?? []).filter((b): b is BrandSummary => b !== null);
  return (picks.length > 0 ? picks : first).map(toBrandRow);
}
