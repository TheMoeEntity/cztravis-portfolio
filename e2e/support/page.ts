import { expect, type Page } from "@playwright/test";

/**
 * Waits until the page is really there: its h1 visible and web fonts applied.
 *
 * Why not just the `load` event: most pages render their content inside a
 * Suspense boundary. It arrives in the same HTML response but parked in a
 * `<div hidden>`, and React moves it into place with a small script, batching
 * reveals, so it can land just AFTER `load`. Checking then would see only
 * the skeleton: axe would audit the wrong thing and pass. Every route has
 * exactly one h1, inside that content, so a visible h1 means it's revealed.
 *
 * Not "networkidle" either: the live-content connection to Sanity stays
 * open, so the network never goes idle.
 */
export async function settle(page: Page): Promise<void> {
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
}
