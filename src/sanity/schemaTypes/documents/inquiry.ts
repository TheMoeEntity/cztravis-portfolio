import { EnvelopeIcon } from "@sanity/icons/Envelope";
import { defineField, defineType } from "sanity";

import { INQUIRY_STATUSES } from "@/constants/content";
import { optionField } from "@/sanity/schemaTypes/fields";

/**
 * A message sent through the contact form (written by the server action in
 * src/features/contact). Everything except the status is read-only in the
 * Studio: it's a record of what someone sent, and editing it would falsify
 * that record.
 *
 * The dataset is public, but inquiries are saved with ids like
 * "inquiry.<uuid>". A dot puts a document on a private path, readable only
 * with a token, so names, emails and messages never leak through the public
 * API. The site itself never queries this type.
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
    defineField({
      name: "emailedAt",
      title: "Email notification",
      type: "datetime",
      readOnly: true,
      description: "When the email about this inquiry went out. Empty means it didn't send.",
    }),
    defineField({
      name: "ipHash",
      title: "Visitor fingerprint",
      type: "string",
      readOnly: true,
      hidden: true,
      description: "A one-way hash of the sender's IP, used only to limit repeat sends.",
    }),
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
