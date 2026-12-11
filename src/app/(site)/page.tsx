import type { Metadata } from "next";

import { CtaFooter } from "@/components/layout/footers/CtaFooter";
import { SITE_DESCRIPTION } from "@/constants/site";
import { BrandWorkSection } from "@/features/brands/components/BrandWorkSection";
import { getFeaturedBrands } from "@/features/brands/services/brandService";
import { featuredBrandRows } from "@/features/brands/utils/brandUtils";
import { FilmBand } from "@/features/film/components/FilmBand";
import { getFeaturedFilm } from "@/features/film/services/filmService";
import { toFilmBandProps } from "@/features/film/utils/filmUtils";
import { HomeHero } from "@/features/home/components/HomeHero";
import { NotesTeaser } from "@/features/notes/components/NotesTeaser";
import { getLatestEpisode } from "@/features/notes/services/noteService";
import { toNotesTeaserProps } from "@/features/notes/utils/noteUtils";
import { SelectedWork } from "@/features/work/components/SelectedWork";
import { getSelectedWork } from "@/features/work/services/workService";
import { selectedWorkItems } from "@/features/work/utils/workUtils";
import { getSiteSettings } from "@/lib/sanity/siteSettings";
import { toCtaFooterProps } from "@/lib/utils/settingsUtils";
import { pageMetadata } from "@/lib/utils/seoUtils";
import { ROUTES } from "@/constants/routes";
import { SITE_NAME } from "@/constants/site";

/** Home's title is the name and what Travis does, without the " · CZ.Travis" suffix. */
export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const name = settings?.title ?? SITE_NAME;
  return pageMetadata({
    title: settings?.jobTitle ? `${name} · ${settings.jobTitle}` : name,
    absoluteTitle: true,
    description: settings?.description ?? SITE_DESCRIPTION,
    path: ROUTES.home,
    keywords: [settings?.ownerName, settings?.jobTitle],
    siteKeywords: settings?.keywords,
    type: "profile",
  });
}

/*
 * Home. The page only combines features: each section reads its own data
 * (all cached and tagged, fetched in parallel) and the page maps it to props.
 * Every section falls back to Figma's placeholders, so Home looks deliberate
 * before any project, film or episode exists.
 */
export default async function HomePage() {
  const [settings, selected, brands, film, episode] = await Promise.all([
    getSiteSettings(),
    getSelectedWork(),
    getFeaturedBrands(),
    getFeaturedFilm(),
    getLatestEpisode(),
  ]);

  return (
    <>
      <main>
        <HomeHero
          headline={settings?.hero?.headline ?? SITE_DESCRIPTION}
          subline={settings?.hero?.subline}
          image={settings?.hero?.image}
        />
        <SelectedWork items={selectedWorkItems(selected.picked, selected.latest)} />
        <BrandWorkSection brands={featuredBrandRows(brands.picked, brands.first)} />
        <FilmBand {...toFilmBandProps(film)} />
        <NotesTeaser {...toNotesTeaserProps(episode, settings?.seriesName)} />
      </main>
      <CtaFooter {...toCtaFooterProps(settings)} />
    </>
  );
}
