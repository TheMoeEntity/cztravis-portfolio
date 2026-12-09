import { defineQuery } from "next-sanity";

import { cachedSanity } from "@/lib/sanity/live";
import type { ABOUT_QUERY_RESULT } from "@/types/sanity.generated";

/** The about page singleton. Null until Travis creates it (the page shows placeholders). */
const ABOUT_QUERY = defineQuery(`
  *[_type == "aboutPage" && _id == "aboutPage"][0]{
    statement, portrait, body, tools, faqs[]{ _key, question, answer }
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
