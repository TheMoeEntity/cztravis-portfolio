import { defineQuery } from "next-sanity";

import { cachedSanity } from "@/lib/sanity/live";
import type { ABOUT_QUERY_RESULT } from "@/types/sanity.generated";
import { FIGURE_PROJECTION, RICH_TEXT_PROJECTION, SEO_PROJECTION } from "@/lib/sanity/fragments";

/** The about page singleton. Null until Travis creates it (the page shows placeholders). */
const ABOUT_QUERY = defineQuery(`
  *[_type == "aboutPage" && _id == "aboutPage"][0]{
    statement, "portrait": portrait${FIGURE_PROJECTION}, "body": body${RICH_TEXT_PROJECTION}, tools, faqs[]{ _key, question, answer }, _updatedAt, ${SEO_PROJECTION}
  }
`);

export async function getAboutPage(): Promise<ABOUT_QUERY_RESULT> {
  const { data } = await cachedSanity({
    query: ABOUT_QUERY,
    perspective: "published",
    stega: false,
  });
  return data;
}
