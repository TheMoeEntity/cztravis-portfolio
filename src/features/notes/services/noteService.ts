import { defineQuery } from "next-sanity";

import { cachedSanity } from "@/lib/sanity/live";
import type {
  LATEST_EPISODE_QUERY_RESULT,
  NOTE_QUERY_RESULT,
  NOTES_QUERY_RESULT,
} from "@/types/sanity.generated";
import { FIGURE_PROJECTION, RICH_TEXT_PROJECTION, SEO_PROJECTION } from "@/lib/sanity/fragments";

/** Home → Notes teaser: the newest layer0 episode. */
const LATEST_EPISODE_QUERY = defineQuery(`
  *[_type == "note" && kind == "episode" && defined(slug.current)] | order(date desc)[0]{
    _id, title, "slug": slug.current, summary, "cover": cover${FIGURE_PROJECTION}
  }
`);

export async function getLatestEpisode(): Promise<LATEST_EPISODE_QUERY_RESULT> {
  const { data } = await cachedSanity({
    query: LATEST_EPISODE_QUERY,
    perspective: "published",
    stega: false,
  });
  return data;
}

/** Every note, newest first: the Notes index (latest episode plus archive). */
const NOTES_QUERY = defineQuery(`
  *[_type == "note" && defined(slug.current)] | order(date desc){
    _id, title, "slug": slug.current, kind, date, summary, "cover": cover${FIGURE_PROJECTION}
  }
`);

export async function getNotes(): Promise<NOTES_QUERY_RESULT> {
  const { data } = await cachedSanity({
    query: NOTES_QUERY,
    perspective: "published",
    stega: false,
  });
  return data;
}

/** One note's page. Null for an unknown slug (the page 404s). */
const NOTE_QUERY = defineQuery(`
  *[_type == "note" && slug.current == $slug][0]{
    _id, title, "slug": slug.current, kind, date, summary, "cover": cover${FIGURE_PROJECTION}, author, "body": body${RICH_TEXT_PROJECTION},
    video, guestName, guestDiscipline, recordedOn, runtime, episodeSummary,
    chapters[]{ _key, start, title }, guestWork[]{ _key, "image": image${FIGURE_PROJECTION}, title, year }, pullQuote, _updatedAt, ${SEO_PROJECTION}
  }
`);

export async function getNote(slug: string): Promise<NOTE_QUERY_RESULT> {
  const { data } = await cachedSanity({
    query: NOTE_QUERY,
    params: { slug },
    perspective: "published",
    stega: false,
  });
  return data;
}
