/**
 * The Sanity project and dataset that image URLs are built from.
 *
 * Read straight from the public env vars, not from `clientEnv`, on purpose:
 * MediaFrame renders inside client components (VideoPlayer, the brand
 * page's deliverables), so whatever it imports ships to the browser.
 * `clientEnv` validates with zod, which added 29KB (compressed) of
 * validation code to those pages just to read two strings.
 *
 * Nothing goes unchecked: the root layout imports `clientEnv` on the
 * server, so a missing or malformed value fails the build (and every
 * server start) before any image renders. Next inlines these values at
 * build time, so in the browser they're plain strings.
 */
export const SANITY_IMAGE_PROJECT = {
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
} as const;
