import { expect, test } from "@playwright/test";

import { HONEYPOT_FIELD } from "@/constants/contact";
import { CONTACT_FORM_LABELS, CONTACT_MESSAGES } from "@/constants/copy";
import { ROUTES } from "@/constants/routes";

/*
 * The contact form, without ever sending a real inquiry.
 *
 * A genuine submission saves a document to Sanity and emails Travis, and an
 * e2e test runs on every push, so these tests never take that path:
 * - the first is stopped by the browser-side check before any request;
 * - the second fills the hidden honeypot, so the server action treats it as
 *   a bot and answers "sent" BEFORE touching Sanity or Resend (the early
 *   return at the top of submitInquiry; see isLikelyBot's unit tests).
 * The save-and-email path is covered by inquiryService's unit tests with a
 * fake client, and by one manual send before launch.
 */

test("an empty form explains what to fix and focuses the first field", async ({ page }) => {
  await page.goto(ROUTES.contact);
  await page.getByRole("button", { name: CONTACT_FORM_LABELS.send }).click();

  // Scoped to the form: Next's route announcer is also role="alert".
  await expect(page.locator("form").getByRole("alert")).toHaveText(CONTACT_MESSAGES.fixErrors);
  const name = page.getByLabel(CONTACT_FORM_LABELS.name);
  await expect(name).toBeFocused();
  await expect(name).toHaveAttribute("aria-invalid", "true");
  await expect(page.getByText(CONTACT_MESSAGES.nameRequired)).toBeVisible();

  // Fixing the field and resubmitting moves focus to the next problem.
  await name.fill("Ada Lovelace");
  await page.getByRole("button", { name: CONTACT_FORM_LABELS.send }).click();
  await expect(page.getByLabel(CONTACT_FORM_LABELS.email)).toBeFocused();
});

test("a filled-in form shows the sent message (bot path, nothing is saved)", async ({ page }) => {
  await page.goto(ROUTES.contact);
  await page.getByLabel(CONTACT_FORM_LABELS.name).fill("Ada Lovelace");
  await page.getByLabel(CONTACT_FORM_LABELS.email).fill("ada@example.com");
  await page.getByLabel(CONTACT_FORM_LABELS.projectType).selectOption({ index: 1 });
  await page
    .getByLabel(CONTACT_FORM_LABELS.message)
    .fill("A short test message from the end-to-end suite. Please ignore.");

  // Visitors never see this field; filling it is what marks a bot.
  await page.locator(`input[name="${HONEYPOT_FIELD}"]`).evaluate((input, value) => {
    (input as HTMLInputElement).value = value;
  }, "e2e-honeypot");

  await page.getByRole("button", { name: CONTACT_FORM_LABELS.send }).click();
  const sent = page.getByRole("status");
  await expect(sent).toContainText(CONTACT_MESSAGES.successTitle);
  await expect(sent).toBeFocused();
});
