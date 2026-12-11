import type { DetailDocumentType } from "@/types/proxy";

/** Detail route prefixes and the document type each shows. Matches src/proxy.ts's matcher. */
export const DETAIL_ROUTE_PREFIXES: readonly { prefix: string; type: DetailDocumentType }[] = [
  { prefix: "/work/projects/", type: "project" },
  { prefix: "/work/brands/", type: "brand" },
  { prefix: "/notes/", type: "note" },
];

/**
 * Next's metadata file routes. The index pages' share cards live at
 * /work/brands/opengraph-image-<hash>, which the detail matcher also
 * matches, so these names are never treated as slugs. The suffix is Next's
 * one-word hash. A slug like "icon-set" also matches and simply isn't
 * checked (the page renders as before); it can never be wrongly 404'd.
 */
export const METADATA_ROUTE_NAME =
  /^(opengraph-image|twitter-image|icon|apple-icon)(-[a-z0-9]+)?(\.\w+)?$/;

/**
 * Where an unknown slug is rewritten to: a path no route matches, so Next
 * renders app/not-found.tsx with a real 404 status. The address bar keeps
 * the URL the visitor typed.
 */
export const NOT_FOUND_REWRITE_PATH = "/404";

/**
 * How long a Sanity check may take before the proxy gives up and lets the
 * page render (fail open). Sanity's CDN answers in tens of milliseconds;
 * this only bounds the bad day.
 */
export const SLUG_CHECK_TIMEOUT_MS = 1500;

/** How long a warm proxy instance trusts its list of published slugs. */
export const SLUG_LIST_TTL_MS = 60_000;
