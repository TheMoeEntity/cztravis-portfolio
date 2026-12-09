import { notFound } from "next/navigation";

import { Container } from "@/components/layout/Container";
import { LinkFooter } from "@/components/layout/footers/LinkFooter";
import { NextItemFooter } from "@/components/layout/footers/NextItemFooter";
import { PageHeader } from "@/components/layout/PageHeader";
import { RichText } from "@/components/shared/RichText";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { AUTHOR_PREFIX, NEXT_LABELS } from "@/constants/copy";
import { ESSAY_BODY_PLACEHOLDER } from "@/constants/placeholders";
import { ROUTES } from "@/constants/routes";
import { getNote, getNotes } from "@/features/notes/services/noteService";
import type { NoteDetailProps } from "@/features/notes/types";
import { noteHref, noteMeta } from "@/features/notes/utils/noteUtils";
import { nextInCycle } from "@/lib/utils/collectionUtils";

/**
 * A note's page: essays and behind-the-scenes posts in full. Figma has no
 * frame for it, so it follows the other detail pages: header (date and kind,
 * title, summary), a 16:9 cover, then the body in the 728px reading column
 * with the author beside it, as About's bio sits beside the portrait.
 * Episodes use this page too until Phase 4 adds the video and chapters.
 */
export async function NoteDetail({ params }: NoteDetailProps) {
  const { slug } = await params;
  const [note, notes] = await Promise.all([getNote(slug), getNotes()]);
  if (!note) notFound();

  const next = nextInCycle(notes, (n) => n._id === note._id);

  return (
    <>
      <main>
        <PageHeader
          eyebrow={noteMeta(note.date, note.kind)}
          title={note.title}
          intro={note.summary}
          size={128}
        />
        <Container>
          <MediaFrame
            image={note.cover}
            ratio="16:9"
            label="Cover"
            preload
            sizes="(min-width: 1440px) 1312px, 100vw"
          />
        </Container>
        <Container className="grid gap-8 py-30 md:grid-cols-[520fr_728fr] md:gap-16">
          <p className="text-label text-ink-muted uppercase">
            {note.author ? `${AUTHOR_PREFIX} ${note.author}` : ""}
          </p>
          {note.body && note.body.length > 0 ? (
            <RichText value={note.body} />
          ) : (
            <p className="text-body-lg">{ESSAY_BODY_PLACEHOLDER}</p>
          )}
        </Container>
      </main>
      {next?.slug ? (
        <NextItemFooter
          eyebrow={NEXT_LABELS.note}
          title={next.title}
          href={noteHref(next.slug)}
          back={{ label: NEXT_LABELS.backToNotes, href: ROUTES.notes }}
        />
      ) : (
        <LinkFooter label={NEXT_LABELS.backToNotes} href={ROUTES.notes} />
      )}
    </>
  );
}
