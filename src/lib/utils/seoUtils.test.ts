import { describe, expect, it } from "vitest";

import { SEO_LIMITS } from "@/constants/seo";
import { mergeKeywords, metaDescription, pageMetadata } from "@/lib/utils/seoUtils";

describe("metaDescription", () => {
  it("returns short text as-is, with whitespace collapsed", () => {
    expect(metaDescription("  A poster series\n  for a jazz bar.  ")).toBe(
      "A poster series for a jazz bar.",
    );
  });

  it("is undefined for empty input, so no tag is written", () => {
    expect(metaDescription(null)).toBeUndefined();
    expect(metaDescription("   ")).toBeUndefined();
  });

  it("cuts long text at the last full sentence that fits", () => {
    const first = "Weekly posters and motion pieces for a members-only bar, made over two years.";
    const text = `${first} The brief asked for something that felt like the room after midnight and never repeated itself.`;
    expect(metaDescription(text)).toBe(first);
  });

  it("falls back to the last whole word and an ellipsis", () => {
    const text = "word ".repeat(60);
    const result = metaDescription(text) ?? "";
    expect(result.length).toBeLessThanOrEqual(SEO_LIMITS.description);
    expect(result.endsWith("word…")).toBe(true);
  });

  it("never leaves dangling punctuation before the ellipsis", () => {
    const text = `${"alpha, ".repeat(30)}omega`;
    expect(metaDescription(text, 40)).toMatch(/alpha…$/);
  });
});

describe("mergeKeywords", () => {
  it("keeps page keywords first and drops duplicates ignoring case", () => {
    expect(mergeKeywords(["Poster", "motion"], ["poster design", "Motion", null, " "])).toEqual([
      "Poster",
      "motion",
      "poster design",
    ]);
  });

  it("caps the list", () => {
    expect(mergeKeywords(Array.from({ length: 40 }, (_, i) => `k${i}`))).toHaveLength(15);
  });
});

describe("pageMetadata", () => {
  const base = {
    title: "Signal Loop",
    description: "A looping poster.",
    path: "/work/projects/signal-loop",
  };

  it("writes the canonical, Open Graph and Twitter tags from one input", () => {
    const metadata = pageMetadata(base);
    expect(metadata.title).toBe("Signal Loop");
    expect(metadata.alternates?.canonical).toBe("/work/projects/signal-loop");
    expect(metadata.openGraph).toMatchObject({
      url: "/work/projects/signal-loop",
      siteName: "CZ.Travis",
      title: "Signal Loop",
      description: "A looping poster.",
      type: "website",
    });
    expect(metadata.twitter).toMatchObject({ card: "summary_large_image", title: "Signal Loop" });
  });

  it("prefers the Studio's overrides when they're filled", () => {
    const metadata = pageMetadata({
      ...base,
      seo: { title: "Signal Loop poster", description: "Override.", image: null },
    });
    expect(metadata.title).toBe("Signal Loop poster");
    expect(metadata.description).toBe("Override.");
  });

  it("ignores blank overrides", () => {
    const metadata = pageMetadata({ ...base, seo: { title: "  ", description: "", image: null } });
    expect(metadata.title).toBe("Signal Loop");
    expect(metadata.description).toBe("A looping poster.");
  });

  it("uses an absolute title for the home page", () => {
    expect(pageMetadata({ ...base, absoluteTitle: true }).title).toEqual({
      absolute: "Signal Loop",
    });
  });

  it("adds article dates only to articles", () => {
    const article = pageMetadata({ ...base, type: "article", publishedTime: "2026-12-01" });
    expect(article.openGraph).toMatchObject({ type: "article", publishedTime: "2026-12-01" });
    expect(pageMetadata(base).openGraph).not.toHaveProperty("publishedTime");
  });

  it("omits keywords when there are none", () => {
    expect(pageMetadata(base).keywords).toBeUndefined();
    expect(
      pageMetadata({ ...base, keywords: ["poster"], siteKeywords: ["design"] }).keywords,
    ).toEqual(["poster", "design"]);
  });
});
