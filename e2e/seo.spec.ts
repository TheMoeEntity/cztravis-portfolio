import { expect, test } from "@playwright/test";

import { NOT_FOUND_COPY } from "@/constants/copy";
import { DETAIL_ROUTE_PREFIXES } from "@/constants/proxy";
import { ROUTES } from "@/constants/routes";

import { settle } from "./support/page";
import { detailRoutes, FIXED_ROUTES } from "./support/routes";
import { isLocal, localPath, readJsonLd } from "./support/seo";
import type { AuditRoute } from "./support/types";

/*
 * What search engines and link previews see: status codes, canonical and
 * share tags, structured data, sitemap, robots.txt and llms.txt. These are
 * properties of the server's response, the same in every browser, so they
 * run once, on desktop Chrome.
 */
test.skip(
  ({ browserName }) => browserName !== "chromium",
  "Server responses; one browser is enough.",
);

/** The entity each kind of detail page must describe. */
const DETAIL_TYPES: Record<string, string> = {
  project: "CreativeWork",
  brand: "CollectionPage",
  note: "Article",
};

let details: AuditRoute[] = [];

test.beforeAll(async ({ browser }) => {
  const page = await browser.newPage();
  details = await detailRoutes(page);
  await page.close();
  expect(details.length, "test content should have a project, a brand and a note").toBe(3);
});

test("an unknown slug is a real 404 (status, not just the page), and a known one is 200", async ({
  page,
  request,
}) => {
  for (const { prefix } of DETAIL_ROUTE_PREFIXES) {
    const response = await page.goto(`${prefix}e2e-no-such-slug`);
    expect(response?.status(), prefix).toBe(404);
    await expect(page.getByRole("heading", { level: 1, name: NOT_FOUND_COPY.title })).toBeVisible();
    // The address bar keeps what the visitor typed (a rewrite, not a redirect).
    expect(new URL(page.url()).pathname).toBe(`${prefix}e2e-no-such-slug`);
  }
  for (const route of details) {
    expect((await request.get(route.path)).status(), route.path).toBe(200);
  }
});

test("every page has its canonical URL, a description and a share image that loads", async ({
  page,
  request,
  baseURL,
}) => {
  // On a deployed site the canonical must name the host that serves the page:
  // pointing at a host that redirects (apex → www) splits Google's signals.
  // Locally the site URL is whatever .env.local says, so only the path counts.
  const servingOrigin = baseURL && !isLocal(baseURL) ? new URL(baseURL).origin : null;
  const pages = [...FIXED_ROUTES.filter((route) => route.name !== "not found"), ...details];
  for (const route of pages) {
    await page.goto(route.path);
    await settle(page);

    const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
    expect(canonical && new URL(canonical).pathname, route.path).toBe(route.path);
    if (servingOrigin) {
      expect(canonical && new URL(canonical).origin, `${route.path} canonical host`).toBe(
        servingOrigin,
      );
    }
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /.{20,}/);

    const ogImage = await page.locator('meta[property="og:image"]').getAttribute("content");
    expect(ogImage, `${route.path} og:image`).toBeTruthy();
    const image = await request.get(localPath(ogImage!));
    expect(image.status(), `${route.path} og:image`).toBe(200);
    expect(image.headers()["content-type"]).toBe("image/png");
  }
});

test("structured data parses, links resolve, and each page says what it is", async ({ page }) => {
  for (const route of [...FIXED_ROUTES.filter((r) => r.name !== "not found"), ...details]) {
    await page.goto(route.path);
    await settle(page);
    const { types, dangling } = await readJsonLd(page);
    expect(types, route.path).toEqual(expect.arrayContaining(["Person", "WebSite"]));
    expect(dangling, `${route.path} has @id links to nothing`).toEqual([]);
    const expected = DETAIL_TYPES[route.name];
    if (expected)
      expect(types, route.path).toEqual(expect.arrayContaining([expected, "BreadcrumbList"]));
  }
});

test("sitemap, robots.txt and llms.txt list the site", async ({ request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const route of [ROUTES.home, ROUTES.work, ...details.map((d) => d.path)]) {
    expect(sitemap, route).toMatch(new RegExp(`<loc>[^<]*${route === "/" ? "/" : route}</loc>`));
  }

  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain("Disallow: /studio");
  expect(robots).toMatch(/Sitemap: \S+\/sitemap\.xml/);

  const llms = await request.get("/llms.txt");
  expect(llms.headers()["content-type"]).toContain("text/markdown");
  const text = await llms.text();
  expect(text.startsWith("# ")).toBe(true);
  for (const route of details) expect(text, route.path).toContain(`${route.path})`);
});
