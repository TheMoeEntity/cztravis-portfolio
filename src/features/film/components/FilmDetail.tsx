import { Container } from "@/components/layout/Container";
import { LinkFooter } from "@/components/layout/footers/LinkFooter";
import { VideoPlayer } from "@/components/shared/video/VideoPlayer";
import { Caption } from "@/components/ui/Caption";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { MetaList } from "@/components/ui/MetaList";
import { FOLLOW_FILM_LABEL, SECTION_LABELS } from "@/constants/copy";
import { PLACEHOLDER_TEXT } from "@/constants/placeholders";
import { Storyboard } from "@/features/film/components/Storyboard";
import { getFilmPage } from "@/features/film/services/filmService";
import { filmJsonLd, toFilmPageProps } from "@/features/film/utils/filmUtils";
import { JsonLd } from "@/components/shared/JsonLd";
import { clientEnv } from "@/lib/env";
import { getSiteSettings } from "@/lib/sanity/siteSettings";

/**
 * The film page (Figma "Film detail"), on the darker surface: title block,
 * the still (the player once there's a film or trailer to watch), credits
 * beside the director's statement, the storyboard, and a footer that leads
 * to the notes about the film.
 *
 * data-surface="film" turns the whole page, header included, to the surface
 * colour (see globals.css), as Figma draws it.
 */
export async function FilmDetail() {
  const [data, settings] = await Promise.all([getFilmPage(), getSiteSettings()]);
  const film = toFilmPageProps(data);

  return (
    <div data-surface="film">
      <main>
        {data && (
          <JsonLd
            data={filmJsonLd(data, clientEnv.NEXT_PUBLIC_SITE_URL, [
              settings?.title,
              settings?.ownerName,
            ])}
          />
        )}
        <Container className="flex flex-col gap-6 pt-30 pb-16">
          <Caption parts={film.meta} />
          <DisplayHeading as="h1" size={180}>
            {film.title}
          </DisplayHeading>
          <DisplayHeading as="p" size={28} className="max-w-240 leading-[1.4]">
            {film.logline}
          </DisplayHeading>
        </Container>
        <Container>
          {film.video ? (
            <VideoPlayer
              source={film.video}
              poster={film.still}
              title={film.title}
              tone="dark"
              preload
            />
          ) : (
            <MediaFrame
              image={film.still}
              ratio="16:9"
              tone="dark"
              label={PLACEHOLDER_TEXT.filmStill}
              preload
              sizes="(min-width: 1440px) 1312px, 100vw"
            />
          )}
        </Container>
        <Container className="grid gap-12 py-24 md:grid-cols-[404fr_844fr] md:gap-16">
          <MetaList items={film.credits} />
          <p className="max-w-211 text-body-lg">{film.statement}</p>
        </Container>
        <Container className="pt-16 pb-30">
          <Storyboard title={SECTION_LABELS.processStoryboard} frames={film.storyboard} />
        </Container>
      </main>
      <LinkFooter label={FOLLOW_FILM_LABEL} href={film.followHref} size={56} tone="dark" />
    </div>
  );
}
