import { describe, expect, it } from "vitest";

import { parseClientEnv } from "@/lib/utils/envUtils";

describe("parseClientEnv", () => {
  it("accepts a valid site URL and strips trailing slashes", () => {
    expect(parseClientEnv({ NEXT_PUBLIC_SITE_URL: "https://cztravis.com//" })).toEqual({
      NEXT_PUBLIC_SITE_URL: "https://cztravis.com",
    });
  });

  it("fails loudly and names the variable when it is missing", () => {
    expect(() => parseClientEnv({})).toThrow(/NEXT_PUBLIC_SITE_URL/);
  });

  it("rejects values that are not http(s) URLs", () => {
    expect(() => parseClientEnv({ NEXT_PUBLIC_SITE_URL: "cztravis.com" })).toThrow();
    expect(() => parseClientEnv({ NEXT_PUBLIC_SITE_URL: "ftp://cztravis.com" })).toThrow();
  });
});
