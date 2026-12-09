import { SIGNATURE_HEADER_NAME, encodeSignatureHeader } from "@sanity/webhook";
import { NextRequest } from "next/server";
import { describe, expect, it, vi } from "vitest";

import { REVALIDATE_WEBHOOK_PATH, SANITY_CONTENT_TAG } from "@/constants/sanity";
import { handleRevalidateWebhook } from "@/lib/sanity/revalidateWebhook";

const SECRET = "test-secret-that-is-at-least-32-characters";
const BODY = JSON.stringify({ _id: "project-1", _type: "project" });

/** A webhook request, signed with `signWith` the way Sanity signs it, or unsigned. */
async function webhookRequest(signWith: string | null, body = BODY) {
  const headers = new Headers({ "content-type": "application/json" });
  if (signWith) {
    headers.set(SIGNATURE_HEADER_NAME, await encodeSignatureHeader(body, Date.now(), signWith));
  }
  return new NextRequest(`http://localhost${REVALIDATE_WEBHOOK_PATH}`, {
    method: "POST",
    headers,
    body,
  });
}

/**
 * Runs the handler with a spy in place of Next's revalidateTag. The secret
 * has no default on purpose: a default parameter would also replace an
 * explicit `undefined`, hiding the "not configured" case.
 */
async function run(request: NextRequest, secret: string | undefined) {
  const revalidate = vi.fn();
  const response = await handleRevalidateWebhook(request, {
    secret,
    revalidate,
    waitForConsistency: false,
  });
  return { status: response.status, json: await response.json(), revalidate };
}

describe("handleRevalidateWebhook", () => {
  it("expires the content tag for a correctly signed publish", async () => {
    const { status, json, revalidate } = await run(await webhookRequest(SECRET), SECRET);
    expect(status).toBe(200);
    expect(json).toEqual({ revalidated: true, type: "project", id: "project-1" });
    expect(revalidate).toHaveBeenCalledExactlyOnceWith(SANITY_CONTENT_TAG);
  });

  it("rejects an unsigned request without touching the cache", async () => {
    const { status, revalidate } = await run(await webhookRequest(null), SECRET);
    expect(status).toBe(401);
    expect(revalidate).not.toHaveBeenCalled();
  });

  it("rejects a request signed with the wrong secret", async () => {
    const { status, revalidate } = await run(
      await webhookRequest("someone-elses-secret-of-32-characters!!"),
      SECRET,
    );
    expect(status).toBe(401);
    expect(revalidate).not.toHaveBeenCalled();
  });

  it("rejects a body changed after signing", async () => {
    const signed = await webhookRequest(SECRET);
    const tampered = new NextRequest(signed.url, {
      method: "POST",
      headers: signed.headers,
      body: JSON.stringify({ _id: "project-1", _type: "aboutPage" }),
    });
    const { status, revalidate } = await run(tampered, SECRET);
    expect(status).toBe(401);
    expect(revalidate).not.toHaveBeenCalled();
  });

  it("returns 400 for a signed body without a _type", async () => {
    const body = JSON.stringify({ _id: "project-1" });
    const { status, revalidate } = await run(await webhookRequest(SECRET, body), SECRET);
    expect(status).toBe(400);
    expect(revalidate).not.toHaveBeenCalled();
  });

  it("returns 500 and logs when the secret isn't configured, so Sanity retries", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    const { status, revalidate } = await run(await webhookRequest(SECRET), undefined);
    expect(status).toBe(500);
    expect(log).toHaveBeenCalledOnce();
    expect(revalidate).not.toHaveBeenCalled();
    log.mockRestore();
  });
});
