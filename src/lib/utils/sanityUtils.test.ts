import { describe, expect, it } from "vitest";

import { MAX_SYNC_TAGS_PER_EVENT, SANITY_CONTENT_TAG } from "@/constants/sanity";
import { parseSyncTags } from "@/lib/utils/sanityUtils";

describe("parseSyncTags", () => {
  it("accepts the tags a real live event sends", () => {
    const tags = ["sanity:s1:Q7C/KA", "sanity:s1:TU/+EA", "sanity:s1:YlMT3Q"];
    expect(parseSyncTags(tags)).toEqual(tags);
  });

  it("removes duplicates", () => {
    expect(parseSyncTags(["sanity:s1:abc", "sanity:s1:abc"])).toEqual(["sanity:s1:abc"]);
  });

  it("rejects the webhook's content tag, so the public action can't expire everything", () => {
    expect(() => parseSyncTags([SANITY_CONTENT_TAG])).toThrow(/sync tag/);
  });

  it.each([
    ["a non-array", "sanity:s1:abc"],
    ["an empty array", []],
    ["a non-string tag", [42]],
    ["an unprefixed tag", ["s1:abc"]],
    ["a tag with another prefix", ["next:s1:abc"]],
    ["a bare prefix", ["sanity:"]],
  ])("rejects %s", (_label, input) => {
    expect(() => parseSyncTags(input)).toThrow(TypeError);
  });

  it("caps how many tags one call may expire", () => {
    const tags = Array.from({ length: MAX_SYNC_TAGS_PER_EVENT + 1 }, (_, i) => `sanity:s1:t${i}`);
    expect(() => parseSyncTags(tags)).toThrow(/at most/);
  });
});
