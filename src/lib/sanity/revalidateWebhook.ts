import { type ParsedBody, parseBody } from "next-sanity/webhook";
import type { NextRequest } from "next/server";

import { SANITY_CONTENT_TAG } from "@/constants/sanity";
import type { RevalidateWebhookBody, RevalidateWebhookOptions } from "@/types/sanity";

/**
 * Handles Sanity's publish webhook: checks the request really came from
 * Sanity, then expires every cached Sanity read (see lib/sanity/live.ts for
 * why this backstop exists).
 *
 * The signature check is the security boundary. Sanity signs each request
 * with the shared secret (HMAC-SHA256); anyone else calling this URL gets a
 * 401, so a stranger can't force every page to re-render on demand.
 *
 * Status codes tell Sanity what happened: 2xx is done; 4xx means "don't
 * bother retrying, the request itself is wrong"; 5xx means "our fault, retry
 * later", which is right for a missing secret that someone can still fix.
 */
export async function handleRevalidateWebhook(
  request: NextRequest,
  { secret, revalidate, waitForConsistency = true }: RevalidateWebhookOptions,
): Promise<Response> {
  if (!secret) {
    console.error(
      "[revalidate] SANITY_REVALIDATE_SECRET is not set, so publishes can't refresh the cache.",
    );
    return Response.json({ message: "Revalidation is not configured" }, { status: 500 });
  }

  let parsed: ParsedBody<RevalidateWebhookBody>;
  try {
    // Waits ~3s when the signature is valid, so pages re-rendered right after
    // this read the new content, not a CDN copy from before the publish.
    parsed = await parseBody<RevalidateWebhookBody>(request, secret, waitForConsistency);
  } catch {
    return Response.json({ message: "Body is not valid JSON" }, { status: 400 });
  }

  // null means no signature header at all; only `true` is a pass.
  if (parsed.isValidSignature !== true) {
    return Response.json({ message: "Invalid signature" }, { status: 401 });
  }

  const type = parsed.body?._type;
  if (!type) {
    return Response.json({ message: "Body has no _type" }, { status: 400 });
  }

  revalidate(SANITY_CONTENT_TAG);
  return Response.json({ revalidated: true, type, id: parsed.body?._id ?? null });
}
