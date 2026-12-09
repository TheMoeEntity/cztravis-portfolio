import type { SanityClient } from "next-sanity";
import { describe, expect, it, vi } from "vitest";

import { INQUIRY_ID_PREFIX, RATE_LIMIT } from "@/constants/contact";
import { hashIp, isRateLimited, saveInquiry } from "@/features/contact/services/inquiryService";

// The real module throws outside a React Server environment.
vi.mock("server-only", () => ({}));

/** Just enough of a Sanity client to record what the service asks for. */
function fakeClient(recentCount = 0) {
  const fetch = vi.fn(async () => recentCount);
  const create = vi.fn(async (doc: unknown) => doc);
  return { client: { fetch, create } as unknown as SanityClient, fetch, create };
}

const INQUIRY = {
  name: "Ada",
  email: "ada@example.com",
  projectType: "Poster design",
  message: "A poster for a small gig at the end of the month.",
  submittedAt: "2026-12-09T10:00:00.000Z",
  ipHash: "abc",
};

describe("hashIp", () => {
  it("is stable for the same visitor, and never contains the IP", () => {
    const hash = hashIp("203.0.113.7", "salt");
    expect(hash).toBe(hashIp("203.0.113.7", "salt"));
    expect(hash).toMatch(/^[0-9a-f]{64}$/);
    expect(hash).not.toContain("203");
  });

  it("changes with the salt, so a leaked hash can't be matched to an IP list", () => {
    expect(hashIp("203.0.113.7", "a")).not.toBe(hashIp("203.0.113.7", "b"));
  });
});

describe("isRateLimited", () => {
  const now = new Date("2026-12-09T10:00:00.000Z");

  it("counts this visitor's inquiries within the window", async () => {
    const { client, fetch } = fakeClient(0);
    await isRateLimited(client, "hash", now);
    expect(fetch).toHaveBeenCalledWith(expect.stringContaining("ipHash == $ipHash"), {
      ipHash: "hash",
      since: "2026-12-09T09:45:00.000Z",
    });
  });

  it("allows sends below the limit and blocks from the limit up", async () => {
    expect(await isRateLimited(fakeClient(RATE_LIMIT.max - 1).client, "h", now)).toBe(false);
    expect(await isRateLimited(fakeClient(RATE_LIMIT.max).client, "h", now)).toBe(true);
  });
});

describe("saveInquiry", () => {
  it("saves a new inquiry on the private path and returns its id", async () => {
    const { client, create } = fakeClient();
    const id = await saveInquiry(client, INQUIRY);
    expect(id.startsWith(INQUIRY_ID_PREFIX)).toBe(true);
    expect(id.slice(INQUIRY_ID_PREFIX.length)).toMatch(/^[0-9a-f-]{36}$/);
    expect(create).toHaveBeenCalledWith({ _id: id, _type: "inquiry", status: "new", ...INQUIRY });
  });
});
