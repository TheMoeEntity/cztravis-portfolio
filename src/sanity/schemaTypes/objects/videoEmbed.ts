import { PlayIcon } from "@sanity/icons/Play";
import { defineField, defineType } from "sanity";

import { parseYouTubeId } from "@/lib/utils/videoUtils";

/**
 * A video hosted elsewhere. `provider` is a discriminator: today only YouTube,
 * so adding Mux (or Vimeo) later is purely additive. Existing documents keep
 * working and nothing needs migrating.
 */
export const videoEmbedType = defineType({
  name: "videoEmbed",
  title: "Video",
  type: "object",
  icon: PlayIcon,
  fields: [
    defineField({
      name: "provider",
      title: "Hosted on",
      type: "string",
      options: { list: [{ value: "youtube", title: "YouTube" }], layout: "radio" },
      initialValue: "youtube",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "url",
      title: "Video link",
      type: "url",
      description: "Paste the link from the browser or the Share button.",
      validation: (rule) =>
        rule
          .required()
          .custom((url) =>
            !url || parseYouTubeId(url) ? true : "That doesn't look like a YouTube video link.",
          ),
    }),
  ],
  preview: {
    select: { url: "url" },
    prepare: ({ url }: { url?: string }) => ({ title: url ?? "No link yet", media: PlayIcon }),
  },
});
