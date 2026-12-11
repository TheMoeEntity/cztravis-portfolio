import { defineField } from "sanity";

import type { ContentOption } from "@/types/content";

/*
 * Field factories for fields that several documents share, so their labels,
 * help text and validation can't drift apart.
 */

/** URL slug generated from another field (usually the title). */
export function slugField(source = "title") {
  return defineField({
    name: "slug",
    title: "URL slug",
    type: "slug",
    description: 'The end of the page address, e.g. "speakeasy" in /work/brands/speakeasy.',
    options: { source, maxLength: 96 },
    validation: (rule) => rule.required(),
  });
}

/** A four-digit year, between the start of the portfolio and next year. */
export function yearField(name = "year", title = "Year") {
  return defineField({
    name,
    title,
    type: "number",
    validation: (rule) =>
      rule
        .integer()
        .min(2000)
        .max(new Date().getFullYear() + 1),
  });
}

/** A required single choice from one of the option lists in constants/content.ts. */
export function optionField(name: string, title: string, list: readonly ContentOption[]) {
  return defineField({
    name,
    title,
    type: "string",
    options: { list: [...list], layout: "radio", direction: "horizontal" },
    validation: (rule) => rule.required(),
  });
}

/**
 * Optional search and sharing overrides (see objects/seo.ts). In its own tab
 * where the document has tabs, so it stays out of the way while writing.
 */
export function seoField(group?: string) {
  return defineField({ name: "seo", title: "Search and sharing", type: "seo", group });
}
