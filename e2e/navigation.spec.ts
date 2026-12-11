import { expect, test, type Page } from "@playwright/test";

import { MENU_LABELS, NAV_LABELS, WORK_TAB_LABELS } from "@/constants/copy";
import { DISCIPLINES } from "@/constants/content";
import { ROUTES } from "@/constants/routes";

/*
 * Nav → Work → Side projects → filter → a project → the next project → back.
 * One continuous visit, the way a person browses, so state carried between
 * pages (client navigation, scroll, the active nav item) is part of the test.
 */

/** Opens the Work page from the header: the inline nav, or the menu on phones. */
async function openWorkFromHeader(page: Page, isMobile: boolean) {
  if (isMobile) {
    await page.getByRole("button", { name: MENU_LABELS.open }).click();
    const menu = page.getByRole("dialog", { name: MENU_LABELS.dialog });
    await menu.getByRole("link", { name: "Work", exact: true }).click();
    await expect(menu).toBeHidden();
  } else {
    await page
      .getByRole("navigation", { name: "Main" })
      .getByRole("link", { name: "Work", exact: true })
      .click();
  }
  await expect(page).toHaveURL(ROUTES.work);
}

const projectCards = (page: Page) => page.locator(`main a[href^="${ROUTES.sideProjects}/"]`);

test("browse from the home page to a project and on to the next one", async ({
  page,
  isMobile,
}) => {
  await page.goto(ROUTES.home);
  await openWorkFromHeader(page, isMobile);

  const sections = page.getByRole("navigation", { name: NAV_LABELS.workSections });
  await sections.getByRole("link", { name: WORK_TAB_LABELS.sideProjects }).click();
  await expect(page).toHaveURL(ROUTES.sideProjects);
  const allCount = await projectCards(page).count();
  expect(allCount, "there are side projects to browse").toBeGreaterThan(0);

  // Filter by a discipline. The filter is a link (shareable URL) and marks
  // itself current; the grid shows a subset of the projects.
  const discipline = DISCIPLINES.find(({ value }) => value === "motion") ?? DISCIPLINES[0];
  const filters = page.getByRole("navigation", { name: NAV_LABELS.sideProjectFilter });
  const filter = filters.getByRole("link", { name: discipline.title, exact: true });
  await filter.click();
  await expect(page).toHaveURL(`${ROUTES.sideProjects}?type=${discipline.value}`);
  await expect(filter).toHaveAttribute("aria-current", "true");
  const filteredCount = await projectCards(page).count();
  expect(filteredCount).toBeGreaterThan(0);
  expect(filteredCount).toBeLessThanOrEqual(allCount);

  // Open the first project in the filtered grid.
  const firstHref = await projectCards(page).first().getAttribute("href");
  await projectCards(page).first().click();
  await expect(page).toHaveURL(firstHref ?? "");
  const firstTitle = await page.getByRole("heading", { level: 1 }).textContent();

  // "Next project" in the footer goes to a different project.
  const next = page.locator(`footer a[href^="${ROUTES.sideProjects}/"]`);
  await expect(next).toHaveCount(1);
  const nextHref = await next.getAttribute("href");
  expect(nextHref).not.toBe(firstHref);
  await next.click();
  await expect(page).toHaveURL(nextHref ?? "");
  await expect(page.getByRole("heading", { level: 1 })).not.toHaveText(firstTitle ?? "");

  // The back button returns to the first project.
  await page.goBack();
  await expect(page).toHaveURL(firstHref ?? "");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(firstTitle ?? "");
});
