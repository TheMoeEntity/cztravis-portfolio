import { defineQuery } from "next-sanity";

import { cachedSanity } from "@/lib/sanity/live";
import { DELIVERABLES_PAGE_SIZE } from "@/constants/content";
import type { DeliverablesPage, DeliverablesPageInput } from "@/features/brands/types";
import type {
  ALL_BRANDS_QUERY_RESULT,
  BRAND_QUERY_RESULT,
  FEATURED_BRANDS_QUERY_RESULT,
} from "@/types/sanity.generated";
import { FIGURE_PROJECTION, SEO_PROJECTION } from "@/lib/sanity/fragments";

/**
 * Home → Brand work. Travis's three featured brands, else the first three by
 * position. Each brand carries the deliverable types it has (for the
 * "Social · Posters" line) and its three latest deliverable images.
 */
const FEATURED_BRANDS_QUERY = defineQuery(`{
  "picked": *[_type == "siteSettings" && _id == "siteSettings"][0].featuredBrands[]->{
    _id, name, "slug": slug.current, cadence,
    "types": array::unique(*[_type == "deliverable" && references(^._id)].type),
    "previews": *[_type == "deliverable" && references(^._id)] | order(date desc)[0...3].image${FIGURE_PROJECTION}
  },
  "first": *[_type == "brand" && defined(slug.current)] | order(sortOrder asc)[0...3]{
    _id, name, "slug": slug.current, cadence,
    "types": array::unique(*[_type == "deliverable" && references(^._id)].type),
    "previews": *[_type == "deliverable" && references(^._id)] | order(date desc)[0...3].image${FIGURE_PROJECTION}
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

/** Every brand by position: the Work index brand rows and their count. */
const ALL_BRANDS_QUERY = defineQuery(`
  *[_type == "brand" && defined(slug.current)] | order(sortOrder asc){
    _id, name, "slug": slug.current, cadence,
    "types": array::unique(*[_type == "deliverable" && references(^._id)].type),
    "previews": *[_type == "deliverable" && references(^._id)] | order(date desc)[0...3].image${FIGURE_PROJECTION}
  }
`);

export async function getAllBrands(): Promise<ALL_BRANDS_QUERY_RESULT> {
  const { data } = await cachedSanity({
    query: ALL_BRANDS_QUERY,
    perspective: "published",
    stega: false,
  });
  return data;
}

/** One brand's page. Null for an unknown slug (the page 404s). */
const BRAND_QUERY = defineQuery(`
  *[_type == "brand" && slug.current == $slug][0]{
    _id, name, "slug": slug.current, intro, studio, role, cadence, startYear, endYear,
    overview, "cover": cover${FIGURE_PROJECTION}, creditsNote, _updatedAt, ${SEO_PROJECTION},
    "types": array::unique(*[_type == "deliverable" && references(^._id)].type)
  }
`);

export async function getBrand(slug: string): Promise<BRAND_QUERY_RESULT> {
  const { data } = await cachedSanity({
    query: BRAND_QUERY,
    params: { slug },
    perspective: "published",
    stega: false,
  });
  return data;
}

/**
 * One page of a brand's deliverables, newest first, optionally of one type.
 *
 * Paged by a cursor (the last item's date and id), not by offset: when a new
 * deliverable is published between two clicks of "Show earlier work", an
 * offset would shift and show one item twice; a cursor never does. The id
 * breaks ties between items on the same date. One extra item is fetched to
 * learn whether an earlier page exists.
 */
const DELIVERABLES_PAGE_QUERY = defineQuery(`
  *[_type == "deliverable" && brand._ref == $brandId
    && ($type == null || type == $type)
    && ($beforeDate == null || date < $beforeDate || (date == $beforeDate && _id < $beforeId))
  ] | order(date desc, _id desc)[0...$end]{ _id, title, type, date, "image": image${FIGURE_PROJECTION} }
`);

export async function getDeliverablesPage({
  brandId,
  type,
  cursor,
}: DeliverablesPageInput): Promise<DeliverablesPage> {
  const { data } = await cachedSanity({
    query: DELIVERABLES_PAGE_QUERY,
    params: {
      brandId,
      type,
      beforeDate: cursor?.date ?? null,
      beforeId: cursor?.id ?? null,
      end: DELIVERABLES_PAGE_SIZE + 1,
    },
    perspective: "published",
    stega: false,
  });
  const items = data.slice(0, DELIVERABLES_PAGE_SIZE);
  const last = items.at(-1);
  return {
    items,
    nextCursor:
      data.length > DELIVERABLES_PAGE_SIZE && last ? { date: last.date, id: last._id } : null,
  };
}
