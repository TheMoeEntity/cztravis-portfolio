import { defineQuery } from "next-sanity";

import { cachedSanity } from "@/lib/sanity/live";
import type { FEATURED_FILM_QUERY_RESULT } from "@/types/sanity.generated";

/** Home film band: the featured film, else the most recently created one. */
const FEATURED_FILM_QUERY = defineQuery(`coalesce(
  *[_type == "siteSettings" && _id == "siteSettings"][0].featuredFilm->,
  *[_type == "film"] | order(_createdAt desc)[0]
){
  _id, title, "slug": slug.current, status, format, logline, still, poster,
  storyboard[]{ _key, image, shot }
}`);

export async function getFeaturedFilm(): Promise<FEATURED_FILM_QUERY_RESULT> {
  const { data } = await cachedSanity({
    query: FEATURED_FILM_QUERY,
    perspective: "published",
    stega: false,
  });
  return data;
}
