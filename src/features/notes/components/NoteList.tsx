import Link from "next/link";

import { MediaFrame } from "@/components/ui/MediaFrame";
import { shadeFor } from "@/lib/utils/gridUtils";
import { joinMeta } from "@/lib/utils/textUtils";
import type { NoteListProps, NoteRowItemProps } from "@/features/notes/types";

/** The Notes archive: one row per episode or essay, between hairlines. */
export function NoteList({ notes }: NoteListProps) {
  return (
    <ul className="border-b border-line">
      {notes.map((note, i) => (
        <li key={note.href}>
          <NoteRow {...note} index={i} />
        </li>
      ))}
    </ul>
  );
}

/**
 * Date and kind · title and summary · a 16:9 thumbnail. Figma's columns are
 * 208, 720 and 288px out of 1312 (13:45:18 as fractions), with 48px gaps. The
 * title is the link and its ::after covers the row, as in BrandList.
 */
function NoteRow({ href, date, kindLabel, title, summary, thumbnail, index }: NoteRowItemProps) {
  return (
    <article className="relative grid gap-6 border-t border-line py-10 md:grid-cols-[13fr_45fr_18fr] md:gap-12">
      <p className="text-label text-ink-muted uppercase">{joinMeta([date, kindLabel])}</p>
      <div className="flex flex-col gap-4">
        <h3 className="font-display text-display-40">
          <Link href={href} className="after:absolute after:inset-0 hover:underline">
            {title}
          </Link>
        </h3>
        {summary && <p className="text-body text-ink-muted">{summary}</p>}
      </div>
      <MediaFrame
        image={thumbnail}
        ratio="16:9"
        shade={shadeFor(index + 1)}
        sizes="(min-width: 1440px) 288px, (min-width: 768px) 20vw, 100vw"
      />
    </article>
  );
}
