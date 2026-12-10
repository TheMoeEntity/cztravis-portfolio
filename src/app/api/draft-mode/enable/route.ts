import { defineEnableDraftMode } from "next-sanity/draft-mode";

import { PREVIEW_COPY } from "@/constants/copy";
import { client } from "@/lib/sanity/client";
import { getServerEnv } from "@/lib/serverEnv";

/**
 * The Presentation tool opens this to start a preview, with a secret in the
 * `sanity-preview-secret` query param. The Studio generates that secret
 * (random, 128 bits) and saves it in the dataset as a private draft
 * document, so only a request made with the token can read it. next-sanity
 * looks it up and accepts it only if it was saved within the last hour, so
 * a guessed link fails and a leaked one soon stops working. Then it sets
 * the draft-mode cookie and redirects to the page: path and query only, the
 * secret params removed, so it can't redirect to another site.
 *
 * Without a read token there is nothing to preview with: say so (503,
 * "not available") instead of failing obscurely.
 */
export async function GET(request: Request) {
  const token = getServerEnv().SANITY_API_READ_TOKEN;
  if (!token) {
    console.error("[preview] SANITY_API_READ_TOKEN is not set, so draft preview is off.");
    return new Response(PREVIEW_COPY.unavailable, { status: 503 });
  }
  const { GET: enable } = defineEnableDraftMode({
    client: client.withConfig({ token, useCdn: false }),
  });
  return enable(request);
}
