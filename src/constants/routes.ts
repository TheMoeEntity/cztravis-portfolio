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
