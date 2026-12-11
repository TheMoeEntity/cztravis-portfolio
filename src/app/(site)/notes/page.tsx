import type { Metadata } from "next";

import { Container } from "@/components/layout/Container";
import { MinimalFooter } from "@/components/layout/footers/MinimalFooter";
import { PageHeader } from "@/components/layout/PageHeader";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { DEFAULT_INTROS, PAGE_TITLES, SECTION_LABELS } from "@/constants/copy";
import { LatestNote } from "@/features/notes/components/LatestNote";
import { NoteList } from "@/features/notes/components/NoteList";
import { getNotes } from "@/features/notes/services/noteService";
import { toNotesIndex } from "@/features/notes/utils/noteUtils";
import { getSiteSettings } from "@/lib/sanity/siteSettings";
import { pageMetadata } from "@/lib/utils/seoUtils";
import { ROUTES } from "@/constants/routes";
import { JsonLd } from "@/components/shared/JsonLd";
import { clientEnv } from "@/lib/env";
import { indexPageJsonLd } from "@/lib/utils/structuredDataUtils";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return pageMetadata({
    title: PAGE_TITLES.notes,
    description: settings?.notesIntro ?? DEFAULT_INTROS.notes,
    path: ROUTES.notes,
    keywords: [settings?.seriesName],
    siteKeywords: settings?.keywords,
  });
}

/** Notes (Figma "Notes"): the latest layer0 episode, then the archive. */
export default async function NotesPage() {
  const [notes, settings] = await Promise.all([getNotes(), getSiteSettings()]);
  const { latest, archive } = toNotesIndex(notes, settings?.seriesName);

  return (
    <>
      <main>
        <JsonLd
          data={indexPageJsonLd({
            base: clientEnv.NEXT_PUBLIC_SITE_URL,
            trail: [{ name: PAGE_TITLES.notes, path: ROUTES.notes }],
            description: settings?.notesIntro ?? DEFAULT_INTROS.notes,
          })}
        />
        <PageHeader
          title={PAGE_TITLES.notes}
          intro={settings?.notesIntro ?? DEFAULT_INTROS.notes}
        />
        <Container>
          <LatestNote {...latest} />
        </Container>
        <Container className="flex flex-col gap-6 pt-30 pb-section">
          <Eyebrow as="h2">{SECTION_LABELS.archive}</Eyebrow>
          <NoteList notes={archive} />
        </Container>
      </main>
      <MinimalFooter />
    </>
  );
}
