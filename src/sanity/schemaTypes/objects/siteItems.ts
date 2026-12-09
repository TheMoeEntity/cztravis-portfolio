import { defineField, defineType } from "sanity";

import { SOCIAL_PLATFORMS } from "@/constants/content";

/** A link in the footer and on the contact page. */
export const socialLinkType = defineType({
  name: "socialLink",
  title: "Social link",
  type: "object",
  fields: [
    defineField({
      name: "platform",
      title: "Platform",
      type: "string",
      options: { list: [...SOCIAL_PLATFORMS] },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "url",
      title: "Profile link",
      type: "url",
      validation: (r) => r.required().uri({ scheme: ["https"] }),
    }),
  ],
  preview: { select: { title: "platform", subtitle: "url" } },
});

/** About → Questions. */
export const faqItemType = defineType({
  name: "faqItem",
  title: "Question",
  type: "object",
  fields: [
    defineField({
      name: "question",
      title: "Question",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "answer",
      title: "Answer",
      type: "text",
      rows: 3,
      validation: (r) => r.required(),
    }),
  ],
  preview: { select: { title: "question", subtitle: "answer" } },
});
