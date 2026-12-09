import { defineQuery } from "next-sanity";

import { cachedSanity } from "@/lib/sanity/live";
import type { LATEST_EPISODE_QUERY_RESULT } from "@/types/sanity.generated";

/** Home → Notes teaser: the newest layer0 episode. */
const LATEST_EPISODE_QUERY = defineQuery(`
  *[_type == "note" && kind == "episode" && defined(slug.current)] | order(date desc)[0]{
    _id, title, "slug": slug.current, summary, cover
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
