import { cachedSanity } from "@/lib/sanity/live";
import { SITE_SETTINGS_QUERY } from "@/lib/sanity/queries";
import type { SITE_SETTINGS_QUERY_RESULT } from "@/types/sanity.generated";

/**
 * The siteSettings singleton, cached and tagged like every Sanity read.
 * Several components on one page may call this: the cache entry is shared,
 * so it's one request, not one per caller.
 */
export async function getSiteSettings(): Promise<SITE_SETTINGS_QUERY_RESULT> {
  const { data } = await cachedSanity({
    query: SITE_SETTINGS_QUERY,
    perspective: "published",
    stega: false,
  });
  return data;
}
