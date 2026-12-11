import { ImagesIcon } from "@sanity/icons/Images";
import { defineArrayMember, defineField, defineType, type SanityDocument } from "sanity";

import { BRIEF_MAX_WORDS, DISCIPLINES } from "@/constants/content";
import { countWords } from "@/lib/utils/textUtils";
import { optionField, seoField, slugField, yearField } from "@/sanity/schemaTypes/fields";

/** True when the project uses the motion template (video, breakdown, process note). */
const isMotion = (document: SanityDocument | undefined) => document?.discipline === "motion";

/**
 * A side project: posters, motion and identity work.
 *
 * One document type serves both page templates. The discipline decides which
 * one: motion pieces get the video template, posters and identity get the
 * graphic one. That avoids a separate "template" field that could disagree
 * with the discipline, and fields for the other template stay hidden.
 */
export const projectType = defineType({
  name: "project",
  title: "Side project",
  type: "document",
  icon: ImagesIcon,
  groups: [
    { name: "content", title: "Content", default: true },
    { name: "media", title: "Media" },
    { name: "credits", title: "Credits" },
    { name: "seo", title: "Search and sharing" },
  ],
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      group: "content",
      validation: (r) => r.required(),
    }),
    { ...slugField(), group: "content" },
    { ...optionField("discipline", "Discipline", DISCIPLINES), group: "content" },
    { ...yearField(), group: "content", validation: (r) => r.required().integer().min(2000) },
    defineField({
      name: "brief",
      title: "Brief",
      type: "string",
      group: "content",
      description: `One line describing the project, ${BRIEF_MAX_WORDS} words at most.`,
      validation: (rule) =>
        rule
          .required()
          .custom((value) =>
            !value || countWords(value) <= BRIEF_MAX_WORDS
              ? true
              : `Keep it to ${BRIEF_MAX_WORDS} words (currently ${countWords(value)}).`,
          ),
    }),
    defineField({
      name: "cover",
      title: "Cover",
      type: "figure",
      group: "media",
      description: "The hero image on the project page, and its thumbnail everywhere else.",
      validation: (r) => r.required(),
    }),

    // ----- Graphic template (posters, identity) -----
    defineField({
      name: "meaning",
      title: "Meaning",
      type: "text",
      rows: 3,
      group: "content",
      description: "One or two sentences on what this piece is about emotionally.",
      hidden: ({ document }) => isMotion(document),
    }),
    defineField({
      name: "supportingImages",
      title: "Supporting images",
      type: "array",
      group: "media",
      description: "Two images, e.g. an in-context mockup.",
      of: [defineArrayMember({ type: "figure" })],
      validation: (r) => r.max(2),
      hidden: ({ document }) => isMotion(document),
    }),
    defineField({
      name: "detailCrops",
      title: "Detail crops",
      type: "array",
      group: "media",
      description: "Three close-ups of details.",
      of: [defineArrayMember({ type: "figure" })],
      validation: (r) => r.max(3),
      hidden: ({ document }) => isMotion(document),
    }),
    defineField({
      name: "process",
      title: "Process",
      type: "array",
      group: "media",
      description: "Three steps from first sketch to final.",
      of: [defineArrayMember({ type: "processStep" })],
      validation: (r) => r.max(3),
      hidden: ({ document }) => isMotion(document),
    }),

    // ----- Motion template -----
    defineField({
      name: "video",
      title: "Video",
      type: "videoEmbed",
      group: "media",
      hidden: ({ document }) => !isMotion(document),
    }),
    defineField({
      name: "breakdown",
      title: "Breakdown",
      type: "array",
      group: "media",
      description: "Three short loops showing techniques or layers.",
      of: [defineArrayMember({ type: "loopClip" })],
      validation: (r) => r.max(3),
      hidden: ({ document }) => !isMotion(document),
    }),
    defineField({
      name: "processNote",
      title: "Process note",
      type: "text",
      rows: 5,
      group: "content",
      description: "Three to five sentences: the concept, and one decision that mattered.",
      hidden: ({ document }) => !isMotion(document),
    }),

    defineField({ name: "credits", title: "Credits", type: "credits", group: "credits" }),
    seoField("seo"),
  ],
  orderings: [
    { title: "Newest first", name: "yearDesc", by: [{ field: "year", direction: "desc" }] },
  ],
  preview: {
    select: { title: "title", discipline: "discipline", year: "year", media: "cover" },
    prepare: ({ title, discipline, year, media }) => ({
      title,
      subtitle: [DISCIPLINES.find((d) => d.value === discipline)?.title, year]
        .filter(Boolean)
        .join(" · "),
      media,
    }),
  },
});
