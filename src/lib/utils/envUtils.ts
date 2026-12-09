import { z } from "zod";

import type { ClientEnv, EnvSource, ServerEnv } from "@/types/env";

/**
 * Schema for variables that are safe to ship to the browser (NEXT_PUBLIC_*).
 * Kept apart from lib/env.ts, which validates at import time, so tests can use
 * the parser without real environment variables.
 */
export const clientEnvSchema = z.object({
  NEXT_PUBLIC_SITE_URL: z.url({ protocol: /^https?$/ }).transform((url) => url.replace(/\/+$/, "")),
  // Not secrets: the project id and dataset are visible in every API request
  // the browser makes. Access control is the dataset's visibility and tokens.
  NEXT_PUBLIC_SANITY_PROJECT_ID: z
    .string()
    .regex(/^[a-z0-9]+$/, "Sanity project ids are lowercase letters and digits"),
  NEXT_PUBLIC_SANITY_DATASET: z
    .string()
    .regex(/^[a-z0-9][a-z0-9_-]{0,63}$/, "Sanity dataset names are lowercase, digits, - and _"),
});

/**
 * Schema for server-only secrets. Never import a module that reads these into
 * client code: lib/serverEnv.ts is marked `server-only` so a mistake fails
 * the build.
 *
 * The secret is optional here so a build without it (CI, a fresh clone)
 * still succeeds. The webhook route refuses to work without it and logs why.
 */
export const serverEnvSchema = z.object({
  // 32+ characters: it's the only thing stopping strangers from flushing the
  // cache. Generate one with `openssl rand -hex 32`.
  SANITY_REVALIDATE_SECRET: z
    .string()
    .min(32, "Use at least 32 characters (openssl rand -hex 32)")
    .optional(),
});

/** Validates raw variables. Throws a readable error naming every bad variable. */
export function parseClientEnv(source: EnvSource): ClientEnv {
  return parseWith(clientEnvSchema, source);
}

/** Validates server-only variables. Throws a readable error naming every bad variable. */
export function parseServerEnv(source: EnvSource): ServerEnv {
  return parseWith(serverEnvSchema, source);
}

function parseWith<T extends z.ZodType>(schema: T, source: EnvSource): z.infer<T> {
  const result = schema.safeParse(source);

  if (!result.success) {
    throw new Error(
      `Invalid environment variables:\n${z.prettifyError(result.error)}\n` +
        "Copy .env.example to .env.local and fill in the values.",
    );
  }

  return result.data;
}

/**
 * Whether development-only pages (the component kitchen sink) may render:
 * locally and on Vercel preview deploys, where the designer reviews them,
 * but never on the production site.
 */
export function isDevToolingEnabled(source: EnvSource): boolean {
  return source.NODE_ENV !== "production" || source.VERCEL_ENV === "preview";
}
