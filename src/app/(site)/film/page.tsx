import type { Metadata } from "next";
import { Suspense } from "react";

import { PageSkeleton } from "@/components/layout/PageSkeleton";
import { PAGE_TITLES } from "@/constants/copy";
import { FilmDetail } from "@/features/film/components/FilmDetail";
import { getFilmPage } from "@/features/film/services/filmService";
import { ROUTES } from "@/constants/routes";
import { FILM_STATUSES } from "@/constants/content";
import { getSiteSettings } from "@/lib/sanity/siteSettings";
import { optionTitle } from "@/lib/utils/collectionUtils";
import { pageMetadata } from "@/lib/utils/seoUtils";

export async function generateMetadata(): Promise<Metadata> {
  const [film, settings] = await Promise.all([getFilmPage(), getSiteSettings()]);
  return pageMetadata({
    title: film?.title ?? PAGE_TITLES.film,
    description: film?.logline,
    path: ROUTES.film,
    seo: film?.seo,
    keywords: [
      film?.format,
      film?.director,
      optionTitle(FILM_STATUSES, film?.status),
      PAGE_TITLES.film,
    ],
    siteKeywords: settings?.keywords,
  });
}

/** The film in development (the featured film, else the newest one). */
export default function FilmPage() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <FilmDetail />
    </Suspense>
  );
}
