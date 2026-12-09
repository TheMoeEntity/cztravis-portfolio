import Link from "next/link";

import { Eyebrow } from "@/components/ui/Eyebrow";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { LINK_LABELS } from "@/constants/copy";
import type { LatestNoteProps } from "@/features/notes/types";
import { joinMeta } from "@/lib/utils/textUtils";

/**
 * Notes → Latest (Figma "Latest"): the newest episode full width, then date
 * and kind beside the title, summary and "Watch". Figma's row is 1008px:
 * a 200px meta column and the 760px text block, 48px apart.
 */
export function LatestNote({ label, meta, title, summary, href, cover }: LatestNoteProps) {
  return (
    <article className="flex flex-col gap-6">
      <Eyebrow as="h2">{joinMeta(label)}</Eyebrow>
      <MediaFrame
        image={cover}
        ratio="16:9"
        label="Episode still"
        preload
        sizes="(min-width: 1440px) 1312px, 100vw"
      />
      <div className="grid gap-4 pt-2 md:max-w-252 md:grid-cols-[200fr_760fr] md:gap-12">
        <p className="text-label text-ink-muted uppercase">{meta}</p>
        <div className="flex flex-col gap-4">
          <h3 className="font-display text-display-64 leading-[1.05] tracking-[-0.01em]">
            <Link href={href} className="hover:underline">
              {title}
            </Link>
          </h3>
          <p className="text-body text-ink-muted">{summary}</p>
          <Link href={href} className="self-start text-ui underline-offset-4 hover:underline">
            {LINK_LABELS.watch}
          </Link>
        </div>
      </div>
    </article>
  );
}
