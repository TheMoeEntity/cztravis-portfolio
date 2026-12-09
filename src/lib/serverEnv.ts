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
    SANITY_API_READ_TOKEN: process.env.SANITY_API_READ_TOKEN,
    SANITY_WRITE_TOKEN: process.env.SANITY_WRITE_TOKEN,
    RESEND_API_KEY: process.env.RESEND_API_KEY,
    CONTACT_FROM_EMAIL: process.env.CONTACT_FROM_EMAIL,
    CONTACT_TO_EMAIL: process.env.CONTACT_TO_EMAIL,
    INQUIRY_HASH_SALT: process.env.INQUIRY_HASH_SALT,
  });
}
