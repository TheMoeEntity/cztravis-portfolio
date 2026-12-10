import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { LINK_LABELS } from "@/constants/copy";
import { joinMeta } from "@/lib/utils/textUtils";
import type { NotesTeaserProps } from "@/features/notes/types";

/**
 * Home → Notes teaser: the latest episode's thumbnail beside its title, from
 * 1024px. On a 768px tablet the title's column was too narrow for its
 * display size (five lines, one word each), so below 1024 it stacks.
 */
export function NotesTeaser({ label, title, summary, href, thumbnail }: NotesTeaserProps) {
  return (
    <section className="py-section">
      <Container className="grid items-center gap-10 lg:grid-cols-[728fr_520fr] lg:gap-16">
        <MediaFrame
          image={thumbnail}
          ratio="16:9"
          label="Episode thumbnail"
          sizes="(min-width: 1440px) 728px, (min-width: 768px) 55vw, 100vw"
        />
        <div className="flex flex-col gap-6">
          <Eyebrow as="h2">{joinMeta(label)}</Eyebrow>
          <DisplayHeading as="h3" size={56}>
            {title}
          </DisplayHeading>
          <p className="text-body text-ink-muted">{summary}</p>
          <Link href={href} className="self-start text-ui underline-offset-4 hover:underline">
            {LINK_LABELS.watch}
          </Link>
        </div>
      </Container>
    </section>
  );
}
