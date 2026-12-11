import { describe, expect, it } from "vitest";

import type { Graph } from "schema-dts";

import {
  articleJsonLd,
  breadcrumbJsonLd,
  creativeWorkJsonLd,
  isoDuration,
  isSiteOwner,
  jsonLdIds,
  serializeJsonLd,
  siteGraph,
  videoObject,
} from "@/lib/utils/structuredDataUtils";

const BASE = "https://cztravis.com";
const ids = jsonLdIds(BASE);

/** The graph's entities as plain objects, for assertions. */
const entities = (graph: Graph) => graph["@graph"] as unknown as Record<string, unknown>[];

describe("serializeJsonLd", () => {
  it("can't close the script tag, and still parses back to the same data", () => {
    const data = { name: "</script><script>alert(1)</script> &  " };
    const json = serializeJsonLd(data);
    expect(json).not.toContain("</script");
    expect(json).not.toContain("<");
    expect(json).not.toContain(" ");
    expect(JSON.parse(json)).toEqual(data);
  });
});

describe("isoDuration", () => {
  it("formats seconds as ISO 8601", () => {
    expect(isoDuration(2892)).toBe("PT48M12S");
    expect(isoDuration(3723)).toBe("PT1H2M3S");
    expect(isoDuration(3600)).toBe("PT1H");
    expect(isoDuration(0)).toBe("PT0S");
  });
});

describe("siteGraph", () => {
  it("names the person by their real name, with the brand as alternate name", () => {
    const graph = siteGraph({
      base: BASE,
      name: "CZ.Travis",
      ownerName: "Travis Example",
      email: "hello@example.com",
      socials: ["https://instagram.com/example"],
    });
    const [person, website] = entities(graph);
    expect(person).toMatchObject({
      "@type": "Person",
      "@id": ids.person,
      name: "Travis Example",
      alternateName: "CZ.Travis",
      email: "mailto:hello@example.com",
      sameAs: ["https://instagram.com/example"],
    });
    expect(website).toMatchObject({ "@type": "WebSite", author: { "@id": ids.person } });
  });

  it("uses the brand name and leaves out empty fields when no real name is set", () => {
    const [person] = entities(siteGraph({ base: BASE, name: "CZ.Travis", ownerName: null }));
    expect(person?.name).toBe("CZ.Travis");
    expect(person).not.toHaveProperty("alternateName");
    expect(person).not.toHaveProperty("email");
  });
});

describe("videoObject", () => {
  it("is left out without the fields Google requires", () => {
    expect(videoObject({ name: "Trailer", uploadDate: "2026-01-01" })).toBeUndefined();
    expect(
      videoObject({ name: "Trailer", thumbnailUrl: "https://i.ytimg.com/a.jpg" }),
    ).toBeUndefined();
  });

  it("falls back to the name for a missing description and adds the duration", () => {
    expect(
      videoObject({
        name: "Trailer",
        thumbnailUrl: "https://i.ytimg.com/a.jpg",
        uploadDate: "2026-01-01",
        durationSeconds: 90,
      }),
    ).toMatchObject({ description: "Trailer", duration: "PT1M30S" });
  });
});

describe("page entities", () => {
  it("credits the site's person on a creative work and joins keywords", () => {
    const work = creativeWorkJsonLd({
      base: BASE,
      path: "/work/projects/a",
      name: "A",
      keywords: ["Motion", null, "motion", "Poster"],
    });
    expect(work).toMatchObject({
      "@type": "CreativeWork",
      url: `${BASE}/work/projects/a`,
      creator: { "@id": ids.person },
      keywords: "Motion, Poster",
    });
    expect(work).not.toHaveProperty("video");
  });

  it("credits a guest author by name and the site's person otherwise", () => {
    const base = { base: BASE, path: "/notes/a", name: "A" };
    expect(articleJsonLd({ ...base, authorName: "Guest" }).author).toEqual({
      "@type": "Person",
      name: "Guest",
    });
    expect(articleJsonLd(base).author).toEqual({ "@id": ids.person });
  });

  it("numbers breadcrumbs from 1 with absolute URLs", () => {
    expect(
      breadcrumbJsonLd(BASE, [
        { name: "Work", path: "/work" },
        { name: "A", path: "/work/projects/a" },
      ]).itemListElement,
    ).toEqual([
      { "@type": "ListItem", position: 1, name: "Work", item: `${BASE}/work` },
      { "@type": "ListItem", position: 2, name: "A", item: `${BASE}/work/projects/a` },
    ]);
  });
});

describe("isSiteOwner", () => {
  it("matches the site's names regardless of case, and treats no name as the owner", () => {
    expect(isSiteOwner("cz.travis", ["CZ.Travis", null])).toBe(true);
    expect(isSiteOwner(null, ["CZ.Travis"])).toBe(true);
    expect(isSiteOwner("A Guest", ["CZ.Travis", "Travis Example"])).toBe(false);
  });
});
