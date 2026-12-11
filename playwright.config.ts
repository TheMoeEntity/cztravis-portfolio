import { defineConfig, devices } from "@playwright/test";

/*
 * End-to-end tests: real user sequences in real browsers, against a
 * production build (`pnpm build` first). Dev mode compiles each route on
 * first visit and adds dev-only overlays, so timings and markup there don't
 * match what visitors get.
 *
 * Two projects: desktop Chrome, and an iPhone profile on WebKit (Safari's
 * engine). WebKit catches most Safari-only bugs, but it isn't a real iPhone:
 * touch scrolling, the dynamic toolbar and Low Power Mode still need a device.
 *
 * E2E_BASE_URL runs the suite against a deployed site instead
 * (`E2E_BASE_URL=https://www.cztravis.com pnpm e2e e2e/seo.spec.ts`). The host
 * can behave differently from `next start` (Vercel serves prerendered files
 * itself), so a deploy is only checked once it's checked where it runs.
 * Only read-only specs belong in that run: the contact spec submits a form.
 */
const PORT = Number(process.env.E2E_PORT ?? 3100);
const deployedURL = process.env.E2E_BASE_URL?.replace(/\/+$/, "");
const baseURL = deployedURL ?? `http://localhost:${PORT}`;

export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  // A stray `test.only` would silently skip the rest of the suite in CI.
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL,
    trace: "retain-on-failure",
  },
  projects: [
    { name: "desktop-chrome", use: { ...devices["Desktop Chrome"] } },
    { name: "iphone-webkit", use: { ...devices["iPhone 13"] } },
  ],
  // A deployed site needs no local server.
  webServer: deployedURL
    ? undefined
    : {
        command: `pnpm exec next start --port ${PORT}`,
        url: baseURL,
        // Locally, reuse a server you already started; CI always starts its own.
        reuseExistingServer: !process.env.CI,
        timeout: 60_000,
      },
});
