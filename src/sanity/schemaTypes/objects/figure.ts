import { ImageIcon } from "@sanity/icons/Image";
import { defineField, defineType } from "sanity";

/**
 * An image with the text people need around it. Every image on the site goes
 * through this type, so alt text is enforced in one place.
 *
 * There is no aspect-ratio field on purpose: each layout slot decides its own
 * ratio (the Figma placeholders: "[POSTER, 4:5]", "[MOTION PIECE, 3:2]") and
 * crops around the hotspot, so editors can't break the grid composition.
 */
export const figureType = defineType({
  name: "figure",
  title: "Image",
  type: "image",
  icon: ImageIcon,
  options: { hotspot: true },
  fields: [
    defineField({
      name: "alt",
      title: "Alt text",
      type: "string",
      description:
        "What the image shows, for people using screen readers and for search engines. " +
        'E.g. "Gig poster: a red trumpet on a black background".',
      validation: (rule) =>
        rule.custom((alt, context) => {
          const parent = context.parent as { asset?: unknown } | undefined;
          return parent?.asset && !alt?.trim() ? "Describe the image before publishing." : true;
        }),
    }),
    defineField({
      name: "caption",
      title: "Caption",
      type: "string",
      description: "Optional. Shown under the image where the layout has room for it.",
    }),
  ],
});
