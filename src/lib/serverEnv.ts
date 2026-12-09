import "server-only";

import { parseServerEnv } from "@/lib/utils/envUtils";
import type { ServerEnv } from "@/types/env";

/**
 * Server-only secrets, validated on first use rather than at import, so a
 * build without them still succeeds (Next imports route modules while
 * building). `server-only` turns an accidental import from client code into
 * a build error, so a secret can never reach the browser bundle.
 */
export function getServerEnv(): ServerEnv {
  return parseServerEnv({
    SANITY_REVALIDATE_SECRET: process.env.SANITY_REVALIDATE_SECRET,
  });
}
