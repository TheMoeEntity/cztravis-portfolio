import { describe, expect, it } from "vitest";

import { formatTimestamp, isTimestamp, parseTimestamp } from "@/lib/utils/timeUtils";

describe("parseTimestamp", () => {
  it.each([
    ["45", 45],
    ["0:45", 45],
    ["4:05", 245],
    ["1:02:03", 3723],
    ["12:00", 720],
  ])("parses %s as %i seconds", (input, seconds) => {
    expect(parseTimestamp(input)).toBe(seconds);
  });

  it.each(["", "abc", "1:75", "1:2:3:4", "-1:00", "1::00", "4:5:"])("rejects %j", (input) => {
    expect(parseTimestamp(input)).toBeNull();
    expect(isTimestamp(input)).toBe(false);
  });
});

describe("formatTimestamp", () => {
  it("formats under an hour as m:ss and longer as h:mm:ss", () => {
    expect(formatTimestamp(45)).toBe("0:45");
    expect(formatTimestamp(245)).toBe("4:05");
    expect(formatTimestamp(3723)).toBe("1:02:03");
  });

  it("round-trips with parseTimestamp", () => {
    expect(parseTimestamp(formatTimestamp(3723))).toBe(3723);
  });

  it("clamps negative and fractional input", () => {
    expect(formatTimestamp(-5)).toBe("0:00");
    expect(formatTimestamp(61.9)).toBe("1:01");
  });
});
