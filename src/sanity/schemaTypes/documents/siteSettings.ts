import { CogIcon } from "@sanity/icons/Cog";
import { defineArrayMember, defineField, defineType } from "sanity";

import { SINGLETON_IDS } from "@/constants/sanity";

/**
 * Everything that appears on more than one page, or that has no document of
 * its own: contact details, the home page's curated sections, and the short
 * intro lines at the top of each listing page.
 *
 * It's a singleton (one fixed document, see constants/sanity.ts), so the
 * Studio opens it directly instead of showing a list.
 */
export const siteSettingsType = defineType({
  name: SINGLETON_IDS.siteSettings,
  title: "Site settings",
  type: "document",
  icon: CogIcon,
  groups: [
    { name: "general", title: "General", default: true },
    { name: "home", title: "Home page" },
    { name: "intros", title: "Page intros" },
    { name: "contact", title: "Contact" },
    { name: "seo", title: "Search and sharing" },
  ],
  fields: [
    // ----- General -----
    defineField({
      name: "title",
      title: "Site title",
      type: "string",
      group: "general",
      description: "Used in the browser tab and when the site is shared.",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "description",
      title: "Site description",
      type: "text",
      rows: 2,
      group: "general",
      description: "Shown by search engines and link previews. One or two sentences.",
      validation: (r) => r.required().max(200),
    }),
    defineField({
      name: "socials",
      title: "Social links",
      type: "array",
      group: "general",
      of: [defineArrayMember({ type: "socialLink" })],
    }),

    // ----- Home page -----
    defineField({
      name: "hero",
      title: "Hero",
      type: "object",
      group: "home",
      fields: [
        defineField({
          name: "headline",
          title: "Headline",
          type: "string",
          validation: (r) => r.required(),
        }),
        defineField({ name: "subline", title: "Subline", type: "string" }),
        defineField({
          name: "image",
          title: "Background image",
          type: "figure",
          description: "Full-bleed, landscape. Text sits on top, so keep the lower left calm.",
        }),
      ],
    }),
    defineField({
      name: "selectedWork",
      title: "Selected work",
      type: "array",
      group: "home",
      description: "The side projects featured on the home page, in this order.",
      of: [defineArrayMember({ type: "reference", to: [{ type: "project" }] })],
      validation: (r) => r.max(5).unique(),
    }),
    defineField({
      name: "featuredBrands",
      title: "Featured brands",
      type: "array",
      group: "home",
      of: [defineArrayMember({ type: "reference", to: [{ type: "brand" }] })],
      validation: (r) => r.max(3).unique(),
    }),
    defineField({
      name: "featuredFilm",
      title: "Featured film",
      type: "reference",
      group: "home",
      to: [{ type: "film" }],
    }),

    // ----- Page intros -----
    defineField({ name: "workIntro", title: "Work", type: "text", rows: 2, group: "intros" }),
    defineField({
      name: "brandWorkIntro",
      title: "Brand work",
      type: "text",
      rows: 2,
      group: "intros",
    }),
    defineField({
      name: "sideProjectsIntro",
      title: "Side projects",
      type: "text",
      rows: 2,
      group: "intros",
    }),
    defineField({ name: "notesIntro", title: "Notes", type: "text", rows: 2, group: "intros" }),
    defineField({
      name: "seriesName",
      title: "Episode series name",
      type: "string",
      group: "intros",
      initialValue: "layer0",
    }),

    // ----- Contact -----
    defineField({
      name: "email",
      title: "Email",
      type: "email",
      group: "contact",
      // Optional until Travis supplies the real address; the contact page
      // shows its design placeholder while it's empty.
      description: "Shown on the contact page and in the footer.",
    }),
    defineField({
      name: "availability",
      title: "Availability",
      type: "object",
      group: "contact",
      options: { columns: 2 },
      fields: [
        defineField({ name: "isOpen", title: "Taking work", type: "boolean", initialValue: true }),
        defineField({
          name: "label",
          title: "Label",
          type: "string",
          description: 'E.g. "Open to commissions".',
        }),
      ],
    }),
    defineField({
      name: "replyTime",
      title: "Reply time",
      type: "string",
      group: "contact",
      description: 'E.g. "I usually reply within two working days."',
    }),
    defineField({
      name: "services",
      title: "Services",
      type: "array",
      group: "contact",
      description: "Listed on About, and offered as project types in the contact form.",
      of: [defineArrayMember({ type: "string" })],
      validation: (r) => r.unique(),
    }),
    // ----- Search and sharing -----
    defineField({
      name: "ownerName",
      title: "Your full name",
      type: "string",
      group: "seo",
      description:
        'Tells Google who "CZ.Travis" is, so a search for your real name finds this site. ' +
        "Not shown on the page. Empty: the site title stands in.",
    }),
    defineField({
      name: "jobTitle",
      title: "What you do",
      type: "string",
      group: "seo",
      description:
        'One line for search engines and AI assistants, e.g. "Graphic and motion designer".',
    }),
    defineField({
      name: "keywords",
      title: "Keywords",
      type: "array",
      group: "seo",
      of: [defineArrayMember({ type: "string" })],
      options: { layout: "tags" },
      description:
        "Words people might search to find you (e.g. poster design, motion design, brand identity). " +
        "Used in the page's keywords tag and structured data. Google ranks on the visible words, " +
        "so titles and intros matter more than this list.",
    }),
  ],
  preview: { prepare: () => ({ title: "Site settings" }) },
});
