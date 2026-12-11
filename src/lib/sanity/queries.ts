import { defineQuery } from "next-sanity";
import { FIGURE_PROJECTION } from "@/lib/sanity/fragments";

/*
 * GROQ queries shared across features. Wrapping each in `defineQuery` lets
 * Sanity TypeGen find it and generate the type of its result
 * (SITE_SETTINGS_QUERY_RESULT in types/sanity.generated.ts).
 *
 * The singleton id is written out, not interpolated: TypeGen reads queries
 * statically and can't follow an object lookup like SINGLETON_IDS.siteSettings.
 * The `_type` filter is what types the result.
 */

/** Global settings: titles, hero, page intros, contact details. */
export const SITE_SETTINGS_QUERY = defineQuery(`
  *[_type == "siteSettings" && _id == "siteSettings"][0]{
    title,
    description,
    hero{ headline, subline, "image": image${FIGURE_PROJECTION} },
    workIntro,
    brandWorkIntro,
    sideProjectsIntro,
    notesIntro,
    seriesName,
    email,
    availability,
    replyTime,
    services,
    socials[]{ platform, url },
    ownerName,
    jobTitle,
    keywords
  }
`);
