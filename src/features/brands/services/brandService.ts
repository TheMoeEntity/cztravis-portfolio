import { defineQuery } from "next-sanity";

import { cachedSanity } from "@/lib/sanity/live";
import type { FEATURED_BRANDS_QUERY_RESULT } from "@/types/sanity.generated";

/**
 * Home → Brand work. Travis's three featured brands, else the first three by
 * position. Each brand carries the deliverable types it has (for the
 * "Social · Posters" line) and its three latest deliverable images.
 */
const FEATURED_BRANDS_QUERY = defineQuery(`{
  "picked": *[_type == "siteSettings" && _id == "siteSettings"][0].featuredBrands[]->{
    _id, name, "slug": slug.current, cadence,
    "types": array::unique(*[_type == "deliverable" && references(^._id)].type),
    "previews": *[_type == "deliverable" && references(^._id)] | order(date desc)[0...3].image
  },
  "first": *[_type == "brand" && defined(slug.current)] | order(sortOrder asc)[0...3]{
    _id, name, "slug": slug.current, cadence,
    "types": array::unique(*[_type == "deliverable" && references(^._id)].type),
    "previews": *[_type == "deliverable" && references(^._id)] | order(date desc)[0...3].image
  }
}`);

export async function getFeaturedBrands(): Promise<FEATURED_BRANDS_QUERY_RESULT> {
  const { data } = await cachedSanity({
    query: FEATURED_BRANDS_QUERY,
    perspective: "published",
    stega: false,
  });
  return data;
}
