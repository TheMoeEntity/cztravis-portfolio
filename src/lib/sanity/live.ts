import "server-only";

import { draftMode } from "next/headers";
import { defineLive, type StrictDefinedFetchType } from "next-sanity/live";

import { SANITY_CONTENT_TAG } from "@/constants/sanity";
import { client } from "@/lib/sanity/client";
import { getServerEnv } from "@/lib/serverEnv";
import type { PreviewOverrides } from "@/types/sanity";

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
 * to add stega, and makes <SanityLive /> say whether it includes drafts.
 *
 * Draft preview (Presentation tool) uses a Viewer token: on the server to
 * read drafts, and in the browser only while previewing (<SanityLive
 * includeDrafts />), for live updates as Travis types. Without the token,
 * preview is simply off and the public site is unaffected.
 */
const readToken = getServerEnv().SANITY_API_READ_TOKEN;

const { sanityFetch, SanityLive } = defineLive({
  client,
  serverToken: readToken ?? false,
  browserToken: readToken ?? false,
  strict: true,
});

/** Whether draft preview can run at all (a read token is configured). */
export const isPreviewAvailable = Boolean(readToken);

export { SanityLive };

/**
 * The only way site code reads Sanity (`sanityFetch` isn't exported).
 *
 * - It's the one shared 'use cache' boundary: `sanityFetch` tags the entry
 *   but doesn't create a cache boundary, so callers never add their own.
 * - It switches to drafts during preview (see previewOverrides).
 * - It adds SANITY_CONTENT_TAG to every read, so the publish webhook can
 *   expire everything. Doing it here, not at each call site, means no query
 *   can forget it.
 */
export const cachedSanity: StrictDefinedFetchType = async (options) => {
  "use cache";
  return sanityFetch({
    ...options,
    ...(await previewOverrides()),
    tags: [...(options.tags ?? []), SANITY_CONTENT_TAG],
  });
};

/**
 * In draft mode, every read switches to drafts, here in one place, so no
 * page needs its own preview branch. Next allows reading draftMode() inside
 * 'use cache', and in draft mode cached functions re-run on every request
 * without saving, so drafts never leak into the public cache.
 *
 * Stega (invisible click-to-edit markers in strings) stays off on purpose:
 * it changes the strings themselves, so checks like `discipline ===
 * "motion"` or parsing a chapter's "4:05" would silently break in preview.
 */
async function previewOverrides(): Promise<PreviewOverrides> {
  if (!isPreviewAvailable) return {};
  const { isEnabled } = await draftMode();
  return isEnabled ? { perspective: "drafts", stega: false } : {};
}
