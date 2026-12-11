import { BookIcon } from "@sanity/icons/Book";
import { defineArrayMember, defineField, defineType, type SanityDocument } from "sanity";

import { NOTE_KINDS } from "@/constants/content";
import { isTimestamp } from "@/lib/utils/timeUtils";
import { optionField, seoField, slugField } from "@/sanity/schemaTypes/fields";

/** True for layer0 episodes; essays and behind-the-scenes notes use the writing template. */
const isEpisode = (document: SanityDocument | undefined) => document?.kind === "episode";

/**
 * A note: a layer0 episode, an essay, or a behind-the-scenes post. One type,
 * because they share a single archive list, ordered by date. The kind picks
 * the page template and shows only that template's fields.
 */
export const noteType = defineType({
  name: "note",
  title: "Note",
  type: "document",
  icon: BookIcon,
  groups: [
    { name: "content", title: "Content", default: true },
    { name: "episode", title: "Episode", hidden: ({ document }) => !isEpisode(document) },
    { name: "seo", title: "Search and sharing" },
  ],
  fields: [
    { ...optionField("kind", "Kind", NOTE_KINDS), group: "content" },
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      group: "content",
      validation: (r) => r.required(),
    }),
    { ...slugField(), group: "content" },
    defineField({
      name: "date",
      title: "Date",
      type: "date",
      group: "content",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "summary",
      title: "Summary",
      type: "string",
      group: "content",
      description: "One sentence, shown in the archive and under the title.",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "cover",
      title: "Cover / thumbnail",
      type: "figure",
      group: "content",
      description: "16:9. For episodes, the video poster frame.",
    }),
    defineField({
      name: "film",
      title: "Related film",
      type: "reference",
      to: [{ type: "film" }],
      group: "content",
      description: 'Optional. Links this note from the film\'s "Follow this film in Notes".',
    }),

    // ----- Writing template (essay, behind the scenes) -----
    defineField({
      name: "author",
      title: "Written by",
      type: "string",
      group: "content",
      hidden: ({ document }) => isEpisode(document),
    }),
    defineField({
      name: "body",
      title: "Body",
      type: "richText",
      group: "content",
      hidden: ({ document }) => isEpisode(document),
    }),

    // ----- Episode template -----
    defineField({ name: "video", title: "Episode video", type: "videoEmbed", group: "episode" }),
    defineField({ name: "guestName", title: "Guest", type: "string", group: "episode" }),
    defineField({
      name: "guestDiscipline",
      title: "Guest's discipline",
      type: "string",
      group: "episode",
    }),
    defineField({ name: "recordedOn", title: "Recorded", type: "date", group: "episode" }),
    defineField({
      name: "runtime",
      title: "Runtime",
      type: "string",
      group: "episode",
      description: 'E.g. "48:12" or "1:02:03".',
      validation: (r) =>
        r.custom((v) => (!v || isTimestamp(v) ? true : 'Use m:ss or h:mm:ss, e.g. "48:12".')),
    }),
    defineField({
      name: "episodeSummary",
      title: "What the conversation covers",
      type: "text",
      rows: 3,
      group: "episode",
      description: "Two or three sentences on the conversation and who the guest is.",
    }),
    defineField({
      name: "chapters",
      title: "Chapters",
      type: "array",
      group: "episode",
      of: [defineArrayMember({ type: "chapter" })],
    }),
    defineField({
      name: "guestWork",
      title: "The work we talked about",
      type: "array",
      group: "episode",
      of: [defineArrayMember({ type: "guestWork" })],
      validation: (r) => r.max(3),
    }),
    defineField({
      name: "pullQuote",
      title: "Pull quote",
      type: "text",
      rows: 2,
      group: "episode",
    }),
    seoField("seo"),
  ],
  orderings: [
    { title: "Newest first", name: "dateDesc", by: [{ field: "date", direction: "desc" }] },
  ],
  preview: {
    select: { title: "title", kind: "kind", date: "date", media: "cover" },
    prepare: ({ title, kind, date, media }) => ({
      title,
      subtitle: [NOTE_KINDS.find((k) => k.value === kind)?.title, date].filter(Boolean).join(" · "),
      media,
    }),
  },
});
