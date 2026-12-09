import { EnvelopeIcon } from "@sanity/icons/Envelope";
import { defineField, defineType } from "sanity";

import { INQUIRY_STATUSES } from "@/constants/content";
import { optionField } from "@/sanity/schemaTypes/fields";

/**
 * A message sent through the contact form (Phase 7 writes these from a server
 * action). Everything except the status is read-only in the Studio: it's a
 * record of what someone sent, and editing it would falsify that record.
 *
 * The dataset is public, so the site must never query this type. Phase 7
 * keeps inquiries out of reach of public reads.
 */
export const inquiryType = defineType({
  name: "inquiry",
  title: "Inquiry",
  type: "document",
  icon: EnvelopeIcon,
  fields: [
    { ...optionField("status", "Status", INQUIRY_STATUSES), initialValue: "new" },
    defineField({ name: "name", title: "Name", type: "string", readOnly: true }),
    defineField({ name: "email", title: "Email", type: "email", readOnly: true }),
    defineField({ name: "projectType", title: "Project type", type: "string", readOnly: true }),
    defineField({ name: "message", title: "Message", type: "text", rows: 6, readOnly: true }),
    defineField({ name: "submittedAt", title: "Sent", type: "datetime", readOnly: true }),
  ],
  orderings: [
    {
      title: "Newest first",
      name: "submittedAtDesc",
      by: [{ field: "submittedAt", direction: "desc" }],
    },
  ],
  preview: {
    select: { title: "name", subtitle: "projectType", status: "status" },
    prepare: ({ title, subtitle, status }) => ({
      title: title ?? "Unnamed",
      subtitle: [INQUIRY_STATUSES.find((s) => s.value === status)?.title, subtitle]
        .filter(Boolean)
        .join(" · "),
    }),
  },
});
