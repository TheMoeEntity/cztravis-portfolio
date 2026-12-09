import { Container } from "@/components/layout/Container";
import { MediaFrame } from "@/components/ui/MediaFrame";
import type { ProjectImagesProps } from "@/features/work/types";
import { shadeFor } from "@/lib/utils/gridUtils";

/** Project page: two 4:5 supporting images over three 1:1 detail crops, 24px apart. */
export function ProjectImages({ supporting, crops }: ProjectImagesProps) {
  return (
    <section>
      <Container className="flex flex-col gap-6">
        <div className="grid gap-6 md:grid-cols-2">
          {supporting.map(({ key, image }, i) => (
            <MediaFrame
              key={key}
              image={image}
              ratio="4:5"
              label="Supporting image"
              shade={shadeFor(i + 2)}
              sizes="(min-width: 1440px) 644px, (min-width: 768px) 50vw, 100vw"
            />
          ))}
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {crops.map(({ key, image }, i) => (
            <MediaFrame
              key={key}
              image={image}
              ratio="1:1"
              label="Detail"
              shade={shadeFor(i)}
              sizes="(min-width: 1440px) 421px, (min-width: 768px) 33vw, 100vw"
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
