import { describe, expect, it } from "vitest";

import {
  absoluteUrl,
  brandHref,
  detailRouteOf,
  noteHref,
  projectHref,
  safeRedirectPath,
} from "@/lib/utils/routeUtils";

describe("href builders", () => {
  it("build the page URL for each slug", () => {
    expect(projectHref("signal-loop")).toBe("/work/projects/signal-loop");
    expect(brandHref("speakeasy")).toBe("/work/brands/speakeasy");
    expect(noteHref("first-note")).toBe("/notes/first-note");
  });
});

describe("safeRedirectPath", () => {
  it("keeps same-site paths, query included", () => {
    expect(safeRedirectPath("/work/projects/signal-loop")).toBe("/work/projects/signal-loop");
    expect(safeRedirectPath("/work?type=poster")).toBe("/work?type=poster");
  });

  it("sends anything that could leave the site to the home page", () => {
    expect(safeRedirectPath("https://evil.example")).toBe("/");
    expect(safeRedirectPath("//evil.example")).toBe("/");
    expect(safeRedirectPath("/\\evil.example")).toBe("/");
    expect(safeRedirectPath("work")).toBe("/");
    expect(safeRedirectPath(null)).toBe("/");
  });
});

describe("absoluteUrl", () => {
  it("joins the site URL and a path, with or without a trailing slash on the base", () => {
    expect(absoluteUrl("https://cztravis.com", "/work")).toBe("https://cztravis.com/work");
    expect(absoluteUrl("https://cztravis.com/", "/work/projects/a")).toBe(
      "https://cztravis.com/work/projects/a",
    );
    expect(absoluteUrl("https://cztravis.com", "/")).toBe("https://cztravis.com/");
  });
});

describe("detailRouteOf", () => {
  it("reads the document type and slug from a detail URL", () => {
    expect(detailRouteOf("/work/projects/signal-loop")).toEqual({
      type: "project",
      slug: "signal-loop",
    });
    expect(detailRouteOf("/work/brands/speakeasy/")).toEqual({ type: "brand", slug: "speakeasy" });
    expect(detailRouteOf("/notes/caf%C3%A9")).toEqual({ type: "note", slug: "café" });
  });

  it("ignores index pages, deeper paths and broken escapes", () => {
    expect(detailRouteOf("/work/projects")).toBeNull();
    expect(detailRouteOf("/work/projects/")).toBeNull();
    expect(detailRouteOf("/notes/a/opengraph-image-1fy89y")).toBeNull();
    // The index pages' own share cards sit where a slug would.
    expect(detailRouteOf("/work/brands/opengraph-image-1ycygp")).toBeNull();
    expect(detailRouteOf("/notes/opengraph-image")).toBeNull();
    // Real slugs that merely start with a similar word still count.
    expect(detailRouteOf("/notes/icons-of-the-city")).toEqual({
      type: "note",
      slug: "icons-of-the-city",
    });
    expect(detailRouteOf("/notes/icon-design-basics")).toEqual({
      type: "note",
      slug: "icon-design-basics",
    });
    expect(detailRouteOf("/notes/%E0%A4%A")).toBeNull();
    expect(detailRouteOf("/about")).toBeNull();
  });
});
