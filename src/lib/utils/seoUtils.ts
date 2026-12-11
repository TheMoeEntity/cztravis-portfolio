import type { Metadata } from "next";

import { SITE_NAME } from "@/constants/site";
import { SEO_LIMITS, SITE_LOCALE } from "@/constants/seo";
import type { PageSeoInput } from "@/types/seo";

/** At most this many keywords: past a handful, a keyword list only dilutes itself. */
const MAX_KEYWORDS = 15;

/** A sentence end this far into the limit is a better cut than a mid-sentence one. */
const MIN_SENTENCE_CUT = 70;

/**
 * Text fit for a meta description: whitespace collapsed, and anything over
 * the limit cut at the last full sentence that fits, else the last whole
 * word plus "…". Undefined for empty input, so Next omits the tag.
 */
export function metaDescription(
  text: string | null | undefined,
  limit: number = SEO_LIMITS.description,
): string | undefined {
  const clean = text?.replace(/\s+/g, " ").trim();
  if (!clean) return undefined;
  if (clean.length <= limit) return clean;

  const window = clean.slice(0, limit);
  const sentenceEnd = Math.max(
    window.lastIndexOf(". "),
    window.lastIndexOf("! "),
    window.lastIndexOf("? "),
  );
  if (sentenceEnd + 1 >= MIN_SENTENCE_CUT) return window.slice(0, sentenceEnd + 1);

  const wordEnd = window.slice(0, limit - 1).lastIndexOf(" ");
  return `${window.slice(0, wordEnd > 0 ? wordEnd : limit - 1).replace(/[\s,;:.–—-]+$/, "")}…`;
}

/** Page keywords then site keywords, trimmed, de-duplicated ignoring case, capped. */
export function mergeKeywords(
  ...lists: readonly (readonly (string | null | undefined)[] | null | undefined)[]
): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const word of lists.flatMap((list) => list ?? [])) {
    const clean = word?.replace(/\s+/g, " ").trim();
    if (!clean || seen.has(clean.toLowerCase())) continue;
    seen.add(clean.toLowerCase());
    result.push(clean);
  }
  return result.slice(0, MAX_KEYWORDS);
}

/**
 * One page's metadata: title, description, canonical URL, keywords, and the
 * Open Graph and Twitter tags link previews read. Every page builds its
 * metadata through this, so no page can forget the canonical or ship a
 * preview without a description.
 *
 * Open Graph is written out in full on purpose: Next merges metadata one
 * level deep, so a page's `openGraph` replaces the layout's entirely.
 * The share image isn't here: it comes from the nearest opengraph-image file.
 */
export function pageMetadata(input: PageSeoInput): Metadata {
  const title = input.seo?.title?.trim() || input.title;
  const description = metaDescription(input.seo?.description || input.description);
  const keywords = mergeKeywords(input.keywords, input.siteKeywords);
  const type = input.type ?? "website";

  return {
    title: input.absoluteTitle ? { absolute: title } : title,
    description,
    keywords: keywords.length > 0 ? keywords : undefined,
    alternates: { canonical: input.path },
    openGraph: {
      type,
      url: input.path,
      siteName: SITE_NAME,
      locale: SITE_LOCALE.openGraph,
      title,
      description,
      ...(type === "article"
        ? {
            publishedTime: input.publishedTime ?? undefined,
            modifiedTime: input.modifiedTime ?? undefined,
          }
        : {}),
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
