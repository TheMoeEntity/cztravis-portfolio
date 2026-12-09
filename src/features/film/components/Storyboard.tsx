import { Caption } from "@/components/ui/Caption";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { MediaFrame } from "@/components/ui/MediaFrame";
import type { StoryboardProps } from "@/features/film/types";

/**
 * Storyboard frames in a row of three, 16:9, on the film pages' dark
 * surface. Used on the film page ("Process · Storyboard") and in the Home
 * film band ("Storyboard"), which differ only in title and width: the band
 * puts it in a narrower column, and the grid scales to fit.
 */
export function Storyboard({ title, frames }: StoryboardProps) {
  return (
    <section className="flex flex-col gap-8">
      <Eyebrow as="h2">{title}</Eyebrow>
      <ol className="grid gap-6 sm:grid-cols-3">
        {frames.map(({ key, image, caption }) => (
          <li key={key}>
            <figure className="flex flex-col gap-3">
              <MediaFrame
                image={image}
                ratio="16:9"
                tone="dark"
                sizes="(min-width: 1440px) 429px, (min-width: 640px) 30vw, 100vw"
              />
              {caption && (
                <figcaption>
                  <Caption parts={[caption]} />
                </figcaption>
              )}
            </figure>
          </li>
        ))}
      </ol>
    </section>
  );
}
