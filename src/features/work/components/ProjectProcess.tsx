import { Container } from "@/components/layout/Container";
import { Caption } from "@/components/ui/Caption";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { SECTION_LABELS } from "@/constants/copy";
import type { ProjectProcessProps } from "@/features/work/types";
import { shadeFor } from "@/lib/utils/gridUtils";

/** Project page → Process: three 3:2 steps captioned "01 · Start". */
export function ProjectProcess({ steps }: ProjectProcessProps) {
  return (
    <section className="pt-section">
      <Container className="flex flex-col gap-8">
        <Eyebrow as="h2">{SECTION_LABELS.process}</Eyebrow>
        <ol className="grid gap-6 md:grid-cols-3">
          {steps.map(({ key, image, caption }, i) => (
            <li key={key}>
              <figure className="flex flex-col gap-3">
                <MediaFrame
                  image={image}
                  ratio="3:2"
                  label="Process"
                  shade={shadeFor(i + 1)}
                  sizes="(min-width: 1440px) 421px, (min-width: 768px) 33vw, 100vw"
                />
                <figcaption>
                  <Caption parts={[caption]} />
                </figcaption>
              </figure>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
