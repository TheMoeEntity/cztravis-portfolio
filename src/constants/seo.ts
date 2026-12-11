/*
 * Search and sharing constants, shared by the Studio (length warnings) and
 * the site (trimming), so the two can't disagree.
 */

/**
 * Where Google starts cutting text off in results (by pixel width, so these
 * are safe character counts for Latin text). The Studio warns past them;
 * the site trims derived descriptions to fit.
 */
export const SEO_LIMITS = { title: 60, description: 160 } as const;

/** Open Graph / Twitter card image size: the 1.91:1 that every platform crops to. */
export const OG_IMAGE_SIZE = { width: 1200, height: 630 } as const;

/** Paths search engines shouldn't crawl: the CMS, APIs and dev-only pages. */
export const DISALLOWED_PATHS = ["/studio", "/api/", "/dev/"] as const;

/** Site language, for <html lang>, Open Graph locale and JSON-LD. */
export const SITE_LOCALE = { lang: "en", openGraph: "en_GB" } as const;

/** Alt text of the generated share cards, per kind of page. */
export const OG_ALT = {
  site: "CZ.Travis: graphic and motion design, and films in the making",
  page: "A page from the CZ.Travis portfolio",
  project: "A side project from the CZ.Travis portfolio",
  brand: "Brand work from the CZ.Travis portfolio",
  note: "A note from the CZ.Travis portfolio",
  film: "The film CZ.Travis is making",
} as const;

/** Eyebrows on share cards for detail pages. */
export const OG_EYEBROWS = {
  /** Home and index pages: the footer already carries the name. */
  site: "Portfolio",
  project: "Side project",
  brand: "Brand work",
  film: "Film",
} as const;

/** Width of image URLs in structured data. Google wants at least 1200px wide for article images. */
export const JSON_LD_IMAGE_WIDTH = 1200;
