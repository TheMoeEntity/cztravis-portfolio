import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { Caption } from "@/components/ui/Caption";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { LINK_LABELS, SECTION_LABELS } from "@/constants/copy";
import { Storyboard } from "@/features/film/components/Storyboard";
import type { FilmBandProps } from "@/features/film/types";

/**
 * Home → the film band, on the darker surface: a 16:9 still with the title
 * set over it, then a rail with the poster, storyboard and logline.
 *
 * The title sits over the still only from 768px. On a phone the still is
 * ~160px tall but the title wraps to four 56px lines, so it rose out of the
 * top of the image and covered the "Film" label; below 768 it goes under
 * the still instead.
 *
 * From 768px the still and the title share one grid cell (both in row 1,
 * column 1) instead of the title being absolutely positioned. An absolute
 * box can't make its parent grow, so a long title escaped upward; in a grid
 * cell the row grows to fit the taller of the two, and `h-full` stretches
 * the still to match (the image crops, it doesn't distort).
 */
export function FilmBand({ title, meta, logline, href, still, poster, storyboard }: FilmBandProps) {
  return (
    <section className="bg-surface py-30">
      <Container className="flex flex-col gap-10">
        <Eyebrow as="h2">{SECTION_LABELS.film}</Eyebrow>
        <div className="flex flex-col gap-20">
          <div className="flex flex-col gap-6 md:grid md:gap-0">
            <MediaFrame
              image={still}
              ratio="16:9"
              tone="dark"
              sizes="(min-width: 1440px) 1312px, 100vw"
              className="md:col-start-1 md:row-start-1 md:h-full"
            />
            <div className="flex flex-col gap-4 md:col-start-1 md:row-start-1 md:self-end md:p-12">
              <Caption parts={meta} />
              <DisplayHeading as="h3" size={144}>
                <Link href={href}>{title}</Link>
              </DisplayHeading>
            </div>
          </div>
          <div className="grid gap-12 md:grid-cols-[240fr_1024fr]">
            <figure className="flex max-w-60 flex-col gap-3">
              <MediaFrame image={poster} ratio="2:3" tone="dark" label="Poster" sizes="240px" />
              <figcaption className="flex flex-col gap-3">
                <span className="text-ui">{title}</span>
                <Caption parts={meta} />
              </figcaption>
            </figure>
            <div className="flex flex-col gap-6">
              <Storyboard title={SECTION_LABELS.storyboard} frames={storyboard} />
              <p className="max-w-160 text-body text-ink-muted">{logline}</p>
              <Link href={href} className="self-start text-ui underline-offset-4 hover:underline">
                {LINK_LABELS.viewFilm}
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
