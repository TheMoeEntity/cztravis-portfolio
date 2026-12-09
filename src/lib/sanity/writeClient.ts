import "server-only";

import { createClient, type SanityClient } from "next-sanity";

import { SANITY_API_VERSION } from "@/constants/sanity";
import { clientEnv } from "@/lib/env";
import { getServerEnv } from "@/lib/serverEnv";

/**
 * A client that can write, for the contact form. Null when no token is
 * configured, so callers decide how to degrade instead of crashing.
 *
 * No CDN: writes and the reads that guard them (the rate limit) must see the
 * latest data, not a cached copy.
 */
export function getWriteClient(): SanityClient | null {
  const token = getServerEnv().SANITY_WRITE_TOKEN;
  if (!token) return null;
  return createClient({
    projectId: clientEnv.NEXT_PUBLIC_SANITY_PROJECT_ID,
    dataset: clientEnv.NEXT_PUBLIC_SANITY_DATASET,
    apiVersion: SANITY_API_VERSION,
    token,
    useCdn: false,
    perspective: "raw",
  });
}
