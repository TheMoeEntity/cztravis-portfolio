import { MAX_SYNC_TAGS_PER_EVENT, SYNC_TAG_PATTERN } from "@/constants/sanity";

/**
 * Validates the tags a SanityLive event asks us to expire. They arrive from
 * the browser through a public server action, so they're untrusted: anyone
 * can call the action with anything.
 *
 * Returns the unique valid sync tags. Throws on anything that isn't a
 * non-empty array of sync tags, so a forged call fails loudly instead of
 * expiring something it shouldn't.
 */
export function parseSyncTags(unsafeTags: unknown): string[] {
  if (!Array.isArray(unsafeTags) || unsafeTags.length === 0) {
    throw new TypeError("Expected a non-empty array of sync tags");
  }
  if (unsafeTags.length > MAX_SYNC_TAGS_PER_EVENT) {
    throw new TypeError(`Expected at most ${MAX_SYNC_TAGS_PER_EVENT} sync tags`);
  }
  for (const tag of unsafeTags) {
    if (typeof tag !== "string" || !SYNC_TAG_PATTERN.test(tag)) {
      throw new TypeError(`Not a Sanity sync tag: ${JSON.stringify(tag)}`);
    }
  }
  return [...new Set(unsafeTags as string[])];
}
