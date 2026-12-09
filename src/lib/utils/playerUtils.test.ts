import { describe, expect, it } from "vitest";

import {
  activeChapterKey,
  clampTime,
  formatProgress,
  playerKeyAction,
  toChapterItems,
  toFileSource,
  toVideoSource,
} from "@/lib/utils/playerUtils";

describe("playerKeyAction", () => {
  it("maps the standard shortcuts, in either case", () => {
    expect(playerKeyAction(" ")).toBe("toggle");
    expect(playerKeyAction("K")).toBe("toggle");
    expect(playerKeyAction("ArrowLeft")).toBe("back");
    expect(playerKeyAction("l")).toBe("forward");
    expect(playerKeyAction("F")).toBe("fullscreen");
    expect(playerKeyAction("m")).toBe("mute");
  });

  it("ignores every other key, so Tab and Enter keep working", () => {
    expect(playerKeyAction("Tab")).toBeNull();
    expect(playerKeyAction("Enter")).toBeNull();
    expect(playerKeyAction("a")).toBeNull();
  });
});

describe("clampTime", () => {
  it("keeps seeks inside the video", () => {
    expect(clampTime(-3, 100)).toBe(0);
    expect(clampTime(150, 100)).toBe(100);
    expect(clampTime(42, 100)).toBe(42);
  });

  it("allows any positive time while the length is unknown, and rejects NaN", () => {
    expect(clampTime(42, 0)).toBe(42);
    expect(clampTime(Number.NaN, 100)).toBe(0);
  });
});

describe("formatProgress", () => {
  it("shows elapsed and total, or elapsed alone before the length is known", () => {
    expect(formatProgress(42, 195)).toBe("0:42 / 3:15");
    expect(formatProgress(42, 0)).toBe("0:42");
  });
});

describe("sources", () => {
  it("turns a YouTube field into a source, and rejects anything else", () => {
    expect(toVideoSource({ provider: "youtube", url: "https://youtu.be/aqz-KE-bpKQ" })).toEqual({
      provider: "youtube",
      id: "aqz-KE-bpKQ",
    });
    expect(toVideoSource({ provider: "youtube", url: "https://vimeo.com/1" })).toBeNull();
    expect(toVideoSource(null)).toBeNull();
  });

  it("turns a file URL into a source", () => {
    expect(toFileSource("https://cdn/x.mp4", "video/mp4")).toEqual({
      provider: "file",
      url: "https://cdn/x.mp4",
      mimeType: "video/mp4",
    });
    expect(toFileSource(null)).toBeNull();
  });
});

describe("chapters", () => {
  const chapters = toChapterItems([
    { _key: "c", title: "Third", start: "12:00" },
    { _key: "a", title: "First", start: "0:00" },
    { _key: "bad", title: "Malformed", start: "1:75" },
    { _key: "b", title: "Second", start: "4:05" },
    { _key: "untitled", title: null, start: "5:00" },
  ]);

  it("keeps valid chapters only, sorted, with seconds and labels", () => {
    expect(chapters.map(({ key, start, label }) => [key, start, label])).toEqual([
      ["a", 0, "0:00"],
      ["b", 245, "4:05"],
      ["c", 720, "12:00"],
    ]);
  });

  it("finds the chapter playing at a given time", () => {
    expect(activeChapterKey(chapters, 0)).toBe("a");
    expect(activeChapterKey(chapters, 300)).toBe("b");
    expect(activeChapterKey(chapters, 9999)).toBe("c");
    expect(activeChapterKey([], 10)).toBeNull();
  });
});
