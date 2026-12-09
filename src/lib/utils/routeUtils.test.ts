import { describe, expect, it } from "vitest";

import { brandHref, noteHref, projectHref, safeRedirectPath } from "@/lib/utils/routeUtils";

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
