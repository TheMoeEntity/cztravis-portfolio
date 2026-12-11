import { describe, expect, it } from "vitest";

import { STATIC_PARAMS_PLACEHOLDER } from "@/constants/routes";
import { DISCIPLINES } from "@/constants/content";
import { nextInCycle, optionTitle, slugParams } from "@/lib/utils/collectionUtils";

describe("nextInCycle", () => {
  const items = ["a", "b", "c"];

  it("returns the following item", () => {
    expect(nextInCycle(items, (x) => x === "a")).toBe("b");
  });

  it("wraps from the last item to the first", () => {
    expect(nextInCycle(items, (x) => x === "c")).toBe("a");
  });

  it("returns null when there's nowhere else to go", () => {
    expect(nextInCycle(["a"], (x) => x === "a")).toBeNull();
    expect(nextInCycle(items, (x) => x === "z")).toBeNull();
  });
});

describe("slugParams", () => {
  it("maps real slugs and drops missing ones", () => {
    expect(slugParams(["one", null, "two"])).toEqual([{ slug: "one" }, { slug: "two" }]);
  });

  it("returns the placeholder for an empty collection, so the build still validates the route", () => {
    expect(slugParams([])).toEqual([{ slug: STATIC_PARAMS_PLACEHOLDER }]);
  });
});

describe("optionTitle", () => {
  it("returns the title for a known value and undefined otherwise", () => {
    expect(optionTitle(DISCIPLINES, "poster")).toBe("Posters");
    expect(optionTitle(DISCIPLINES, "sculpture")).toBeUndefined();
    expect(optionTitle(DISCIPLINES, null)).toBeUndefined();
  });
});
