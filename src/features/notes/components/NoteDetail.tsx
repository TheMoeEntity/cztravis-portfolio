import { notFound } from "next/navigation";

import { Container } from "@/components/layout/Container";
import { LinkFooter } from "@/components/layout/footers/LinkFooter";
import { NextItemFooter } from "@/components/layout/footers/NextItemFooter";
import { PageHeader } from "@/components/layout/PageHeader";
import { RichText } from "@/components/shared/RichText";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { MetaList } from "@/components/ui/MetaList";
import { AUTHOR_PREFIX, NEXT_LABELS, SECTION_LABELS } from "@/constants/copy";
import { ESSAY_BODY_PLACEHOLDER } from "@/constants/placeholders";
import { ROUTES } from "@/constants/routes";
import { EpisodePlayer } from "@/features/notes/components/EpisodePlayer";
import { GuestWork } from "@/features/notes/components/GuestWork";
import { getNote, getNotes } from "@/features/notes/services/noteService";
import type { NoteBodyProps, NoteDetailProps } from "@/features/notes/types";
import {
  episodeMeta,
  guestWorkItems,
  noteJsonLd,
  noteMeta,
} from "@/features/notes/utils/noteUtils";
import { nextInCycle } from "@/lib/utils/collectionUtils";
import { noteHref } from "@/lib/utils/routeUtils";
import { toChapterItems, toVideoSource } from "@/lib/utils/playerUtils";
import { JsonLd } from "@/components/shared/JsonLd";
import { clientEnv } from "@/lib/env";
import { getSiteSettings } from "@/lib/sanity/siteSettings";

/** The note's body, or the placeholder paragraph while it has none. */
function NoteBody({ note }: NoteBodyProps) {
  return note.body && note.body.length > 0 ? (
    <RichText value={note.body} />
  ) : (
    <p className="text-body-lg">{ESSAY_BODY_PLACEHOLDER}</p>
  );
}

/**
 * A note's page. Figma has no frame for it, so it follows the other detail
 * pages: header (date and kind, title, summary), a 16:9 cover, then the body
 * in the 728px reading column with a narrow column beside it.
 *
 * An episode with a video swaps the cover for the player (the cover becomes
 * its poster), puts the guest's details in the narrow column, and lists the
 * chapters above the notes. Essays, and episodes without a video yet, keep
 * the plain layout with the author beside the body.
 */
export async function NoteDetail({ params }: NoteDetailProps) {
  const { slug } = await params;
  const [note, notes, settings] = await Promise.all([getNote(slug), getNotes(), getSiteSettings()]);
  if (!note) notFound();

  const next = nextInCycle(notes, (n) => n._id === note._id);
  const source = note.kind === "episode" ? toVideoSource(note.video) : null;

  return (
    <>
      <main>
        <JsonLd
          data={noteJsonLd(note, clientEnv.NEXT_PUBLIC_SITE_URL, [
            settings?.title,
            settings?.ownerName,
          ])}
        />
        <PageHeader
          eyebrow={noteMeta(note.date, note.kind)}
          title={note.title}
          intro={note.summary}
          size={128}
        />
        {source ? (
          <EpisodePlayer
            source={source}
            poster={note.cover}
            title={note.title}
            chapters={toChapterItems(note.chapters)}
            aside={<MetaList items={episodeMeta(note)} />}
          >
            {note.episodeSummary && (
              <section className="flex flex-col gap-6">
                <Eyebrow as="h2">{SECTION_LABELS.conversation}</Eyebrow>
                <p className="text-body-lg">{note.episodeSummary}</p>
              </section>
            )}
            {note.pullQuote && (
              <blockquote>
                <DisplayHeading as="p" size={44}>
                  {note.pullQuote}
                </DisplayHeading>
              </blockquote>
            )}
            <NoteBody note={note} />
            <GuestWork items={guestWorkItems(note)} />
          </EpisodePlayer>
        ) : (
          <>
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
              <NoteBody note={note} />
            </Container>
          </>
        )}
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
