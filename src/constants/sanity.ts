/**
 * Sanity API version: a date, pinned on purpose. Sanity never changes the
 * behaviour of a pinned version, so a CMS update can't silently change what
 * a query returns. Bump it deliberately, and test when you do.
 */
export const SANITY_API_VERSION = "2026-12-01";

/** Route the embedded Studio is served from (see app/studio). */
export const STUDIO_BASE_PATH = "/studio";

/**
 * Fixed document ids for singletons (documents there is only ever one of).
 * A fixed id lets queries fetch them directly (`*[_id == "siteSettings"][0]`),
 * and lets the Studio open them without a list.
 *
 * Ids use hyphens, never dots: Sanity treats ids containing a dot as private,
 * so they would be invisible to the site's unauthenticated queries.
 */
export const SINGLETON_IDS = {
  siteSettings: "siteSettings",
  aboutPage: "aboutPage",
} as const;

/** Schema type names that are singletons. A singleton's type name is also its id. */
export const SINGLETON_TYPES: ReadonlySet<string> = new Set(Object.values(SINGLETON_IDS));

/**
 * Schema types nobody creates by hand in the Studio: singletons (exactly one,
 * at a fixed id) and inquiries (only the contact form writes them, and a
 * hand-made one would be a fake record). The API can still create them.
 */
export const STUDIO_UNCREATABLE_TYPES: ReadonlySet<string> = new Set([
  ...SINGLETON_TYPES,
  "inquiry",
]);

/** Studio template that creates a deliverable already linked to a chosen brand. */
export const DELIVERABLE_BY_BRAND_TEMPLATE = "deliverable-by-brand";
