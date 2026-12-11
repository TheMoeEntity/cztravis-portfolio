import { DETAIL_ROUTE_PREFIXES, METADATA_ROUTE_NAME } from "@/constants/proxy";
import { ROUTES } from "@/constants/routes";
import type { DetailRoute } from "@/types/proxy";

/*
 * URL builders for pages with a slug. Shared, not kept in each feature,
 * because several places link to the same pages: other features (the film
 * page links to notes), and the Studio's Presentation tool, which maps each
 * document to the page that shows it.
 */

/** URL of a side project's page. */
export function projectHref(slug: string): string {
  return `${ROUTES.sideProjects}/${slug}`;
}

/** URL of a brand's page. */
export function brandHref(slug: string): string {
  return `${ROUTES.brandWork}/${slug}`;
}

/** URL of a note's page. */
export function noteHref(slug: string): string {
  return `${ROUTES.notes}/${slug}`;
}

/**
 * A path that is safe to redirect to: same-site only. Anything else (a full
 * URL, "//evil.example", a backslash trick) falls back to the home page, so
 * a crafted link can't use this site to send people elsewhere.
 */
export function safeRedirectPath(value: unknown): string {
  if (typeof value !== "string" || !value.startsWith("/")) return ROUTES.home;
  if (value.startsWith("//") || value.includes("\\")) return ROUTES.home;
  return value;
}

/**
 * An absolute URL on the site, for places that can't take a path: the
 * sitemap, robots.txt, llms.txt and JSON-LD. `base` is NEXT_PUBLIC_SITE_URL.
 */
export function absoluteUrl(base: string, path: string): string {
  return new URL(path, `${base.replace(/\/+$/, "")}/`).toString();
}

/**
 * The document a detail URL names: "/notes/first-note" → note "first-note".
 * Null for anything else: deeper paths (/notes/a/opengraph-image), the
 * index pages' own share cards (/notes/opengraph-image-1ymf0s), and slugs
 * that aren't valid URL escapes.
 */
export function detailRouteOf(pathname: string): DetailRoute | null {
  for (const { prefix, type } of DETAIL_ROUTE_PREFIXES) {
    if (!pathname.startsWith(prefix)) continue;
    const raw = pathname.slice(prefix.length).replace(/\/$/, "");
    if (!raw || raw.includes("/") || METADATA_ROUTE_NAME.test(raw)) return null;
    try {
      return { type, slug: decodeURIComponent(raw) };
    } catch {
      return null;
    }
  }
  return null;
}
