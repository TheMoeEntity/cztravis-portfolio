import { z } from "zod";

import type { ClientEnv, EnvSource } from "@/types/env";

/**
 * Schema for variables that are safe to ship to the browser (NEXT_PUBLIC_*).
 * Kept apart from lib/env.ts, which validates at import time, so tests can use
 * the parser without real environment variables.
 */
export const clientEnvSchema = z.object({
  NEXT_PUBLIC_SITE_URL: z.url({ protocol: /^https?$/ }).transform((url) => url.replace(/\/+$/, "")),
});

/** Validates raw variables. Throws a readable error naming every bad variable. */
export function parseClientEnv(source: EnvSource): ClientEnv {
  const result = clientEnvSchema.safeParse(source);

  if (!result.success) {
    throw new Error(
      `Invalid environment variables:\n${z.prettifyError(result.error)}\n` +
        "Copy .env.example to .env.local and fill in the values.",
    );
  }

  return result.data;
}
