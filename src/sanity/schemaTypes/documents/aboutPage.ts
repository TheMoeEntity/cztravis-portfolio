import { UserIcon } from "@sanity/icons/User";
import { defineArrayMember, defineField, defineType } from "sanity";

import { SINGLETON_IDS } from "@/constants/sanity";
import { seoField } from "@/sanity/schemaTypes/fields";

/** The About page. A singleton: there is exactly one. */
export const aboutPageType = defineType({
  name: SINGLETON_IDS.aboutPage,
  title: "About page",
  type: "document",
  icon: UserIcon,
  fields: [
    defineField({
      name: "statement",
      title: "Statement",
      type: "text",
      rows: 2,
      description: "The large opening line.",
      validation: (r) => r.required(),
    }),
    defineField({ name: "portrait", title: "Portrait", type: "figure" }),
    defineField({ name: "body", title: "Body", type: "richText" }),
    defineField({
      name: "tools",
      title: "Tools",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      options: { layout: "tags" },
    }),
    defineField({
      name: "faqs",
      title: "Questions",
      type: "array",
      of: [defineArrayMember({ type: "faqItem" })],
    }),
    seoField(),
  ],
  preview: { prepare: () => ({ title: "About page" }) },
});
