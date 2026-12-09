import type { DeliverableType } from "@/types/content";
import type {
  BRAND_QUERY_RESULT,
  DELIVERABLES_PAGE_QUERY_RESULT,
  FEATURED_BRANDS_QUERY_RESULT,
} from "@/types/sanity.generated";
import type { BrandRowProps, EditorialItem, MetaItem, SwitchItem } from "@/types/ui";

/** A brand as the brand rows need it. */
export type BrandSummary = NonNullable<FEATURED_BRANDS_QUERY_RESULT["first"]>[number];

export interface BrandWorkSectionProps {
  brands: readonly BrandRowProps[];
}

/** A brand as its page receives it (never null: the page 404s first). */
export type Brand = NonNullable<BRAND_QUERY_RESULT>;

export type DeliverableCard = DELIVERABLES_PAGE_QUERY_RESULT[number];

/** Where the next page starts: just before this item. */
export interface DeliverablesCursor {
  date: string;
  id: string;
}

export interface DeliverablesPageInput {
  brandId: string;
  type: DeliverableType | null;
  cursor: DeliverablesCursor | null;
}

export interface DeliverablesPage {
  items: DeliverableCard[];
  /** Null when there's nothing earlier. */
  nextCursor: DeliverablesCursor | null;
}

/** A month of deliverables, ready for the grid. */
export interface DeliverableMonth {
  key: string;
  label: string;
  countLabel: string;
  items: EditorialItem[];
}

export interface DeliverablesBrowserProps {
  brandId: string;
  type: DeliverableType | null;
  initialPage: DeliverablesPage;
}

export interface DeliverablesSectionProps {
  brand: Brand;
  type: DeliverableType | null;
  initialPage: DeliverablesPage;
}

export interface FilteredDeliverablesProps {
  brand: Brand;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export interface MonthGridProps {
  months: readonly DeliverableMonth[];
}

export interface BrandMetaProps {
  items: readonly MetaItem[];
}

export interface DeliverableFiltersInput {
  slug: string;
  types: readonly (string | null)[];
  active: DeliverableType | null;
}

export type DeliverableFilters = SwitchItem[];

/** URL data as Next passes it to a page: promises, read inside Suspense. */
export interface BrandDetailProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}
