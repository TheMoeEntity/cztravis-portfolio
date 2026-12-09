import { describe, expect, it } from "vitest";

import { formatMonthYear, formatShortDate, groupByMonth, monthKey } from "@/lib/utils/dateUtils";

describe("date formatting", () => {
  it("formats calendar dates in UTC, so no time zone can shift the month", () => {
    expect(formatMonthYear("2026-11-01")).toBe("November 2026");
    expect(formatShortDate("2026-12-31")).toBe("31 Dec 2026");
    expect(monthKey("2026-03-09")).toBe("2026-03");
  });

  it("abbreviates every month to three letters, whatever the ICU version", () => {
    // Newer ICU (Node 22+, recent browsers) gives en-GB "Sept"; the server and
    // the browser may run different versions, so formatting must not depend
    // on it (a mismatch would also break hydration).
    expect(formatShortDate("2026-09-29")).toBe("29 Sep 2026");
    expect(formatShortDate("2026-06-01")).toBe("1 Jun 2026");
    expect(formatMonthYear("2026-09-29")).toBe("September 2026");
  });
});

describe("groupByMonth", () => {
  const items = [
    { id: "a", date: "2026-11-20" },
    { id: "b", date: "2026-11-02" },
    { id: "c", date: "2026-10-30" },
    { id: "d", date: null },
    { id: "e", date: "2025-11-15" },
  ];

  it("groups by month in the order months first appear, keeping item order", () => {
    const groups = groupByMonth(items, (item) => item.date);
    expect(groups.map((g) => [g.key, g.label, g.items.map((i) => i.id)])).toEqual([
      ["2026-11", "November 2026", ["a", "b"]],
      ["2026-10", "October 2026", ["c"]],
      ["2025-11", "November 2025", ["e"]],
    ]);
  });

  it("keeps the same month of different years apart, and drops undated items", () => {
    const keys = groupByMonth(items, (item) => item.date).map((g) => g.key);
    expect(keys).toContain("2025-11");
    expect(keys).not.toContain(undefined);
  });

  it("merges a month split across two loaded pages", () => {
    const pageOne = [{ id: "a", date: "2026-11-20" }];
    const pageTwo = [{ id: "b", date: "2026-11-02" }];
    expect(groupByMonth([...pageOne, ...pageTwo], (i) => i.date)).toHaveLength(1);
  });
});
