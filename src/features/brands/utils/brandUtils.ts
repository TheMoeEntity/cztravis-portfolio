import type { Thing } from "schema-dts";

import { PAGE_TITLES, WORK_TAB_LABELS } from "@/constants/copy";
import { jsonLdImage } from "@/lib/sanity/jsonLdImage";
import { breadcrumbJsonLd, collectionPageJsonLd } from "@/lib/utils/structuredDataUtils";
import {
  BRAND_META_LABELS,
  DEFAULT_CADENCE,
  FILTER_ALL_LABEL,
  PERIOD_PRESENT,
  defaultBrandNote,
  deliverableCount,
} from "@/constants/copy";
import { DELIVERABLE_TYPES } from "@/constants/content";
import {
  BRAND_NAME_PLACEHOLDER,
  BRAND_PLACEHOLDER_COUNT,
  BRAND_TYPES_PLACEHOLDER,
  DELIVERABLE_COUNT_PLACEHOLDER,
  DELIVERABLE_PLACEHOLDER_GROUPS,
  PLACEHOLDER_TEXT,
} from "@/constants/placeholders";
import { formatShortDate, groupByMonth } from "@/lib/utils/dateUtils";
import { ROUTES } from "@/constants/routes";
import type {
  Brand,
  BrandSummary,
  DeliverableCard,
  DeliverableFilters,
  DeliverableFiltersInput,
  DeliverableMonth,
} from "@/features/brands/types";
import type { DeliverableType } from "@/types/content";
import type { BrandRowProps, EditorialItem, MetaItem } from "@/types/ui";
import { brandHref } from "@/lib/utils/routeUtils";
import { optionTitle } from "@/lib/utils/collectionUtils";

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

/** Figma's "[Brand name]" rows, shown until brands exist. */
export function brandRowPlaceholders(): BrandRowProps[] {
  return Array.from({ length: BRAND_PLACEHOLDER_COUNT }, (_, i) => ({
    index: i + 1,
    name: BRAND_NAME_PLACEHOLDER,
    href: ROUTES.brandWork,
    summary: brandSummary(null, []),
    previews: [],
  }));
}

/** Rows for the Work index: every brand, or the placeholders while there are none. */
export function allBrandRows(brands: readonly BrandSummary[]): BrandRowProps[] {
  return brands.length > 0 ? brands.map(toBrandRow) : brandRowPlaceholders();
}

/** Display label of a deliverable type ("poster" → "Posters"). */
function deliverableTypeLabel(type: string | null | undefined): string | undefined {
  return optionTitle(DELIVERABLE_TYPES, type);
}

/** "2023 to present" / "2021 to 2024", with Figma's placeholder for a missing start. */
export function brandPeriod(startYear: number | null, endYear: number | null): string {
  return `${startYear ?? PLACEHOLDER_TEXT.startYear} to ${endYear ?? PERIOD_PRESENT}`;
}

/** The meta row: Studio, Role, Cadence, Period. */
export function brandMeta(brand: Brand): MetaItem[] {
  return [
    { label: BRAND_META_LABELS.studio, value: brand.studio ?? PLACEHOLDER_TEXT.studio },
    { label: BRAND_META_LABELS.role, value: brand.role ?? PLACEHOLDER_TEXT.role },
    { label: BRAND_META_LABELS.cadence, value: brand.cadence ?? DEFAULT_CADENCE },
    { label: BRAND_META_LABELS.period, value: brandPeriod(brand.startYear, brand.endYear) },
  ];
}

/** The rights note under the deliverables. */
export function brandNote(brand: Brand): string {
  return brand.creditsNote ?? defaultBrandNote(brand.studio ?? PLACEHOLDER_TEXT.studio, brand.name);
}

/** Reads the ?type= filter; anything that isn't a deliverable type means "All". */
export function parseDeliverableType(value: string | string[] | undefined): DeliverableType | null {
  if (typeof value !== "string") return null;
  return DELIVERABLE_TYPES.find((option) => option.value === value)?.value ?? null;
}

/**
 * The filter row: "All", then only the types this brand actually has, so a
 * filter can never lead to an empty page.
 */
export function deliverableFilters({
  slug,
  types,
  active,
}: DeliverableFiltersInput): DeliverableFilters {
  const base = brandHref(slug);
  return [
    { label: FILTER_ALL_LABEL, href: base, isActive: active === null },
    ...DELIVERABLE_TYPES.filter((option) => types.includes(option.value)).map((option) => ({
      label: option.title,
      href: `${base}?type=${option.value}`,
      isActive: active === option.value,
    })),
  ];
}

/** A deliverable as a grid item: "Title · Posters · 12 Nov 2026". */
export function toDeliverableItem(deliverable: DeliverableCard): EditorialItem {
  return {
    key: deliverable._id,
    image: deliverable.image,
    placeholderLabel: "Deliverable",
    caption: [
      deliverable.title,
      deliverableTypeLabel(deliverable.type),
      formatShortDate(deliverable.date),
    ],
  };
}

/** Deliverables grouped by month, newest first, with "N deliverables" counts. */
export function deliverableMonths(deliverables: readonly DeliverableCard[]): DeliverableMonth[] {
  return groupByMonth(deliverables, (d) => d.date).map(({ key, label, items }) => ({
    key,
    label,
    countLabel: deliverableCount(items.length),
    items: items.map(toDeliverableItem),
  }));
}

/** Figma's two placeholder months, shown while a brand has no deliverables. */
export function placeholderMonths(): DeliverableMonth[] {
  return DELIVERABLE_PLACEHOLDER_GROUPS.map((count, group) => ({
    key: `placeholder-${group}`,
    label: PLACEHOLDER_TEXT.monthYear,
    countLabel: DELIVERABLE_COUNT_PLACEHOLDER,
    items: Array.from({ length: count }, (_, i) => ({
      key: `placeholder-${group}-${i}`,
      placeholderLabel: "Deliverable",
      caption: [PLACEHOLDER_TEXT.deliverableTitle, PLACEHOLDER_TEXT.type, PLACEHOLDER_TEXT.date],
    })),
  }));
}

/** A brand's structured data: a collection of work about that brand, and its breadcrumbs. */
export function brandJsonLd(brand: Brand, base: string): Thing[] {
  const path = brandHref(brand.slug);
  return [
    collectionPageJsonLd({
      base,
      path,
      name: brand.name,
      description: brand.seo?.description ?? brand.intro,
      image: jsonLdImage(brand.seo?.image ?? brand.cover),
      aboutOrganization: brand.name,
      dateModified: brand._updatedAt,
    }),
    breadcrumbJsonLd(base, [
      { name: PAGE_TITLES.work, path: ROUTES.work },
      { name: WORK_TAB_LABELS.brandWork, path: ROUTES.brandWork },
      { name: brand.name, path },
    ]),
  ];
}
