import { type NextRequest, NextResponse } from "next/server";

import { NOT_FOUND_REWRITE_PATH, SLUG_CHECK_TIMEOUT_MS, SLUG_LIST_TTL_MS } from "@/constants/proxy";
import { clientEnv } from "@/lib/env";
import { createSanityQueryFetcher } from "@/lib/proxy/sanityQuery";
import { createSlugChecker } from "@/lib/proxy/slugChecker";
import { detailRouteOf } from "@/lib/utils/routeUtils";

/*
 * A real 404 status for detail URLs whose slug doesn't exist.
 *
 * Why this exists: with Cache Components a page streams. The 200 status and
 * the static shell are sent before the slug's data is read, so when the
 * page calls notFound() the status can't change any more; Next only adds a
 * noindex tag. Search engines see a "soft 404". The Next 16 docs' answer is
 * to decide before rendering, which is what Proxy is for.
 *
 * Draft mode (the Studio's preview) is skipped by the matcher: a draft that
 * was never published has no published slug, but must still preview.
 */
const checkSlug = createSlugChecker({
  fetchQuery: createSanityQueryFetcher({
    projectId: clientEnv.NEXT_PUBLIC_SANITY_PROJECT_ID,
    dataset: clientEnv.NEXT_PUBLIC_SANITY_DATASET,
    timeoutMs: SLUG_CHECK_TIMEOUT_MS,
  }),
  ttlMs: SLUG_LIST_TTL_MS,
  onError: (error) => console.warn("[proxy] slug check failed open:", error),
});

export async function proxy(request: NextRequest) {
  const route = detailRouteOf(request.nextUrl.pathname);
  if (!route || (await checkSlug(route)) !== "missing") return NextResponse.next();
  return NextResponse.rewrite(new URL(NOT_FOUND_REWRITE_PATH, request.url));
}

// Matcher values must be literals: Next reads them at build time.
export const config = {
  matcher: [
    { source: "/work/projects/:slug", missing: [{ type: "cookie", key: "__prerender_bypass" }] },
    { source: "/work/brands/:slug", missing: [{ type: "cookie", key: "__prerender_bypass" }] },
    { source: "/notes/:slug", missing: [{ type: "cookie", key: "__prerender_bypass" }] },
  ],
};
