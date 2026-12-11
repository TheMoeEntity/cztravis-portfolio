import type { MetadataRoute } from "next";

import { NOTE_KINDS } from "@/constants/content";
import { PAGE_DESCRIPTIONS, PAGE_TITLES, WORK_TAB_LABELS } from "@/constants/copy";
import { ROUTES } from "@/constants/routes";
import { SITE_NAME } from "@/constants/site";
import { optionTitle } from "@/lib/utils/collectionUtils";
import { formatShortDate } from "@/lib/utils/dateUtils";
import { absoluteUrl, brandHref, noteHref, projectHref } from "@/lib/utils/routeUtils";
import type { SiteIndex } from "@/types/seo";

type SitemapEntry = MetadataRoute.Sitemap[number];

/** The newest of some ISO timestamps (they sort as text), or undefined if there are none. */
export function latestDate(...dates: readonly (string | null | undefined)[]): string | undefined {
  return dates
    .filter((date): date is string => Boolean(date))
    .sort()
    .at(-1);
}

/**
 * sitemap.xml: every public page, with when it last changed and its lead
 * image (an image sitemap, so the work can surface in Google Images).
 * An index page changes whenever anything listed on it does.
 *
 * No `priority` or `changeFrequency`: Google ignores both. `lastModified`
 * it does use, but only while it stays honest, so it's the real edit time.
 */
export function sitemapEntries(index: SiteIndex, base: string): MetadataRoute.Sitemap {
  const entry = (path: string, lastModified?: string, image?: string | null): SitemapEntry => ({
    url: absoluteUrl(base, path),
    ...(lastModified ? { lastModified } : {}),
    ...(image ? { images: [image] } : {}),
  });

  const projects = index.projects.map((p) => entry(projectHref(p.slug), p._updatedAt, p.image));
  const brands = index.brands.map((b) =>
    entry(brandHref(b.slug), latestDate(b._updatedAt, b.latestDeliverableAt), b.image),
  );
  const notes = index.notes.map((n) => entry(noteHref(n.slug), n._updatedAt, n.image));
  const newest = (entries: readonly SitemapEntry[]) =>
    latestDate(...entries.map((e) => (typeof e.lastModified === "string" ? e.lastModified : null)));

  const settingsAt = index.settings?._updatedAt;
  return [
    entry(
      ROUTES.home,
      latestDate(settingsAt, newest([...projects, ...brands, ...notes]), index.film?._updatedAt),
    ),
    entry(ROUTES.work, latestDate(settingsAt, newest([...projects, ...brands]))),
    entry(ROUTES.brandWork, latestDate(settingsAt, newest(brands))),
    entry(ROUTES.sideProjects, latestDate(settingsAt, newest(projects))),
    entry(ROUTES.film, index.film?._updatedAt, index.film?.image),
    entry(ROUTES.notes, latestDate(settingsAt, newest(notes))),
    entry(ROUTES.about, index.about?._updatedAt, index.about?.image),
    entry(ROUTES.contact, settingsAt),
    ...projects,
    ...brands,
    ...notes,
  ];
}

/** Text safe inside a Markdown link label or list item: one line, no brackets. */
function inline(text: string | null | undefined): string {
  return (text ?? "").replace(/\s+/g, " ").replace(/[[\]]/g, "").trim();
}

/** "- [Title](url): description", the llms.txt link format. */
function linkLine(base: string, title: string, path: string, description?: string | null): string {
  const about = inline(description);
  return `- [${inline(title)}](${absoluteUrl(base, path)})${about ? `: ${about}` : ""}`;
}

/**
 * llms.txt (llmstxt.org): a plain Markdown map of the site for AI
 * assistants and the crawlers that feed them. A title, a one-line summary,
 * then each section as a list of links with descriptions. Assistants read
 * this instead of guessing from the HTML, so it's written as facts.
 */
export function llmsText(index: SiteIndex, base: string): string {
  const settings = index.settings;
  const name = inline(settings?.title) || SITE_NAME;
  const who = [inline(settings?.ownerName), inline(settings?.jobTitle)].filter(Boolean).join(", ");

  const sections: string[] = [
    `# ${name}`,
    `> ${inline(settings?.description)}`,
    [
      who ? `This is the portfolio of ${name} (${who}).` : `This is the portfolio of ${name}.`,
      settings?.email
        ? `Enquiries: ${settings.email}, or the contact form at ${absoluteUrl(base, ROUTES.contact)}.`
        : "",
    ]
      .filter(Boolean)
      .join(" "),
  ];

  const section = (heading: string, lines: readonly string[]) => {
    if (lines.length > 0) sections.push(`## ${heading}\n\n${lines.join("\n")}`);
  };

  section(
    WORK_TAB_LABELS.sideProjects,
    index.projects.map((p) => linkLine(base, p.title, projectHref(p.slug), p.description)),
  );
  section(
    WORK_TAB_LABELS.brandWork,
    index.brands.map((b) => linkLine(base, b.title, brandHref(b.slug), b.description)),
  );
  section(
    PAGE_TITLES.film,
    index.film ? [linkLine(base, index.film.title, ROUTES.film, index.film.description)] : [],
  );
  section(
    PAGE_TITLES.notes,
    index.notes.map((n) => {
      const meta = [optionTitle(NOTE_KINDS, n.kind), formatShortDate(n.date)]
        .filter(Boolean)
        .join(", ");
      return linkLine(
        base,
        n.title,
        noteHref(n.slug),
        [n.description, meta && `(${meta})`].filter(Boolean).join(" "),
      );
    }),
  );
  section(PAGE_TITLES.about, [
    linkLine(
      base,
      PAGE_TITLES.about,
      ROUTES.about,
      index.about?.description ?? PAGE_DESCRIPTIONS.about,
    ),
    linkLine(base, PAGE_TITLES.contact, ROUTES.contact, PAGE_DESCRIPTIONS.contact),
  ]);
  section("Optional", [
    linkLine(base, "Sitemap", "/sitemap.xml", "Every page, with last-changed dates."),
  ]);

  return `${sections.join("\n\n")}\n`;
}
