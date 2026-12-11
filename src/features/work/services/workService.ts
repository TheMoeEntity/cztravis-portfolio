import { defineQuery } from "next-sanity";

import { cachedSanity } from "@/lib/sanity/live";
import type {
  PROJECT_QUERY_RESULT,
  SELECTED_WORK_QUERY_RESULT,
  SIDE_PROJECTS_QUERY_RESULT,
} from "@/types/sanity.generated";
import { FIGURE_PROJECTION, SEO_PROJECTION } from "@/lib/sanity/fragments";

/**
 * Home → Selected work. `picked` is Travis's curated list (siteSettings);
 * `latest` is the fallback when he hasn't picked any, so the section fills
 * itself as soon as projects exist. Both come back in one request.
 */
const SELECTED_WORK_QUERY = defineQuery(`{
  "picked": *[_type == "siteSettings" && _id == "siteSettings"][0].selectedWork[]->{
    _id, title, "slug": slug.current, discipline, year, "cover": cover${FIGURE_PROJECTION}
  },
  "latest": *[_type == "project" && defined(slug.current)] | order(year desc, _createdAt desc)[0...5]{
    _id, title, "slug": slug.current, discipline, year, "cover": cover${FIGURE_PROJECTION}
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

/** Every side project, newest first: the Work index grids and their counts. */
const SIDE_PROJECTS_QUERY = defineQuery(`
  *[_type == "project" && defined(slug.current)] | order(year desc, _createdAt desc){
    _id, title, "slug": slug.current, discipline, year, "cover": cover${FIGURE_PROJECTION}
  }
`);

export async function getSideProjects(): Promise<SIDE_PROJECTS_QUERY_RESULT> {
  const { data } = await cachedSanity({
    query: SIDE_PROJECTS_QUERY,
    perspective: "published",
    stega: false,
  });
  return data;
}

/** One side project's page. Null for an unknown slug (the page 404s). */
const PROJECT_QUERY = defineQuery(`
  *[_type == "project" && slug.current == $slug][0]{
    _id, title, "slug": slug.current, discipline, year, brief, "cover": cover${FIGURE_PROJECTION}, meaning,
    "supportingImages": supportingImages[]${FIGURE_PROJECTION}, "detailCrops": detailCrops[]${FIGURE_PROJECTION}, process[]{ _key, "image": image${FIGURE_PROJECTION}, label }, processNote,
    credits{ role, tools, client }, video, _createdAt, _updatedAt, ${SEO_PROJECTION},
    breakdown[]{ _key, label, "poster": poster${FIGURE_PROJECTION}, "url": clip.asset->url, "mimeType": clip.asset->mimeType }
  }
`);

export async function getProject(slug: string): Promise<PROJECT_QUERY_RESULT> {
  const { data } = await cachedSanity({
    query: PROJECT_QUERY,
    params: { slug },
    perspective: "published",
    stega: false,
  });
  return data;
}
