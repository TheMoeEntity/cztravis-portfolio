import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

import { MENU_LABELS } from "@/constants/copy";

import { settle } from "./support/page";
import { FIXED_ROUTES, detailRoutes } from "./support/routes";

/*
 * axe on every route, in both projects (desktop and iPhone widths render
 * different navigation). axe finds the problems a machine can prove, about a
 * third of WCAG: contrast, names, labels, roles, landmarks. Keyboard order,
 * focus handling and whether the words make sense are covered by the
 * sequence tests and by hand.
 */
const WCAG_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

async function expectNoViolations(page: Page) {
  await settle(page);
  const { violations } = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();
  // Map to a short summary so a failure reads as a list of fixes, not a dump.
  const summary = violations.map(({ id, impact, help, nodes }) => ({
    id,
    impact,
    help,
    targets: nodes.map((node) => node.target.join(" ")),
  }));
  expect(summary).toEqual([]);
}

for (const route of FIXED_ROUTES) {
  test(`${route.name} (${route.path}) has no axe violations`, async ({ page }) => {
    await page.goto(route.path);
    await expectNoViolations(page);
  });
}

test("detail pages have no axe violations", async ({ page }) => {
  const routes = await detailRoutes(page);
  expect(routes.length, "found a brand, project and note to audit").toBe(3);
  for (const route of routes) {
    await test.step(`${route.name} (${route.path})`, async () => {
      await page.goto(route.path);
      await expectNoViolations(page);
    });
  }
});

test("the open mobile menu has no axe violations", async ({ page, isMobile }) => {
  test.skip(!isMobile, "The menu button only shows on narrow screens.");
  await page.goto("/");
  await page.getByRole("button", { name: MENU_LABELS.open }).click();
  await expect(page.getByRole("dialog", { name: MENU_LABELS.dialog })).toBeVisible();
  await expectNoViolations(page);
});
