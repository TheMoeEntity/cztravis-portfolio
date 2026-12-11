import { describe, expect, it } from "vitest";

import { toCtaFooterProps, toSocialLinks } from "@/lib/utils/settingsUtils";

describe("toSocialLinks", () => {
  it("labels each platform with its display name", () => {
    expect(toSocialLinks([{ platform: "youtube", url: "https://youtube.com/@cz" }])).toEqual([
      { label: "YouTube", url: "https://youtube.com/@cz" },
    ]);
  });

  it("returns an empty list when there are no socials", () => {
    expect(toSocialLinks(null)).toEqual([]);
  });
});

describe("toCtaFooterProps", () => {
  it("defaults to open when availability isn't set", () => {
    expect(toCtaFooterProps(null).availability.isOpen).toBe(true);
  });

  it("falls back to the contact email when the Studio has none", () => {
    expect(toCtaFooterProps(null).email).toBe("ezetravis17@gmail.com");
  });

  it("keeps an explicit closed state and label", () => {
    const props = toCtaFooterProps({
      title: "CZ.Travis",
      description: "d",
      hero: null,
      workIntro: null,
      brandWorkIntro: null,
      sideProjectsIntro: null,
      notesIntro: null,
      seriesName: null,
      email: "hi@cz.travis",
      availability: { isOpen: false, label: "Booked until March" },
      replyTime: null,
      services: null,
      socials: null,
      ownerName: null,
      jobTitle: null,
      keywords: null,
    });
    expect(props).toEqual({
      email: "hi@cz.travis",
      availability: { isOpen: false, label: "Booked until March" },
      socials: [],
    });
  });
});
