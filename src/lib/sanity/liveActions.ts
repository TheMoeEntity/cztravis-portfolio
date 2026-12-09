"use server";

import { updateTag } from "next/cache";
import { draftMode } from "next/headers";

import { parseSyncTags } from "@/lib/utils/sanityUtils";

/**
 * Called by <SanityLive /> in a visitor's browser when published content
 * changes. Replaces next-sanity's default action.
 *
 * Why not the default: in production it calls revalidateTag(tag, "max"),
 * which serves the old page once while the new one renders in the
 * background. The tab that triggered it is that "once", so a visitor
 * watching never saw the change. `updateTag` expires immediately and sends
 * the re-rendered page back in this action's response, so the tab shows the
 * fresh page with no second request.
 *
 * The trade-off next-sanity avoids: on a busy site, one publish makes every
 * open tab call this at once, and each forces a blocking re-render (a
 * "thundering herd"). A portfolio has a handful of concurrent visitors, so
 * freshness wins. Revisit if traffic grows a lot.
 *
 * This is a public endpoint (its id ships in the JS bundle), so the tags are
 * validated: only real sync tags, never the webhook's expire-everything tag.
 *
 * In draft preview there's no cache to expire (draft mode bypasses it), so
 * it returns "refresh" and <SanityLive /> re-renders the page instead.
 */
export async function expireSyncTags(unsafeTags: unknown): Promise<void | "refresh"> {
  if ((await draftMode()).isEnabled) return "refresh";
  for (const tag of parseSyncTags(unsafeTags)) {
    updateTag(tag);
  }
}
