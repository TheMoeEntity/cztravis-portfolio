import { Container } from "@/components/layout/Container";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { MediaFrame } from "@/components/ui/MediaFrame";
import type { HomeHeroProps } from "@/features/home/types";

/**
 * The Home hero: the headline bottom-left, a 4:5 poster bottom-right, in a
 * 720px band (Figma). The poster is the page's largest image, so it preloads.
 */
export function HomeHero({ headline, subline, image }: HomeHeroProps) {
  return (
    <section>
      <Container className="flex flex-col gap-12 pt-16 pb-16 md:min-h-180 md:flex-row md:items-end md:justify-between md:pt-0">
        <div className="flex max-w-190 flex-col gap-8">
          <DisplayHeading as="h1" size={120}>
            {headline}
          </DisplayHeading>
          {subline && <p className="text-body-lg leading-[1.2]">{subline}</p>}
        </div>
        <MediaFrame
          image={image}
          ratio="4:5"
          label="Hero poster"
          accent
          preload
          sizes="(min-width: 768px) 420px, 100vw"
          className="w-full shrink-0 md:w-105"
        />
      </Container>
    </section>
  );
}
