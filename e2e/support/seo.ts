import type { Page } from "@playwright/test";

import type { JsonLdSummary } from "./types";

/**
 * Every JSON-LD entity on the page (graphs flattened), and the @id
 * references that point at nothing on the page. JSON.parse throws on
 * invalid JSON, which fails the test that called this.
 */
export async function readJsonLd(page: Page): Promise<JsonLdSummary> {
  const blocks = await page
    .locator('script[type="application/ld+json"]')
    .evaluateAll((scripts) => scripts.map((script) => script.textContent ?? ""));

  const entities = blocks
    .map((block) => JSON.parse(block) as unknown)
    .flatMap((data) => (Array.isArray(data) ? data : [data]))
    .flatMap((data: Record<string, unknown>) =>
      Array.isArray(data["@graph"]) ? (data["@graph"] as Record<string, unknown>[]) : [data],
    );

  const ids = new Set(entities.map((entity) => entity["@id"]).filter(Boolean));
  const references = new Set<string>();
  const walk = (value: unknown): void => {
    if (Array.isArray(value)) value.forEach(walk);
    else if (value && typeof value === "object") {
      const record = value as Record<string, unknown>;
      const keys = Object.keys(record);
      if (keys.length === 1 && typeof record["@id"] === "string") references.add(record["@id"]);
      Object.values(record).forEach(walk);
    }
  };
  walk(entities);

  return {
    types: entities.map((entity) => String(entity["@type"])),
    dangling: [...references].filter((id) => !ids.has(id)),
  };
}

/** True for a local test server (where the site URL comes from .env.local, not the host). */
export function isLocal(url: string): boolean {
  return ["localhost", "127.0.0.1", "[::1]"].includes(new URL(url).hostname);
}

/** A URL's path and query, so absolute URLs built for production can be fetched from the test server. */
export function localPath(url: string): string {
  const parsed = new URL(url);
  return `${parsed.pathname}${parsed.search}`;
}
