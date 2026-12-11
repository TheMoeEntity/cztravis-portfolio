import type {
  Article,
  BreadcrumbList,
  CollectionPage,
  CreativeWork,
  FAQPage,
  Graph,
  Movie,
  Person,
  ProfilePage,
  Thing,
  VideoObject,
  WebSite,
  WithContext,
} from "schema-dts";

import { SITE_LOCALE } from "@/constants/seo";
import { YOUTUBE_PUBLIC_EMBED, YOUTUBE_THUMBNAIL_HOST } from "@/constants/video";
import { toVideoSource } from "@/lib/utils/playerUtils";
import { absoluteUrl } from "@/lib/utils/routeUtils";
import { mergeKeywords } from "@/lib/utils/seoUtils";
import type {
  ArticleJsonLdInput,
  BreadcrumbInput,
  CollectionPageJsonLdInput,
  CreativeWorkJsonLdInput,
  EmbeddedVideoInput,
  FaqJsonLdInput,
  IndexPageJsonLdInput,
  MovieJsonLdInput,
  ProfilePageJsonLdInput,
  SiteIdentityInput,
  VideoJsonLdInput,
} from "@/types/seo";

/*
 * schema.org structured data (JSON-LD). Search engines and AI assistants
 * read it to know what a page IS: a person, a creative work, an article,
 * a film. It's how a page qualifies for rich results (breadcrumbs, video
 * thumbnails) and how an assistant can answer "who made X?" correctly.
 *
 * Entities link by @id instead of repeating themselves: every page says
 * "creator: #person", and the Person is described once, on every page,
 * by the site layout. Types come from schema-dts (Google's schema.org
 * types), so a misspelt property fails the typecheck.
 */

/** Stable ids for the site-wide entities: the same on every page. */
export function jsonLdIds(base: string) {
  return {
    person: `${absoluteUrl(base, "/")}#person`,
    website: `${absoluteUrl(base, "/")}#website`,
  };
}

/**
 * JSON for inside a <script> tag. JSON.stringify alone lets a "</script>"
 * in Studio text close the tag early (an XSS hole), so the characters HTML
 * cares about are escaped as \u sequences, which JSON parsers read back
 * unchanged.
 */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

/** Seconds as an ISO 8601 duration ("PT48M12S"), the format schema.org wants. */
export function isoDuration(totalSeconds: number): string {
  const seconds = Math.max(0, Math.round(totalSeconds));
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return `PT${h ? `${h}H` : ""}${m ? `${m}M` : ""}${s || (!h && !m) ? `${s}S` : ""}`;
}

/** Drops undefined, null and empty values, so the output has no "key": null noise. */
function compact<T extends object>(value: T): T {
  return Object.fromEntries(
    Object.entries(value).filter(
      ([, v]) => v !== undefined && v !== null && v !== "" && !(Array.isArray(v) && v.length === 0),
    ),
  ) as T;
}

/** The person and the website: on every page, so every page's @id links resolve. */
export function siteGraph(site: SiteIdentityInput): Graph {
  const ids = jsonLdIds(site.base);
  const home = absoluteUrl(site.base, "/");
  const person: Person = compact({
    "@type": "Person" as const,
    "@id": ids.person,
    name: site.ownerName || site.name,
    alternateName: site.ownerName ? site.name : undefined,
    url: home,
    jobTitle: site.jobTitle ?? undefined,
    description: site.description ?? undefined,
    email: site.email ? `mailto:${site.email}` : undefined,
    image: site.image ?? undefined,
    sameAs: site.socials ? [...site.socials] : undefined,
  });
  const website: WebSite = compact({
    "@type": "WebSite" as const,
    "@id": ids.website,
    url: home,
    name: site.name,
    description: site.description ?? undefined,
    inLanguage: SITE_LOCALE.lang,
    author: { "@id": ids.person },
    publisher: { "@id": ids.person },
  });
  return { "@context": "https://schema.org", "@graph": [person, website] };
}

/** A VideoObject, or undefined when Google's required fields are missing. */
export function videoObject(video: VideoJsonLdInput | null | undefined): VideoObject | undefined {
  if (!video?.thumbnailUrl || !video.uploadDate) return undefined;
  return compact({
    "@type": "VideoObject" as const,
    name: video.name,
    description: video.description || video.name,
    thumbnailUrl: video.thumbnailUrl,
    uploadDate: video.uploadDate,
    embedUrl: video.embedUrl ?? undefined,
    contentUrl: video.contentUrl ?? undefined,
    duration: video.durationSeconds ? isoDuration(video.durationSeconds) : undefined,
  });
}

/**
 * A page's YouTube embed as VideoObject input: YouTube's public embed URL,
 * and the page's own poster as the thumbnail (YouTube's when there isn't one).
 * Null when there's no YouTube video.
 */
export function youTubeVideo(input: EmbeddedVideoInput): VideoJsonLdInput | null {
  const source = toVideoSource(input.embed);
  if (source?.provider !== "youtube") return null;
  return {
    name: input.name,
    description: input.description,
    thumbnailUrl: input.posterUrl || `${YOUTUBE_THUMBNAIL_HOST}/${source.id}/hqdefault.jpg`,
    uploadDate: input.uploadDate,
    embedUrl: `${YOUTUBE_PUBLIC_EMBED}/${source.id}`,
    durationSeconds: input.durationSeconds,
  };
}

/** A side project: a creative work by the site owner. */
export function creativeWorkJsonLd(input: CreativeWorkJsonLdInput): WithContext<CreativeWork> {
  const ids = jsonLdIds(input.base);
  const url = absoluteUrl(input.base, input.path);
  const keywords = mergeKeywords(input.keywords);
  return {
    "@context": "https://schema.org",
    ...compact({
      "@type": "CreativeWork" as const,
      "@id": `${url}#work`,
      url,
      name: input.name,
      description: input.description ?? undefined,
      image: input.image ?? undefined,
      dateCreated: input.dateCreated ? String(input.dateCreated) : undefined,
      genre: input.genre ?? undefined,
      keywords: keywords.length > 0 ? keywords.join(", ") : undefined,
      inLanguage: SITE_LOCALE.lang,
      creator: { "@id": ids.person },
      isPartOf: { "@id": ids.website },
      video: videoObject(input.video),
    }),
  };
}

/** A note: an article, with its video when it's an episode. */
export function articleJsonLd(input: ArticleJsonLdInput): WithContext<Article> {
  const ids = jsonLdIds(input.base);
  const url = absoluteUrl(input.base, input.path);
  return {
    "@context": "https://schema.org",
    ...compact({
      "@type": "Article" as const,
      "@id": `${url}#article`,
      url,
      mainEntityOfPage: url,
      headline: input.name,
      description: input.description ?? undefined,
      image: input.image ?? undefined,
      datePublished: input.datePublished ?? undefined,
      dateModified: input.dateModified ?? input.datePublished ?? undefined,
      articleSection: input.section ?? undefined,
      inLanguage: SITE_LOCALE.lang,
      author: input.authorName
        ? { "@type": "Person" as const, name: input.authorName }
        : { "@id": ids.person },
      publisher: { "@id": ids.person },
      isPartOf: { "@id": ids.website },
      video: videoObject(input.video),
    }),
  };
}

/** The film in development. */
export function movieJsonLd(input: MovieJsonLdInput): WithContext<Movie> {
  const ids = jsonLdIds(input.base);
  const url = absoluteUrl(input.base, input.path);
  return {
    "@context": "https://schema.org",
    ...compact({
      "@type": "Movie" as const,
      "@id": `${url}#movie`,
      url,
      name: input.name,
      description: input.description ?? undefined,
      image: input.image ?? undefined,
      dateCreated: input.dateCreated ? String(input.dateCreated) : undefined,
      genre: input.genre ?? undefined,
      creativeWorkStatus: input.status ?? undefined,
      director: input.director
        ? { "@type": "Person" as const, name: input.director }
        : { "@id": ids.person },
      creator: { "@id": ids.person },
      inLanguage: SITE_LOCALE.lang,
      trailer: videoObject(input.trailer),
    }),
  };
}

/** A page listing work: the Work index, a brand's page, Notes. */
export function collectionPageJsonLd(
  input: CollectionPageJsonLdInput,
): WithContext<CollectionPage> {
  const ids = jsonLdIds(input.base);
  const url = absoluteUrl(input.base, input.path);
  return {
    "@context": "https://schema.org",
    ...compact({
      "@type": "CollectionPage" as const,
      "@id": url,
      url,
      name: input.name,
      description: input.description ?? undefined,
      image: input.image ?? undefined,
      dateModified: input.dateModified ?? undefined,
      inLanguage: SITE_LOCALE.lang,
      about: input.aboutOrganization
        ? { "@type": "Organization" as const, name: input.aboutOrganization }
        : undefined,
      creator: { "@id": ids.person },
      isPartOf: { "@id": ids.website },
    }),
  };
}

/** About: a profile page whose subject is the site's person. */
export function profilePageJsonLd(input: ProfilePageJsonLdInput): WithContext<ProfilePage> {
  const ids = jsonLdIds(input.base);
  const url = absoluteUrl(input.base, input.path);
  return {
    "@context": "https://schema.org",
    ...compact({
      "@type": "ProfilePage" as const,
      "@id": url,
      url,
      name: input.name,
      description: input.description ?? undefined,
      image: input.image ?? undefined,
      dateModified: input.dateModified ?? undefined,
      mainEntity: { "@id": ids.person },
      isPartOf: { "@id": ids.website },
    }),
  };
}

/** Home › Work › Side projects › Signal Loop, as Google's breadcrumb rich result reads it. */
export function breadcrumbJsonLd(
  base: string,
  items: readonly BreadcrumbInput[],
): WithContext<BreadcrumbList> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem" as const,
      position: index + 1,
      name: item.name,
      item: absoluteUrl(base, item.path),
    })),
  };
}

/**
 * Questions and answers as FAQPage data. Google shows FAQ rich results only
 * for government and health sites now, but assistants still read it, and
 * it's the page's real content. Null when there are none.
 */
export function faqPageJsonLd(
  base: string,
  path: string,
  faqs: readonly FaqJsonLdInput[],
): WithContext<FAQPage> | null {
  if (faqs.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${absoluteUrl(base, path)}#faq`,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question" as const,
      name: faq.question,
      acceptedAnswer: { "@type": "Answer" as const, text: faq.answer },
    })),
  };
}

/** True when a credited name is the site's own person (brand or real name), so it links instead. */
export function isSiteOwner(
  name: string | null | undefined,
  siteNames: readonly (string | null | undefined)[],
): boolean {
  const normalise = (value: string) => value.trim().toLowerCase();
  return !name || siteNames.some((siteName) => siteName && normalise(siteName) === normalise(name));
}

/** An index page's structured data: a collection page, and its breadcrumbs. */
export function indexPageJsonLd({
  base,
  trail,
  description,
  dateModified,
}: IndexPageJsonLdInput): Thing[] {
  const page = trail.at(-1);
  if (!page) return [];
  return [
    collectionPageJsonLd({ base, path: page.path, name: page.name, description, dateModified }),
    breadcrumbJsonLd(base, trail),
  ];
}
