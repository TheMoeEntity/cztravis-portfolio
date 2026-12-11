import { describe, expect, it } from "vitest";

import { latestDate, llmsText, sitemapEntries } from "@/lib/utils/siteIndexUtils";
import type { SiteIndex } from "@/types/seo";

const BASE = "https://cztravis.com";

const index: SiteIndex = {
  settings: {
    title: "CZ.Travis",
    description: "Graphic and motion design.",
    ownerName: "Travis Example",
    jobTitle: "Graphic and motion designer",
    email: "hello@example.com",
    _updatedAt: "2026-01-01T00:00:00Z",
    socials: null,
  },
  about: { description: "About me.", _updatedAt: "2026-02-01T00:00:00Z", image: null },
  film: {
    title: "The Quiet Hour",
    description: "A short film.",
    _updatedAt: "2026-03-01T00:00:00Z",
    image: "https://cdn.sanity.io/still.png",
  },
  projects: [
    {
      slug: "signal-loop",
      title: "Signal [Loop]",
      description: "A looping\nposter.",
      _updatedAt: "2026-04-01T00:00:00Z",
      image: "https://cdn.sanity.io/a.png",
    },
  ],
  brands: [
    {
      slug: "speakeasy",
      title: "Speakeasy",
      description: null,
      _updatedAt: "2025-01-01T00:00:00Z",
      latestDeliverableAt: "2026-05-01T00:00:00Z",
      image: null,
    },
  ],
  notes: [
    {
      slug: "poster",
      title: "A poster",
      description: "From one photo.",
      kind: "episode",
      date: "2026-06-01",
      _updatedAt: "2026-06-02T00:00:00Z",
      image: null,
    },
  ],
};

describe("latestDate", () => {
  it("returns the newest ISO date and skips empty values", () => {
    expect(latestDate("2026-01-01T00:00:00Z", null, "2026-03-01T00:00:00Z", undefined)).toBe(
      "2026-03-01T00:00:00Z",
    );
    expect(latestDate(null, undefined)).toBeUndefined();
  });
});

describe("sitemapEntries", () => {
  const entries = sitemapEntries(index, BASE);
  const byUrl = (path: string) => entries.find((entry) => entry.url === `${BASE}${path}`);

  it("lists every fixed page and every detail page with absolute URLs", () => {
    expect(entries.map((entry) => entry.url.replace(BASE, ""))).toEqual([
      "/",
      "/work",
      "/work/brands",
      "/work/projects",
      "/film",
      "/notes",
      "/about",
      "/contact",
      "/work/projects/signal-loop",
      "/work/brands/speakeasy",
      "/notes/poster",
    ]);
  });

  it("dates a brand by its newest deliverable when that's newer than the brand", () => {
    expect(byUrl("/work/brands/speakeasy")?.lastModified).toBe("2026-05-01T00:00:00Z");
  });

  it("dates an index page by the newest thing on it", () => {
    expect(byUrl("/work")?.lastModified).toBe("2026-05-01T00:00:00Z");
    expect(byUrl("/")?.lastModified).toBe("2026-06-02T00:00:00Z");
  });

  it("adds lead images and leaves them out when there are none", () => {
    expect(byUrl("/work/projects/signal-loop")?.images).toEqual(["https://cdn.sanity.io/a.png"]);
    expect(byUrl("/notes/poster")).not.toHaveProperty("images");
  });
});

describe("llmsText", () => {
  const text = llmsText(index, BASE);

  it("starts with the llms.txt title and summary", () => {
    expect(text.startsWith("# CZ.Travis\n\n> Graphic and motion design.\n")).toBe(true);
    expect(text).toContain("portfolio of CZ.Travis (Travis Example, Graphic and motion designer)");
  });

  it("lists pages as Markdown links, with brackets and newlines made safe", () => {
    expect(text).toContain(
      "- [Signal Loop](https://cztravis.com/work/projects/signal-loop): A looping poster.",
    );
    expect(text).toContain("- [Speakeasy](https://cztravis.com/work/brands/speakeasy)\n");
  });

  it("adds a note's kind and date", () => {
    expect(text).toMatch(
      /- \[A poster\]\(https:\/\/cztravis\.com\/notes\/poster\): From one photo\. \(Episode, .+\)/,
    );
  });

  it("skips sections with nothing in them", () => {
    const empty = llmsText({ ...index, projects: [], notes: [] }, BASE);
    expect(empty).not.toContain("## Side projects");
    expect(empty).not.toContain("## Notes");
  });
});
