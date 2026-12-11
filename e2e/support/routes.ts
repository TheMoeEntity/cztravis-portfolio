import type { Page } from "@playwright/test";

import { ROUTES } from "@/constants/routes";

import { settle } from "./page";
import type { AuditRoute } from "./types";

/*
 * Detail pages are found by following links from their index pages instead
 * of hard-coding slugs, so the tests keep working when the sample content is
 * replaced with real work.
 */

/** Every fixed page, plus a URL that doesn't exist (the 404 page). */
export const FIXED_ROUTES: readonly AuditRoute[] = [
  ...Object.entries(ROUTES).map(([name, path]) => ({ name, path })),
  { name: "not found", path: "/this-page-does-not-exist" },
];

/** Hrefs of links under `main` that start with `prefix` (e.g. "/notes/"), in page order. */
export async function linksUnder(page: Page, indexPath: string, prefix: string): Promise<string[]> {
  await page.goto(indexPath);
  await settle(page);
  const hrefs = await page
    .locator(`main a[href^="${prefix}"]`)
    .evaluateAll((links) => links.map((link) => link.getAttribute("href") ?? ""));
  return [...new Set(hrefs.filter((href) => href.length > prefix.length && !href.includes("?")))];
}

/** The first brand, side project and note: one page of each detail template. */
export async function detailRoutes(page: Page): Promise<AuditRoute[]> {
  const routes: AuditRoute[] = [];
  for (const [name, index] of [
    ["brand", ROUTES.brandWork],
    ["project", ROUTES.sideProjects],
    ["note", ROUTES.notes],
  ] as const) {
    const [first] = await linksUnder(page, index, `${index}/`);
    if (first) routes.push({ name, path: first });
  }
  return routes;
}
