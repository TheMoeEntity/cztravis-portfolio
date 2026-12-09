import { BlockquoteIcon } from "@sanity/icons/Blockquote";
import { defineArrayMember, defineField, defineType } from "sanity";

/** A pull quote placed between paragraphs of an essay. */
export const pullQuoteType = defineType({
  name: "pullQuote",
  title: "Pull quote",
  type: "object",
  icon: BlockquoteIcon,
  fields: [
    defineField({
      name: "text",
      title: "Quote",
      type: "text",
      rows: 2,
      validation: (r) => r.required(),
    }),
  ],
  preview: { select: { title: "text" } },
});

/**
 * Essay body. Deliberately limited to what the design styles: paragraphs, one
 * heading level, bold, italic and links, plus pull quotes and captioned images.
 * Anything the design doesn't style can't be entered, so it can't look broken.
 */
export const richTextType = defineType({
  name: "richText",
  title: "Body",
  type: "array",
  of: [
    defineArrayMember({
      type: "block",
      styles: [
        { title: "Paragraph", value: "normal" },
        { title: "Section heading", value: "h2" },
      ],
      lists: [],
      marks: {
        decorators: [
          { title: "Bold", value: "strong" },
          { title: "Italic", value: "em" },
        ],
        annotations: [
          defineArrayMember({
            name: "link",
            title: "Link",
            type: "object",
            fields: [
              defineField({
                name: "href",
                title: "URL",
                type: "url",
                validation: (r) => r.required().uri({ scheme: ["http", "https", "mailto"] }),
              }),
            ],
          }),
        ],
      },
    }),
    defineArrayMember({ type: "pullQuote" }),
    defineArrayMember({ type: "figure" }),
  ],
});
