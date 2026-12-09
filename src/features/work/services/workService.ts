import { defineQuery } from "next-sanity";

import { cachedSanity } from "@/lib/sanity/live";
import type { SELECTED_WORK_QUERY_RESULT } from "@/types/sanity.generated";

/**
 * Home → Selected work. `picked` is Travis's curated list (siteSettings);
 * `latest` is the fallback when he hasn't picked any, so the section fills
 * itself as soon as projects exist. Both come back in one request.
 */
const SELECTED_WORK_QUERY = defineQuery(`{
  "picked": *[_type == "siteSettings" && _id == "siteSettings"][0].selectedWork[]->{
    _id, title, "slug": slug.current, discipline, year, cover
  },
  "latest": *[_type == "project" && defined(slug.current)] | order(year desc, _createdAt desc)[0...5]{
    _id, title, "slug": slug.current, discipline, year, cover
  }
}`);

export async function getSelectedWork(): Promise<SELECTED_WORK_QUERY_RESULT> {
  const { data } = await cachedSanity({
    query: SELECTED_WORK_QUERY,
    perspective: "published",
    stega: false,
  });
  return data;
}
