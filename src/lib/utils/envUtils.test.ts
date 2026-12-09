import { describe, expect, it } from "vitest";

import { parseClientEnv } from "@/lib/utils/envUtils";

/** A complete, valid set of variables; each test overrides one of them. */
const VALID = {
  NEXT_PUBLIC_SITE_URL: "https://cztravis.com",
  NEXT_PUBLIC_SANITY_PROJECT_ID: "abc123xy",
  NEXT_PUBLIC_SANITY_DATASET: "production",
};

describe("parseClientEnv", () => {
  it("accepts valid variables and strips trailing slashes from the site URL", () => {
    expect(parseClientEnv({ ...VALID, NEXT_PUBLIC_SITE_URL: "https://cztravis.com//" })).toEqual(
      VALID,
    );
  });

  it("fails loudly and names every missing variable", () => {
    const run = () => parseClientEnv({});
    expect(run).toThrow(/NEXT_PUBLIC_SITE_URL/);
    expect(run).toThrow(/NEXT_PUBLIC_SANITY_PROJECT_ID/);
    expect(run).toThrow(/NEXT_PUBLIC_SANITY_DATASET/);
  });

  it("rejects site URLs that are not http(s)", () => {
    expect(() => parseClientEnv({ ...VALID, NEXT_PUBLIC_SITE_URL: "cztravis.com" })).toThrow();
    expect(() =>
      parseClientEnv({ ...VALID, NEXT_PUBLIC_SITE_URL: "ftp://cztravis.com" }),
    ).toThrow();
  });

  it("rejects malformed Sanity project ids and dataset names", () => {
    expect(() => parseClientEnv({ ...VALID, NEXT_PUBLIC_SANITY_PROJECT_ID: "Abc 123" })).toThrow(
      /project ids/,
    );
    expect(() => parseClientEnv({ ...VALID, NEXT_PUBLIC_SANITY_DATASET: "Production" })).toThrow(
      /dataset names/,
    );
  });
});
