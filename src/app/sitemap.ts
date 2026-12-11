import type { MetadataRoute } from "next";

import { clientEnv } from "@/lib/env";
import { getSiteIndex } from "@/lib/sanity/siteIndex";
import { sitemapEntries } from "@/lib/utils/siteIndexUtils";

/**
 * /sitemap.xml. Prerendered from the cached site index, and refreshed by the
 * same publish webhook as the pages (its read carries the content tag), so
 * a new project shows up here as soon as it's live.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return sitemapEntries(await getSiteIndex(), clientEnv.NEXT_PUBLIC_SITE_URL);
}
