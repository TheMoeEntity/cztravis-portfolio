import { ROUTES } from "@/constants/routes";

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
