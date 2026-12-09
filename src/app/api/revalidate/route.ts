import { revalidateTag } from "next/cache";
import type { NextRequest } from "next/server";

import { handleRevalidateWebhook } from "@/lib/sanity/revalidateWebhook";
import { getServerEnv } from "@/lib/serverEnv";

/**
 * Sanity's publish webhook calls this (setup: README, "Content freshness").
 *
 * `{ expire: 0 }` rather than the usual "max": with "max", the first visitor
 * after a publish would still get the old page while the new one renders in
 * the background. On a quiet portfolio that first visitor may be the client
 * the edit was for, so they wait a moment for the fresh page instead.
 */
export async function POST(request: NextRequest) {
  return handleRevalidateWebhook(request, {
    secret: getServerEnv().SANITY_REVALIDATE_SECRET,
    revalidate: (tag) => revalidateTag(tag, { expire: 0 }),
  });
}
