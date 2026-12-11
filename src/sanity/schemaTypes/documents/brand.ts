import { CaseIcon } from "@sanity/icons/Case";
import { defineField, defineType } from "sanity";

import { seoField, slugField, yearField } from "@/sanity/schemaTypes/fields";

/**
 * A brand Travis delivers for every week through the studio.
 *
 * What the site can work out from the deliverables isn't stored here: the
 * latest date, the deliverable types ("[Social] · [Posters] · [Motion]") and,
 * by default, the cover (the most recent deliverable). Stored copies would go
 * stale the moment a new deliverable is added.
 */
export const brandType = defineType({
  name: "brand",
  title: "Brand",
  type: "document",
  icon: CaseIcon,
  fields: [
    defineField({
      name: "name",
      title: "Brand name",
      type: "string",
      validation: (r) => r.required(),
    }),
    slugField("name"),
    defineField({
      name: "sortOrder",
      title: "Position",
      type: "number",
      description: "Order in the brand list (1 is first). Shown as 01, 02, 03 on the site.",
      validation: (r) => r.required().integer().min(1),
    }),
    defineField({
      name: "intro",
      title: "One-liner",
      type: "string",
      description: "One line on the brand and what you make for them each week.",
    }),
    defineField({ name: "studio", title: "Studio", type: "string", initialValue: "Omen studioz" }),
    defineField({ name: "role", title: "Your role", type: "string" }),
    defineField({
      name: "cadence",
      title: "Cadence",
      type: "string",
      initialValue: "Weekly deliverables",
    }),
    yearField("startYear", "Start year"),
    yearField("endYear", "End year"),
    defineField({
      name: "overview",
      title: "Overview",
      type: "text",
      rows: 3,
      description:
        "Two or three sentences: who the brand is, what the studio delivers, and your part in it.",
    }),
    defineField({
      name: "cover",
      title: "Cover override",
      type: "figure",
      description: "Optional. Without it, the cover is the most recent deliverable.",
    }),
    defineField({
      name: "creditsNote",
      title: "Credits note",
      type: "text",
      rows: 2,
      description: "Who produced the work and with whose permission it is shown.",
    }),
    seoField(),
  ],
  orderings: [
    { title: "Position", name: "sortOrderAsc", by: [{ field: "sortOrder", direction: "asc" }] },
  ],
  preview: {
    select: { title: "name", order: "sortOrder", studio: "studio", media: "cover" },
    prepare: ({ title, order, studio, media }) => ({
      title,
      subtitle: [order ? String(order).padStart(2, "0") : null, studio].filter(Boolean).join(" · "),
      media,
    }),
  },
});
