import { describe, expect, it } from "vitest";

import type { BrandSummary } from "@/features/brands/types";
import { allBrandRows, brandSummary, featuredBrandRows } from "@/features/brands/utils/brandUtils";

function brand(overrides: Partial<BrandSummary> = {}): BrandSummary {
  return {
    _id: "b1",
    name: "Speakeasy",
    slug: "speakeasy",
    cadence: null,
    types: [],
    previews: [],
    ...overrides,
  } as BrandSummary;
}

describe("brandSummary", () => {
  it("lists the brand's deliverable types in the fixed order", () => {
    expect(brandSummary(null, ["motion", "social"])).toBe("Weekly deliverables Social · Motion");
  });

  it("uses the brand's own cadence and Figma's placeholder types when it has none", () => {
    expect(brandSummary("Monthly drops", [])).toBe("Monthly drops [Social] · [Posters] · [Motion]");
  });
});

describe("featuredBrandRows", () => {
  it("prefers featured brands, skipping deleted ones, and numbers from 1", () => {
    const rows = featuredBrandRows([null, brand({ _id: "f", name: "Cocofest" })], [brand()]);
    expect(rows.map((r) => [r.index, r.name, r.href])).toEqual([
      [1, "Cocofest", "/work/brands/speakeasy"],
    ]);
  });

  it("falls back to the first brands by position", () => {
    expect(featuredBrandRows(null, [brand()]).map((r) => r.name)).toEqual(["Speakeasy"]);
  });
});

describe("allBrandRows", () => {
  it("shows Figma's three placeholder rows while there are no brands", () => {
    expect(allBrandRows([]).map((r) => r.name)).toEqual([
      "[Brand name]",
      "[Brand name]",
      "[Brand name]",
    ]);
  });
});
