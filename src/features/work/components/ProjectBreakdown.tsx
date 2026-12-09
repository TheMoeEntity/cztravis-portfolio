import { Container } from "@/components/layout/Container";
import { LoopVideo } from "@/components/shared/video/LoopVideo";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SECTION_LABELS } from "@/constants/copy";
import type { ProjectBreakdownProps } from "@/features/work/types";

/**
 * Motion project → Breakdown: up to three short loops, each showing one
 * technique or layer. Laid out like the graphic template's Process row, so
 * both project types share a rhythm. Each loop plays only while on screen.
 */
export function ProjectBreakdown({ clips }: ProjectBreakdownProps) {
  if (clips.length === 0) return null;
  return (
    <section className="pt-section">
      <Container className="flex flex-col gap-8">
        <Eyebrow as="h2">{SECTION_LABELS.breakdown}</Eyebrow>
        <ul className="grid gap-6 md:grid-cols-3">
          {clips.map(({ key, label, url, mimeType, poster }) => (
            <li key={key}>
              <LoopVideo url={url} mimeType={mimeType} poster={poster} label={label} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
