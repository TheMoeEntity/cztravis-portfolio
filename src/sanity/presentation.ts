import {
  defineDocuments,
  defineLocations,
  type PresentationPluginOptions,
} from "sanity/presentation";

import { DRAFT_MODE_ENABLE_PATH } from "@/constants/sanity";
import { ROUTES } from "@/constants/routes";
import { brandHref, noteHref, projectHref } from "@/lib/utils/routeUtils";
import type { DeliverableLocationValue, SlugLocationValue } from "@/types/sanity";

/*
 * Tells the Studio's Presentation tool how documents and pages relate, in
 * both directions:
 *
 * - mainDocuments: open a page, and the Studio opens the document it's
 *   about (browse to /work/projects/signal-loop → that project's form).
 * - locations: open a document, and the Studio lists every page that shows
 *   it ("Used on 3 pages"), so Travis sees where an edit will land before
 *   publishing.
 *
 * Every URL comes from routeUtils/ROUTES, the same builders the site uses,
 * so a renamed route can't leave the Studio pointing at a 404.
 */

const HOME = { title: "Home", href: ROUTES.home };

const mainDocuments = defineDocuments([
  { route: ROUTES.home, type: "siteSettings" },
  { route: ROUTES.about, type: "aboutPage" },
  {
    route: ROUTES.film,
    // The film page shows the featured film, or the newest one if none is picked.
    filter: `_id == coalesce(*[_id == "siteSettings"][0].featuredFilm._ref, *[_type == "film"] | order(_createdAt desc)[0]._id)`,
  },
  {
    route: `${ROUTES.sideProjects}/:slug`,
    filter: `_type == "project" && slug.current == $slug`,
  },
  { route: `${ROUTES.brandWork}/:slug`, filter: `_type == "brand" && slug.current == $slug` },
  { route: `${ROUTES.notes}/:slug`, filter: `_type == "note" && slug.current == $slug` },
]);

const slugSelect = { title: "title", slug: "slug.current" };

const locations = {
  siteSettings: defineLocations({
    locations: [HOME, { title: "Film", href: ROUTES.film }],
  }),
  aboutPage: defineLocations({ locations: [{ title: "About", href: ROUTES.about }] }),
  film: defineLocations({
    select: { title: "title" },
    resolve: (value: SlugLocationValue | null) => ({
      locations: [{ title: value?.title ?? "Film", href: ROUTES.film }],
    }),
  }),
  project: defineLocations({
    select: slugSelect,
    resolve: (value: SlugLocationValue | null) =>
      value?.slug
        ? {
            locations: [
              { title: value.title ?? "Project", href: projectHref(value.slug) },
              { title: "Work", href: ROUTES.work },
              HOME,
            ],
          }
        : null,
  }),
  brand: defineLocations({
    select: { title: "name", slug: "slug.current" },
    resolve: (value: SlugLocationValue | null) =>
      value?.slug
        ? {
            locations: [
              { title: value.title ?? "Brand", href: brandHref(value.slug) },
              { title: "Brand work", href: ROUTES.brandWork },
              HOME,
            ],
          }
        : null,
  }),
  // Deliverables have no page of their own: they appear on their brand's page.
  deliverable: defineLocations({
    select: { title: "title", brandName: "brand.name", brandSlug: "brand.slug.current" },
    resolve: (value: DeliverableLocationValue | null) =>
      value?.brandSlug
        ? {
            locations: [
              { title: value.brandName ?? "Brand", href: brandHref(value.brandSlug) },
              { title: "Brand work", href: ROUTES.brandWork },
            ],
          }
        : null,
  }),
  note: defineLocations({
    select: slugSelect,
    resolve: (value: SlugLocationValue | null) =>
      value?.slug
        ? {
            locations: [
              { title: value.title ?? "Note", href: noteHref(value.slug) },
              { title: "Notes", href: ROUTES.notes },
              HOME,
            ],
          }
        : null,
  }),
};

/**
 * The preview runs on this same site (the Studio lives at /studio), so the
 * origin is the Studio's own. Opening the tool calls the draft-mode route,
 * which checks the Studio's short-lived secret before turning preview on.
 */
export const presentationOptions: PresentationPluginOptions = {
  title: "Preview",
  previewUrl: { previewMode: { enable: DRAFT_MODE_ENABLE_PATH } },
  resolve: { mainDocuments, locations },
};
