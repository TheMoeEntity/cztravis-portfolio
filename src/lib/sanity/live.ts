import "server-only";

import { defineLive, type StrictDefinedFetchType } from "next-sanity/live";

import { client } from "@/lib/sanity/client";

/*
 * Sanity Live: cached pages that update the moment content is published.
 *
 * How it fits Cache Components: every `sanityFetch` tags its cache entry with
 * the documents the query touched, and next.config sets the default cache
 * lifetime to a year. <SanityLive /> listens to Sanity's Live Content API
 * and, when a tagged document changes, expires exactly those entries. So
 * pages are static until their content changes, and fresh right after.
 *
 * `strict: true` makes every call say which perspective it reads and whether
 * to add stega (invisible edit markers), and makes <SanityLive /> say whether
 * it includes drafts. Inside 'use cache' nothing may be read from cookies, so
 * those choices must be passed in, not guessed.
 *
 * Both tokens are `false` on purpose: the public site only reads published
 * content. Phase 6 (draft preview) adds a read token.
 */
export const { sanityFetch, SanityLive } = defineLive({
  client,
  serverToken: false,
  browserToken: false,
  strict: true,
});

/**
 * The one shared 'use cache' boundary for Sanity reads. `sanityFetch` tags the
 * entry but doesn't create a cache boundary; this wrapper does, once, so
 * callers never need to add their own.
 */
export const cachedSanity: StrictDefinedFetchType = async (options) => {
  "use cache";
  return sanityFetch(options);
};
