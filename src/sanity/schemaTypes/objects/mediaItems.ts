import { defineField, defineType } from "sanity";

import { isTimestamp } from "@/lib/utils/timeUtils";

/*
 * Small repeatable items used inside project, film and note documents. Each
 * one is an image (or clip) plus the line of text the design puts under it.
 */

/** Graphic project → Process: "01 · Start", "02 · Layers", "03 · Final". */
export const processStepType = defineType({
  name: "processStep",
  title: "Process step",
  type: "object",
  fields: [
    defineField({ name: "image", title: "Image", type: "figure", validation: (r) => r.required() }),
    defineField({ name: "label", title: "Label", type: "string", validation: (r) => r.required() }),
  ],
  preview: { select: { title: "label", media: "image" } },
});

/** Motion project → Breakdown: a short muted loop plus the technique it shows. */
export const loopClipType = defineType({
  name: "loopClip",
  title: "Breakdown clip",
  type: "object",
  fields: [
    defineField({
      name: "label",
      title: "Technique or layer",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "clip",
      title: "Clip",
      type: "file",
      description: "A short MP4 or WebM, a few seconds long. It plays muted and on loop.",
      options: { accept: "video/mp4,video/webm" },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "poster",
      title: "Still frame",
      type: "figure",
      description:
        "Shown before the clip loads, and instead of it for visitors who prefer reduced motion.",
    }),
  ],
  preview: { select: { title: "label", media: "poster" } },
});

/** Film → Storyboard: "Scene 1 · [Shot description]". */
export const storyboardFrameType = defineType({
  name: "storyboardFrame",
  title: "Storyboard frame",
  type: "object",
  fields: [
    defineField({ name: "image", title: "Frame", type: "figure", validation: (r) => r.required() }),
    defineField({ name: "shot", title: "Shot description", type: "string" }),
  ],
  preview: { select: { title: "shot", media: "image" } },
});

/** Episode → Chapters: a timestamp the player can jump to. */
export const chapterType = defineType({
  name: "chapter",
  title: "Chapter",
  type: "object",
  fields: [
    defineField({
      name: "start",
      title: "Starts at",
      type: "string",
      description: 'As shown on the video, e.g. "4:05" or "1:02:03".',
      validation: (r) =>
        r
          .required()
          .custom((v) => (!v || isTimestamp(v) ? true : 'Use m:ss or h:mm:ss, e.g. "4:05".')),
    }),
    defineField({ name: "title", title: "Title", type: "string", validation: (r) => r.required() }),
  ],
  preview: {
    select: { title: "title", start: "start" },
    prepare: ({ title, start }: { title?: string; start?: string }) => ({
      title: title ?? "Untitled chapter",
      subtitle: start,
    }),
  },
});

/** Episode → "The work we talked about": a guest's piece. */
export const guestWorkType = defineType({
  name: "guestWork",
  title: "Guest work",
  type: "object",
  fields: [
    defineField({ name: "image", title: "Image", type: "figure", validation: (r) => r.required() }),
    defineField({
      name: "title",
      title: "Piece title",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({ name: "year", title: "Year", type: "number" }),
  ],
  preview: { select: { title: "title", subtitle: "year", media: "image" } },
});
