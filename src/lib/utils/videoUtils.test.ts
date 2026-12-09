import { describe, expect, it } from "vitest";

import { parseYouTubeId } from "@/lib/utils/videoUtils";

describe("parseYouTubeId", () => {
  const id = "dQw4w9WgXcQ";

  it.each([
    `https://www.youtube.com/watch?v=${id}`,
    `https://youtube.com/watch?v=${id}&t=42s`,
    `https://m.youtube.com/watch?v=${id}`,
    `https://youtu.be/${id}`,
    `https://www.youtube.com/embed/${id}`,
    `https://www.youtube.com/shorts/${id}`,
    `https://www.youtube.com/live/${id}`,
    `https://www.youtube-nocookie.com/embed/${id}`,
  ])("extracts the id from %s", (url) => {
    expect(parseYouTubeId(url)).toBe(id);
  });

  it.each([
    "not a url",
    `https://vimeo.com/${id}`,
    `https://evil.com/watch?v=${id}`,
    "https://www.youtube.com/watch?v=short",
    "https://www.youtube.com/",
  ])("rejects %s", (url) => {
    expect(parseYouTubeId(url)).toBeNull();
  });
});
