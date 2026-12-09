import { describe, expect, it } from "vitest";

import {
  splitEmail,
  countWords,
  joinMeta,
  padIndex,
  slugify,
  escapeHtml,
  singleLine,
} from "@/lib/utils/textUtils";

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

describe("joinMeta", () => {
  it("joins parts with a middle dot", () => {
    expect(joinMeta(["Speakeasy", "Poster", "2026"])).toBe("Speakeasy · Poster · 2026");
  });

  it("skips missing and blank parts instead of leaving a stray dot", () => {
    expect(joinMeta([null, "Poster", "  ", undefined, "2026"])).toBe("Poster · 2026");
    expect(joinMeta([])).toBe("");
  });
});

describe("padIndex", () => {
  it("pads single digits to two", () => {
    expect(padIndex(1)).toBe("01");
    expect(padIndex(12)).toBe("12");
  });
});

describe("splitEmail", () => {
  it("splits after the @", () => {
    expect(splitEmail("ezetravis17@gmail.com")).toEqual(["ezetravis17@", "gmail.com"]);
  });

  it("keeps an address without an @ whole", () => {
    expect(splitEmail("nobody")).toEqual(["nobody", ""]);
  });
});

describe("escapeHtml", () => {
  it("escapes the five characters that matter in HTML", () => {
    expect(escapeHtml(`<a href="x">Tom & Jerry's</a>`)).toBe(
      "&lt;a href=&quot;x&quot;&gt;Tom &amp; Jerry&#39;s&lt;/a&gt;",
    );
  });
});

describe("singleLine", () => {
  it("collapses line breaks and repeated spaces", () => {
    expect(singleLine("  one\r\ntwo \t three  ")).toBe("one two three");
  });
});
