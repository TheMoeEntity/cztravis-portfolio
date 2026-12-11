import { describe, expect, it } from "vitest";

import {
  isAnalyticsEnabled,
  isDevToolingEnabled,
  parseClientEnv,
  parseServerEnv,
} from "@/lib/utils/envUtils";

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

describe("isDevToolingEnabled", () => {
  it("is on in development and on Vercel previews", () => {
    expect(isDevToolingEnabled({ NODE_ENV: "development" })).toBe(true);
    expect(isDevToolingEnabled({ NODE_ENV: "production", VERCEL_ENV: "preview" })).toBe(true);
  });

  it("is off in production, including a local production build", () => {
    expect(isDevToolingEnabled({ NODE_ENV: "production", VERCEL_ENV: "production" })).toBe(false);
    expect(isDevToolingEnabled({ NODE_ENV: "production" })).toBe(false);
  });
});

describe("isAnalyticsEnabled", () => {
  it("is on only for the production deployment on Vercel", () => {
    expect(isAnalyticsEnabled({ VERCEL_ENV: "production" })).toBe(true);
    expect(isAnalyticsEnabled({ VERCEL_ENV: "preview" })).toBe(false);
    expect(isAnalyticsEnabled({ NODE_ENV: "production" })).toBe(false);
    expect(isAnalyticsEnabled({})).toBe(false);
  });
});

describe("parseServerEnv", () => {
  it("allows the revalidate secret to be missing, so builds without it succeed", () => {
    expect(parseServerEnv({})).toEqual({});
  });

  it("accepts a secret of 32+ characters", () => {
    const secret = "a".repeat(64);
    expect(parseServerEnv({ SANITY_REVALIDATE_SECRET: secret })).toEqual({
      SANITY_REVALIDATE_SECRET: secret,
    });
  });

  it("rejects a short, guessable secret and names the variable", () => {
    expect(() => parseServerEnv({ SANITY_REVALIDATE_SECRET: "hunter2" })).toThrow(
      /SANITY_REVALIDATE_SECRET/,
    );
  });

  it("treats the contact form's variables as optional, and checks them when set", () => {
    expect(() => parseServerEnv({ RESEND_API_KEY: "sk_live_wrong" })).toThrow(/RESEND_API_KEY/);
    expect(() => parseServerEnv({ CONTACT_TO_EMAIL: "Travis" })).toThrow(/CONTACT_TO_EMAIL/);
    expect(() => parseServerEnv({ INQUIRY_HASH_SALT: "short" })).toThrow(/INQUIRY_HASH_SALT/);
    expect(parseServerEnv({ RESEND_API_KEY: "re_123", CONTACT_TO_EMAIL: "a@example.com" })).toEqual(
      { RESEND_API_KEY: "re_123", CONTACT_TO_EMAIL: "a@example.com" },
    );
  });

  it("treats the preview read token as optional, and rejects a truncated paste", () => {
    expect(() => parseServerEnv({ SANITY_API_READ_TOKEN: "sk123" })).toThrow(
      /SANITY_API_READ_TOKEN/,
    );
    const token = "sk".padEnd(40, "x");
    expect(parseServerEnv({ SANITY_API_READ_TOKEN: token })).toEqual({
      SANITY_API_READ_TOKEN: token,
    });
  });
});
