import { defineQuery } from "next-sanity";

import { cachedSanity } from "@/lib/sanity/live";
import type { SITE_INDEX_QUERY_RESULT } from "@/types/sanity.generated";

/**
 * Every public page's address, title, description, last change and lead
 * image, in one query. The sitemap, llms.txt and JSON-LD read this rather
 * than each listing pages its own way, so they can't disagree about what
 * exists. Descriptions and images prefer the Studio's SEO overrides; images
 * are coalesced by URL, so an empty override field can't hide the cover.
 *
 * A brand page also changes when a deliverable is added to it, so it
 * carries its newest deliverable's date as well as its own.
 */
const SITE_INDEX_QUERY = defineQuery(`{
  "settings": *[_type == "siteSettings" && _id == "siteSettings"][0]{
    title, description, ownerName, jobTitle, email, _updatedAt,
    socials[]{ platform, url }
  },
  "about": *[_type == "aboutPage" && _id == "aboutPage"][0]{
    "description": coalesce(seo.description, statement), _updatedAt,
    "image": coalesce(seo.image.asset->url, portrait.asset->url)
  },
  "film": coalesce(
    *[_type == "siteSettings" && _id == "siteSettings"][0].featuredFilm->,
    *[_type == "film"] | order(_createdAt desc)[0]
  ){
    title, "description": coalesce(seo.description, logline), _updatedAt,
    "image": coalesce(seo.image.asset->url, still.asset->url, poster.asset->url)
  },
  "projects": *[_type == "project" && defined(slug.current)] | order(year desc, _createdAt desc){
    "slug": slug.current, title, "description": coalesce(seo.description, brief), _updatedAt,
    "image": coalesce(seo.image.asset->url, cover.asset->url)
  },
  "brands": *[_type == "brand" && defined(slug.current)] | order(sortOrder asc){
    "slug": slug.current, "title": name, "description": coalesce(seo.description, intro), _updatedAt,
    "latestDeliverableAt": *[_type == "deliverable" && references(^._id)] | order(_updatedAt desc)[0]._updatedAt,
    "image": coalesce(seo.image.asset->url, cover.asset->url)
  },
  "notes": *[_type == "note" && defined(slug.current)] | order(date desc){
    "slug": slug.current, title, "description": coalesce(seo.description, summary), kind, date, _updatedAt,
    "image": coalesce(seo.image.asset->url, cover.asset->url)
  }
}`);

export async function getSiteIndex(): Promise<SITE_INDEX_QUERY_RESULT> {
  const { data } = await cachedSanity({
    query: SITE_INDEX_QUERY,
    perspective: "published",
    stega: false,
  });
  return data;
}
