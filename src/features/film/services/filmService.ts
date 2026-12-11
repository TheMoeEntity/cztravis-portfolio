import { defineQuery } from "next-sanity";

import { cachedSanity } from "@/lib/sanity/live";
import type { FEATURED_FILM_QUERY_RESULT, FILM_PAGE_QUERY_RESULT } from "@/types/sanity.generated";
import { FIGURE_PROJECTION, SEO_PROJECTION } from "@/lib/sanity/fragments";

/** Home film band: the featured film, else the most recently created one. */
const FEATURED_FILM_QUERY = defineQuery(`coalesce(
  *[_type == "siteSettings" && _id == "siteSettings"][0].featuredFilm->,
  *[_type == "film"] | order(_createdAt desc)[0]
){
  _id, title, "slug": slug.current, status, format, logline, "still": still${FIGURE_PROJECTION}, "poster": poster${FIGURE_PROJECTION},
  storyboard[]{ _key, "image": image${FIGURE_PROJECTION}, shot }
}`);

export async function getFeaturedFilm(): Promise<FEATURED_FILM_QUERY_RESULT> {
  const { data } = await cachedSanity({
    query: FEATURED_FILM_QUERY,
    perspective: "published",
    stega: false,
  });
  return data;
}

/**
 * The film page: the same film as the Home band, with everything the page
 * shows, plus the newest note linked to it (for "Follow this film in Notes").
 */
const FILM_PAGE_QUERY = defineQuery(`coalesce(
  *[_type == "siteSettings" && _id == "siteSettings"][0].featuredFilm->,
  *[_type == "film"] | order(_createdAt desc)[0]
){
  _id, title, status, format, director, year, logline, statement, "still": still${FIGURE_PROJECTION}, "poster": poster${FIGURE_PROJECTION}, video, _createdAt, _updatedAt, ${SEO_PROJECTION},
  storyboard[]{ _key, "image": image${FIGURE_PROJECTION}, shot },
  "latestNote": *[_type == "note" && film._ref == ^._id && defined(slug.current)]
    | order(date desc)[0]{ "slug": slug.current }
}`);

export async function getFilmPage(): Promise<FILM_PAGE_QUERY_RESULT> {
  const { data } = await cachedSanity({
    query: FILM_PAGE_QUERY,
    perspective: "published",
    stega: false,
  });
  return data;
}
