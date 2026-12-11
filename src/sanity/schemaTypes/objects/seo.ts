import { SearchIcon } from "@sanity/icons/Search";
import { defineField, defineType } from "sanity";

import { SEO_LIMITS } from "@/constants/seo";

/**
 * Optional overrides for how a page appears in Google and in link previews
 * (WhatsApp, X, LinkedIn, iMessage). Everything falls back to the page's own
 * content: the title, its intro or summary, and its cover. Fill these only
 * when that fallback reads badly, e.g. a long brief that cuts off mid-sentence.
 */
export const seoType = defineType({
  name: "seo",
  title: "Search and sharing",
  type: "object",
  icon: SearchIcon,
  options: { collapsible: true, collapsed: true },
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      description: `For Google and link previews. Empty: the page's title. Up to ${SEO_LIMITS.title} characters show in full.`,
      validation: (rule) =>
        rule
          .max(SEO_LIMITS.title)
          .warning(`Google cuts titles off after about ${SEO_LIMITS.title} characters.`),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 3,
      description: `One or two sentences under the title in Google. Empty: the page's intro, trimmed. Up to ${SEO_LIMITS.description} characters show in full.`,
      validation: (rule) =>
        rule
          .max(SEO_LIMITS.description)
          .warning(
            `Google cuts descriptions off after about ${SEO_LIMITS.description} characters.`,
          ),
    }),
    defineField({
      name: "image",
      title: "Share image",
      type: "figure",
      description:
        "The picture in link previews. Empty: the cover. It's cropped to 1200×630 around the hotspot.",
    }),
  ],
});
