import { describe, expect, it } from "vitest";

import { countWords, slugify } from "@/lib/utils/textUtils";

describe("countWords", () => {
  it("counts words across any whitespace", () => {
    expect(countWords("  One short   line\ndescribing it ")).toBe(5);
  });

  it("returns 0 for empty or blank text", () => {
    expect(countWords("")).toBe(0);
    expect(countWords("   ")).toBe(0);
  });
});

describe("slugify", () => {
  it("lowercases and hyphenates", () => {
    expect(slugify("Omen Studioz")).toBe("omen-studioz");
  });

  it("folds accents and collapses punctuation", () => {
    expect(slugify("  Café — .first love!  ")).toBe("cafe-first-love");
  });

  it("returns an empty string when nothing slug-safe is left", () => {
    expect(slugify("—")).toBe("");
  });
});
