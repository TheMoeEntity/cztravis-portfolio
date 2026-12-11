import { VideoIcon } from "@sanity/icons/Video";
import { defineArrayMember, defineField, defineType } from "sanity";

import { FILM_STATUSES } from "@/constants/content";
import { optionField, seoField, slugField, yearField } from "@/sanity/schemaTypes/fields";

/** A film, from development to release. */
export const filmType = defineType({
  name: "film",
  title: "Film",
  type: "document",
  icon: VideoIcon,
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (r) => r.required() }),
    slugField(),
    optionField("status", "Status", FILM_STATUSES),
    defineField({ name: "format", title: "Format", type: "string", initialValue: "Short film" }),
    defineField({ name: "director", title: "Director", type: "string" }),
    yearField(),
    defineField({
      name: "logline",
      title: "Logline",
      type: "text",
      rows: 2,
      description: "One or two sentences about the film.",
    }),
    defineField({
      name: "statement",
      title: "Director's statement",
      type: "text",
      rows: 3,
      description: "Two or three sentences on why you are making this film and how it should feel.",
    }),
    defineField({
      name: "still",
      title: "Still or title card",
      type: "figure",
      description: "Wide, 16:9.",
    }),
    defineField({ name: "poster", title: "Poster", type: "figure", description: "Portrait, 2:3." }),
    defineField({
      name: "storyboard",
      title: "Storyboard",
      type: "array",
      of: [defineArrayMember({ type: "storyboardFrame" })],
    }),
    defineField({
      name: "video",
      title: "Film or trailer",
      type: "videoEmbed",
      description: "Optional until there is something to watch.",
    }),
    seoField(),
  ],
  preview: {
    select: { title: "title", status: "status", media: "poster" },
    prepare: ({ title, status, media }) => ({
      title,
      subtitle: FILM_STATUSES.find((s) => s.value === status)?.title,
      media,
    }),
  },
});
