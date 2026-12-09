import { createClient } from "next-sanity";

import { SANITY_API_VERSION } from "@/constants/sanity";
import { clientEnv } from "@/lib/env";

/**
 * The read-only Sanity client for the site.
 *
 * - `useCdn: true`: published reads come from Sanity's edge cache. It's
 *   faster and doesn't count against the API quota. Live updates still
 *   arrive promptly, because SanityLive invalidates by tag, not by time.
 * - `perspective: "published"`: drafts never reach the public site by
 *   accident. Draft preview (Phase 6) asks for drafts explicitly, per request.
 * - No token: the dataset is public, and a client without a token can't
 *   leak one.
 * - `fetch: { cache: "no-store" }`: caching happens in exactly one place, the
 *   tagged 'use cache' entry in lib/sanity/live.ts. Without this, a fetch
 *   inside 'use cache' also lands in Next's fetch cache (.next/cache), which
 *   has no tags, so nothing can expire it. Builds then reused a year-old
 *   response and prerendered stale content (Vercel restores .next/cache
 *   between builds). The option is marked deprecated in favour of per-query
 *   options, but sanityFetch doesn't pass those through.
 */
export const client = createClient({
  projectId: clientEnv.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: clientEnv.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: SANITY_API_VERSION,
  useCdn: true,
  perspective: "published",
  fetch: { cache: "no-store" },
});
