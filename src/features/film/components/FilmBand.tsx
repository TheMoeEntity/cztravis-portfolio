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
 */
export function FilmBand({ title, meta, logline, href, still, poster, storyboard }: FilmBandProps) {
  return (
    <section className="mt-section bg-surface py-30">
      <Container className="flex flex-col gap-10">
        <Eyebrow as="h2">{SECTION_LABELS.film}</Eyebrow>
        <div className="flex flex-col gap-20">
          <div className="relative">
            <MediaFrame image={still} ratio="16:9" tone="dark" sizes="(min-width: 1440px) 1312px, 100vw" />
            <div className="absolute inset-x-0 bottom-0 flex flex-col gap-4 p-6 md:p-12">
              <Caption parts={meta} />
              <DisplayHeading as="h3" size={144}>
                <Link href={href}>{title}</Link>
              </DisplayHeading>
            </div>
          </div>
          <div className="grid gap-12 md:grid-cols-[240fr_1024fr]">
            <figure className="flex max-w-60 flex-col gap-3">
              <MediaFrame
                image={poster}
                ratio="2:3"
                tone="dark"
                label="Poster"
                sizes="240px"
              />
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
