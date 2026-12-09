import "server-only";

import { defineLive, type StrictDefinedFetchType } from "next-sanity/live";

import { SANITY_CONTENT_TAG } from "@/constants/sanity";
import { client } from "@/lib/sanity/client";

/*
 * Keeping cached pages fresh. Two channels, because each covers the other's gap:
 *
 * 1. Sanity Live (fast, precise): every read is tagged with sync tags for
 *    the documents its query touched. <SanityLive /> in each visitor's
 *    browser listens to Sanity's Live Content API and, when content changes,
 *    calls a server action that expires exactly those tags. But only a
 *    browser can trigger it: publish while nobody has the site open and
 *    nothing expires, so pages could stay stale until the next deploy.
 * 2. The publish webhook (the backstop): Sanity calls app/api/revalidate on
 *    every publish, which expires SANITY_CONTENT_TAG, the tag on every read.
 *    Coarse (all Sanity content), but it works with no visitor online.
 *
 * Between them, pages stay static for up to a year (next.config) and are
 * fresh right after any publish.
 *
 * `strict: true` makes every call say which perspective it reads and whether
 * to add stega (invisible edit markers), and makes <SanityLive /> say whether
 * it includes drafts. Inside 'use cache' nothing may be read from cookies, so
 * those choices must be passed in, not guessed.
 *
 * Both tokens are `false` on purpose: the public site only reads published
 * content. Phase 6 (draft preview) adds a read token.
 */
const { sanityFetch, SanityLive } = defineLive({
  client,
  serverToken: false,
  browserToken: false,
  strict: true,
});

export { SanityLive };

/**
 * The only way site code reads Sanity (`sanityFetch` isn't exported).
 *
 * - It's the one shared 'use cache' boundary: `sanityFetch` tags the entry
 *   but doesn't create a cache boundary, so callers never add their own.
 * - It adds SANITY_CONTENT_TAG to every read, so the publish webhook can
 *   expire everything. Doing it here, not at each call site, means no query
 *   can forget it.
 */
export const cachedSanity: StrictDefinedFetchType = async (options) => {
  "use cache";
  return sanityFetch({ ...options, tags: [...(options.tags ?? []), SANITY_CONTENT_TAG] });
};
