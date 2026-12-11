import { describe, expect, it } from "vitest";

import { ogEyebrow, ogTitleSize } from "@/lib/utils/ogUtils";

describe("ogTitleSize", () => {
  it("shrinks as titles get longer, and is smaller beside an image", () => {
    expect(ogTitleSize("Speakeasy", false)).toBe(112);
    expect(ogTitleSize("A poster from one photograph", false)).toBe(88);
    expect(ogTitleSize("Why design is the first layer of every brand", false)).toBe(64);
    expect(ogTitleSize("Speakeasy", true)).toBeLessThan(ogTitleSize("Speakeasy", false));
  });
});

describe("ogEyebrow", () => {
  it("joins the parts that exist", () => {
    expect(ogEyebrow("Side project", "Motion", 2026)).toBe("Side project · Motion · 2026");
    expect(ogEyebrow("Film", null, undefined, "")).toBe("Film");
  });
});
