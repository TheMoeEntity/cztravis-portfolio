import { DocumentIcon } from "@sanity/icons/Document";
import { defineField, defineType } from "sanity";

import { DELIVERABLE_TYPES } from "@/constants/content";
import { optionField } from "@/sanity/schemaTypes/fields";

/**
 * One weekly deliverable for a brand: its own document, pointing at the brand.
 *
 * Why not an array inside the brand? A weekly cadence means hundreds of items
 * per brand within a couple of years. One giant brand document is slow to
 * edit, and every new post would rewrite all of it. As separate documents,
 * each new post is a small write, and the site can page through them by date
 * ("Show earlier work"). It's the same idea as a foreign key on the child row
 * in SQL.
 */
export const deliverableType = defineType({
  name: "deliverable",
  title: "Deliverable",
  type: "document",
  icon: DocumentIcon,
  fields: [
    defineField({
      name: "brand",
      title: "Brand",
      type: "reference",
      to: [{ type: "brand" }],
      validation: (r) => r.required(),
    }),
    defineField({ name: "title", title: "Title", type: "string", validation: (r) => r.required() }),
    optionField("type", "Type", DELIVERABLE_TYPES),
    defineField({
      name: "date",
      title: "Date",
      type: "date",
      description: "When it went out. Deliverables are grouped by month on the brand page.",
      validation: (r) => r.required(),
    }),
    defineField({ name: "image", title: "Image", type: "figure", validation: (r) => r.required() }),
  ],
  orderings: [
    { title: "Newest first", name: "dateDesc", by: [{ field: "date", direction: "desc" }] },
  ],
  preview: {
    select: { title: "title", brand: "brand.name", date: "date", media: "image" },
    prepare: ({ title, brand, date, media }) => ({
      title,
      subtitle: [brand, date].filter(Boolean).join(" · "),
      media,
    }),
  },
});
