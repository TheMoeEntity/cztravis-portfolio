import { DeliverablesSection } from "@/features/brands/components/DeliverablesSection";
import { getDeliverablesPage } from "@/features/brands/services/brandService";
import type { FilteredDeliverablesProps } from "@/features/brands/types";
import { parseDeliverableType } from "@/features/brands/utils/brandUtils";

/**
 * Reads the ?type= filter (request-time data) and loads that filter's first
 * page. Kept apart so only this part waits on the URL; the rest of the brand
 * page stays prerendered.
 */
export async function FilteredDeliverables({ brand, searchParams }: FilteredDeliverablesProps) {
  const type = parseDeliverableType((await searchParams).type);
  const initialPage = await getDeliverablesPage({ brandId: brand._id, type, cursor: null });
  return <DeliverablesSection brand={brand} type={type} initialPage={initialPage} />;
}
