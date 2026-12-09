import { parseClientEnv } from "@/lib/utils/envUtils";

/**
 * Validated environment, checked once when this module first loads. A missing
 * or malformed value stops `next build` with a readable message, instead of
 * reaching production as `undefined` and failing somewhere far away.
 *
 * Server-only secrets (Sanity tokens, the Resend key) get their own
 * `server-only` module in Phase 1, so they can never be bundled for the
 * browser.
 *
 * Each variable is read with a literal `process.env.NAME` access, on purpose.
 * Next.js inlines NEXT_PUBLIC_ values into the browser bundle by finding exact
 * property accesses at build time. A dynamic lookup such as process.env[key]
 * or spreading process.env would arrive in the browser as undefined.
 */
export const clientEnv = parseClientEnv({
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  NEXT_PUBLIC_SANITY_PROJECT_ID: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  NEXT_PUBLIC_SANITY_DATASET: process.env.NEXT_PUBLIC_SANITY_DATASET,
});
