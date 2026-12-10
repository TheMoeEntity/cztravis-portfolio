import type { NavItem } from "@/types/ui";

/** Every public route, so no page or component hard-codes a path. */
export const ROUTES = {
  home: "/",
  work: "/work",
  brandWork: "/work/brands",
  sideProjects: "/work/projects",
  film: "/film",
  notes: "/notes",
  about: "/about",
  contact: "/contact",
} as const;

/**
 * The main navigation, in Figma's order. `segment` is the first URL segment
 * the item owns: /work, /work/brands and /work/projects/[slug] all light up
 * "Work".
 */
export const NAV_ITEMS: readonly NavItem[] = [
  { label: "Work", href: ROUTES.work, segment: "work" },
  { label: "Film", href: ROUTES.film, segment: "film" },
  { label: "Notes", href: ROUTES.notes, segment: "notes" },
  { label: "About", href: ROUTES.about, segment: "about" },
  { label: "Contact", href: ROUTES.contact, segment: "contact" },
];

/**
 * Where the header switches from the hamburger menu to inline links: 393px,
 * the `nav` breakpoint in globals.css (--breakpoint-nav). The CSS uses
 * `nav:`; this is the same breakpoint for code that must react to it
 * (closing an open menu when a phone rotates to landscape).
 */
/**
 * The header's id: "Back to top" links to it and moves focus there, so the
 * next Tab starts from the top of the page.
 */
export const SITE_TOP_ID = "site-top";

/** How far down (in screen heights) before "Back to top" appears. */
export const SCROLL_TOP_THRESHOLD_SCREENS = 1;

export const INLINE_NAV_MEDIA_QUERY = "(min-width: 24.5625rem)";

/**
 * Slug returned by generateStaticParams when a collection is empty. Cache
 * Components refuses an empty list (it needs one sample to validate the
 * route at build time), so the build gets this instead and the page answers
 * it with a 404. Real slugs replace it as soon as content exists.
 */
export const STATIC_PARAMS_PLACEHOLDER = "__placeholder__";
