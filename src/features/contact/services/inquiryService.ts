import "server-only";

import { createHash, randomUUID } from "node:crypto";

import type { SanityClient } from "next-sanity";

import { INQUIRY_ID_PREFIX, RATE_LIMIT } from "@/constants/contact";
import type { InquiryInput } from "@/features/contact/types";

/** A salted SHA-256 of the visitor's IP: enough to count, useless to anyone who reads it. */
export function hashIp(ip: string, salt: string): string {
  return createHash("sha256").update(`${salt}:${ip}`).digest("hex");
}

/** True when this visitor has already sent the maximum within the window. */
export async function isRateLimited(
  client: SanityClient,
  ipHash: string,
  now: Date,
): Promise<boolean> {
  const since = new Date(now.getTime() - RATE_LIMIT.windowMinutes * 60_000).toISOString();
  const recent = await client.fetch<number>(
    `count(*[_type == "inquiry" && ipHash == $ipHash && submittedAt > $since])`,
    { ipHash, since },
  );
  return recent >= RATE_LIMIT.max;
}

/**
 * Saves the inquiry on a private path ("inquiry.<uuid>"), so it can't be read
 * without a token even though the dataset is public. Returns its id.
 */
export async function saveInquiry(client: SanityClient, inquiry: InquiryInput): Promise<string> {
  const _id = `${INQUIRY_ID_PREFIX}${randomUUID()}`;
  await client.create({ _id, _type: "inquiry", status: "new", ...inquiry });
  return _id;
}

/** Records that the notification went out, so the Studio shows it. */
export async function markEmailed(client: SanityClient, id: string, at: Date): Promise<void> {
  await client.patch(id).set({ emailedAt: at.toISOString() }).commit();
}
