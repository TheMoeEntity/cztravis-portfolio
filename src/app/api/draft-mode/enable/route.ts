import { defineEnableDraftMode } from "next-sanity/draft-mode";

import { PREVIEW_COPY } from "@/constants/copy";
import { client } from "@/lib/sanity/client";
import { getServerEnv } from "@/lib/serverEnv";

/**
 * The Presentation tool opens this to start a preview. next-sanity checks
 * the one-time secret the Studio just wrote to the dataset (readable only
 * with the token), so a guessed or copied link can't turn on draft mode.
 * Then it sets the draft-mode cookie and redirects to the page.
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
