import type { SITE_INDEX_QUERY_RESULT } from "@/types/sanity.generated";
import type { Graph, Thing, WithContext } from "schema-dts";
import type { VideoEmbedInput } from "@/types/video";
import type { MediaImage } from "@/types/ui";

/** A document's optional overrides, as SEO_PROJECTION returns them. */
export type SeoOverrides = {
  title: string | null;
  description: string | null;
  image: MediaImage | null;
} | null;

/** What a page knows about itself; `pageMetadata` turns it into Next's Metadata. */
export type PageSeoInput = {
  /** The page's own title; the layout's template adds " · CZ.Travis". */
  title: string;
  /** Use the title as-is, without the template (the home page). */
  absoluteTitle?: boolean;
  /** The page's intro or summary, trimmed to fit if long. */
  description?: string | null;
  /** The canonical path, without query string: "/work/projects/signal-loop". */
  path: string;
  seo?: SeoOverrides;
  /** Page-specific keywords first, then the site's. */
  keywords?: readonly (string | null | undefined)[];
  siteKeywords?: readonly string[] | null;
  type?: "website" | "article" | "profile";
  /** ISO dates, for articles. */
  publishedTime?: string | null;
  modifiedTime?: string | null;
};

/** Every public page in one object (lib/sanity/siteIndex.ts). */
export type SiteIndex = SITE_INDEX_QUERY_RESULT;

/** A YouTube embed on a page, before it becomes a VideoObject. */
export type EmbeddedVideoInput = {
  embed: VideoEmbedInput | null | undefined;
  name: string;
  description?: string | null;
  /** The page's own poster for the video; YouTube's thumbnail otherwise. */
  posterUrl?: string | null;
  uploadDate?: string | null;
  durationSeconds?: number | null;
};

/** A question and answer for FAQPage data. */
export type FaqJsonLdInput = { question: string; answer: string };

/** Props of <JsonLd />: one schema.org object or several. */
export type JsonLdProps = {
  data: Thing | WithContext<Thing> | Graph | readonly (Thing | WithContext<Thing>)[];
};

/** Who the site belongs to, for the Person and WebSite entities on every page. */
export type SiteIdentityInput = {
  base: string;
  /** The brand name, "CZ.Travis". */
  name: string;
  /** The real name, when Travis has filled it in. */
  ownerName?: string | null;
  jobTitle?: string | null;
  description?: string | null;
  email?: string | null;
  /** Profile URLs (Instagram, Behance…), Google's "sameAs" proof of identity. */
  socials?: readonly string[];
  image?: string | null;
};

/** A video on a page, for a VideoObject. Google needs name, thumbnail and upload date. */
export type VideoJsonLdInput = {
  name: string;
  description?: string | null;
  thumbnailUrl?: string | null;
  /** When it was first published here (ISO date). */
  uploadDate?: string | null;
  embedUrl?: string | null;
  contentUrl?: string | null;
  /** Seconds. */
  durationSeconds?: number | null;
};

/** Fields every page-level entity shares. */
type PageEntityInput = {
  base: string;
  path: string;
  name: string;
  description?: string | null;
  image?: string | null;
};

export type CreativeWorkJsonLdInput = PageEntityInput & {
  dateCreated?: string | number | null;
  genre?: string | null;
  keywords?: readonly (string | null | undefined)[];
  video?: VideoJsonLdInput | null;
};

export type ArticleJsonLdInput = PageEntityInput & {
  datePublished?: string | null;
  dateModified?: string | null;
  /** A guest author's name; the site owner otherwise. */
  authorName?: string | null;
  section?: string | null;
  video?: VideoJsonLdInput | null;
};

export type MovieJsonLdInput = PageEntityInput & {
  director?: string | null;
  dateCreated?: string | number | null;
  /** "In development", "Shooting"… */
  status?: string | null;
  genre?: string | null;
  trailer?: VideoJsonLdInput | null;
};

export type CollectionPageJsonLdInput = PageEntityInput & {
  /** The client a brand page is about. */
  aboutOrganization?: string | null;
  dateModified?: string | null;
};

export type ProfilePageJsonLdInput = PageEntityInput & {
  dateModified?: string | null;
};

/** One step of a breadcrumb trail. */
export type BreadcrumbInput = { name: string; path: string };

/** An index page (Work, Notes…): its trail, the last step being the page itself. */
export type IndexPageJsonLdInput = {
  base: string;
  trail: readonly BreadcrumbInput[];
  description?: string | null;
  dateModified?: string | null;
};
