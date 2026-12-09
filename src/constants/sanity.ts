/**
 * Sanity API version: a date, pinned on purpose. Sanity never changes the
 * behaviour of a pinned version, so a CMS update can't silently change what
 * a query returns. Bump it deliberately, and test when you do.
 */
export const SANITY_API_VERSION = "2026-12-01";

/** Route the embedded Studio is served from (see app/studio). */
export const STUDIO_BASE_PATH = "/studio";

/** The Presentation tool opens this to start a draft preview (app/api/draft-mode/enable). */
export const DRAFT_MODE_ENABLE_PATH = "/api/draft-mode/enable";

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

/**
 * Cache tag on every Sanity read the site makes (added by `cachedSanity`).
 * The publish webhook expires this one tag, so any publish refreshes all
 * Sanity content, whether or not a visitor has the site open.
 *
 * Deliberately outside the "sanity:" prefix: the public SanityLive action
 * only accepts sync tags (SYNC_TAG_PATTERN), so a stranger can't use it to
 * expire everything at once. Only the signed webhook can.
 */
export const SANITY_CONTENT_TAG = "cms:content";

/**
 * Shape of the cache tags SanityLive sends: next-sanity's "sanity:" prefix
 * plus a Sanity sync tag such as "s1:Q7C/KA". Anything else is rejected.
 */
export const SYNC_TAG_PATTERN = /^sanity:s\d+:[A-Za-z0-9+/=_-]{1,64}$/;

/**
 * Most tags one live event may expire. Real events carry a handful (one per
 * query that touched the document); the cap bounds what a forged call costs.
 */
export const MAX_SYNC_TAGS_PER_EVENT = 100;

/** Route the Sanity publish webhook calls (app/api/revalidate). */
export const REVALIDATE_WEBHOOK_PATH = "/api/revalidate";
