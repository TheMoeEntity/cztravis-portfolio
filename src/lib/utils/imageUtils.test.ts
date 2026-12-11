import { describe, expect, it } from "vitest";

import { imageLqip } from "@/lib/utils/imageUtils";

const LQIP = "data:image/jpeg;base64,/9j/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcU";

describe("imageLqip", () => {
  it("reads the LQIP from a dereferenced asset", () => {
    const image = {
      _type: "figure",
      asset: { _id: "image-abc-20x20-jpg", metadata: { lqip: LQIP } },
    };
    expect(imageLqip(image)).toBe(LQIP);
  });

  it("is undefined for a bare asset reference (a query without FIGURE_PROJECTION)", () => {
    expect(
      imageLqip({ asset: { _ref: "image-abc-20x20-jpg", _type: "reference" } }),
    ).toBeUndefined();
  });

  it("is undefined when the asset or its metadata is missing or null", () => {
    expect(imageLqip(null)).toBeUndefined();
    expect(imageLqip({ asset: null })).toBeUndefined();
    expect(imageLqip({ asset: { _id: "image-abc", metadata: null } })).toBeUndefined();
    expect(imageLqip({ asset: { _id: "image-abc", metadata: { lqip: null } } })).toBeUndefined();
  });

  it("rejects values that aren't image data URLs", () => {
    expect(imageLqip({ asset: { metadata: { lqip: "" } } })).toBeUndefined();
    expect(
      imageLqip({ asset: { metadata: { lqip: "https://example.com/x.jpg" } } }),
    ).toBeUndefined();
  });
});
