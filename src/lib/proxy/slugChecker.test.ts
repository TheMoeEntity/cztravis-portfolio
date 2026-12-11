import { describe, expect, it, vi } from "vitest";

import { createSlugChecker } from "@/lib/proxy/slugChecker";
import type { SanityQueryFetcher, SlugRow } from "@/types/proxy";

const ROWS: SlugRow[] = [
  { _type: "project", slug: "signal-loop" },
  { _type: "note", slug: "first-note" },
];

/** A fake Sanity: the list query returns `rows`, the count query `count`. */
function fakeSanity({ rows = ROWS, count = 0 }: { rows?: SlugRow[]; count?: number } = {}) {
  return vi.fn(async (query: string) =>
    query.startsWith("count(") ? count : rows,
  ) as unknown as SanityQueryFetcher & ReturnType<typeof vi.fn>;
}

describe("createSlugChecker", () => {
  it("answers published slugs from the list, without a query per request", async () => {
    const fetchQuery = fakeSanity();
    const check = createSlugChecker({ fetchQuery, ttlMs: 60_000 });

    expect(await check({ type: "project", slug: "signal-loop" })).toBe("exists");
    expect(await check({ type: "note", slug: "first-note" })).toBe("exists");
    expect(fetchQuery).toHaveBeenCalledTimes(1);
  });

  it("checks a slug that isn't on the list before calling it missing", async () => {
    const fetchQuery = fakeSanity({ count: 0 });
    const check = createSlugChecker({ fetchQuery, ttlMs: 60_000 });

    expect(await check({ type: "project", slug: "nope" })).toBe("missing");
    expect(fetchQuery).toHaveBeenLastCalledWith(expect.stringMatching(/^count\(/), {
      type: "project",
      slug: "nope",
    });
  });

  it("finds something published after the list was fetched", async () => {
    const check = createSlugChecker({ fetchQuery: fakeSanity({ count: 1 }), ttlMs: 60_000 });
    expect(await check({ type: "brand", slug: "just-published" })).toBe("exists");
  });

  it("doesn't confuse types: a project slug isn't a note", async () => {
    const check = createSlugChecker({ fetchQuery: fakeSanity({ count: 0 }), ttlMs: 60_000 });
    expect(await check({ type: "note", slug: "signal-loop" })).toBe("missing");
  });

  it("refetches the list once it's older than the TTL", async () => {
    let time = 0;
    const fetchQuery = fakeSanity();
    const check = createSlugChecker({ fetchQuery, ttlMs: 1000, now: () => time });

    await check({ type: "project", slug: "signal-loop" });
    time = 999;
    await check({ type: "project", slug: "signal-loop" });
    expect(fetchQuery).toHaveBeenCalledTimes(1);
    time = 1000;
    await check({ type: "project", slug: "signal-loop" });
    expect(fetchQuery).toHaveBeenCalledTimes(2);
  });

  it("shares one list fetch across a burst of requests", async () => {
    const fetchQuery = fakeSanity();
    const check = createSlugChecker({ fetchQuery, ttlMs: 60_000 });

    await Promise.all(
      Array.from({ length: 10 }, () => check({ type: "project", slug: "signal-loop" })),
    );
    expect(fetchQuery).toHaveBeenCalledTimes(1);
  });

  it("fails open: an error or timeout is 'unknown', and is reported", async () => {
    const onError = vi.fn();
    const failing = vi.fn(async () => {
      throw new Error("timeout");
    }) as unknown as SanityQueryFetcher;
    const check = createSlugChecker({ fetchQuery: failing, ttlMs: 60_000, onError });

    expect(await check({ type: "project", slug: "signal-loop" })).toBe("unknown");
    expect(onError).toHaveBeenCalledOnce();
  });

  it("tries the list again after a failure instead of caching the error", async () => {
    let fail = true;
    const fetchQuery = vi.fn(async () => {
      if (fail) throw new Error("down");
      return ROWS;
    }) as unknown as SanityQueryFetcher;
    const check = createSlugChecker({ fetchQuery, ttlMs: 60_000 });

    expect(await check({ type: "project", slug: "signal-loop" })).toBe("unknown");
    fail = false;
    expect(await check({ type: "project", slug: "signal-loop" })).toBe("exists");
  });
});
