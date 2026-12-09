import type { Metadata } from "next";
import { Suspense } from "react";

import { PageSkeleton } from "@/components/layout/PageSkeleton";
import { PAGE_TITLES } from "@/constants/copy";
import { FilmDetail } from "@/features/film/components/FilmDetail";
import { getFilmPage } from "@/features/film/services/filmService";

export async function generateMetadata(): Promise<Metadata> {
  const film = await getFilmPage();
  return {
    title: film?.title ?? PAGE_TITLES.film,
    description: film?.logline ?? undefined,
  };
}

/** The film in development (the featured film, else the newest one). */
export default function FilmPage() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <FilmDetail />
    </Suspense>
  );
}
