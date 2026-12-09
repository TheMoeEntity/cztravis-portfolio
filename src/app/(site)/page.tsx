/*
 * TEMPORARY foundation check (Phase 0). It renders every design token so the
 * scaffold can be compared with Figma side by side. Phase 3 replaces this file
 * with the real Home page.
 *
 * Phase 1 adds one live line: the hero headline read from Sanity, to prove the
 * CMS → cache → page pipeline end to end.
 */
import { cachedSanity } from "@/lib/sanity/live";
import { SITE_SETTINGS_QUERY } from "@/lib/sanity/queries";

export default async function FoundationCheckPage() {
  const { data: settings } = await cachedSanity({
    query: SITE_SETTINGS_QUERY,
    perspective: "published",
    stega: false,
  });

  return (
    <main className="mx-auto max-w-page px-gutter pt-section pb-section">
      <p className="text-label text-ink-muted uppercase">Phase 0 · Foundation check</p>
      <p className="mt-4 text-body-sm text-muted-01">
        Sanity hero headline: {settings?.hero?.headline ?? "(no siteSettings document yet)"}
      </p>

      <h1 className="mt-10 font-display text-display-2xl">Contact</h1>
      <p className="mt-16 max-w-[760px] font-display text-display-lg">Design is the first layer.</p>
      <p className="mt-8 text-body-lg">Graphic and motion design. Films in the making.</p>

      <section className="mt-section space-y-10 border-t border-line pt-10">
        <p className="text-label text-ink-muted uppercase">Display scale · Newsreader 300</p>
        <p className="font-display text-display-xl">[Next brand name]</p>
        <p className="font-display text-display-md">Speakeasy</p>
        <p className="font-display text-display-sm">[Episode title]</p>
        <p className="font-display text-display-xs">[Month Year]</p>
        <p className="font-display text-display-2xs">cz.</p>
      </section>

      <section className="mt-section space-y-6 border-t border-line pt-10">
        <p className="text-label text-ink-muted uppercase">UI and body · Inter</p>
        <p className="max-w-[400px] text-body text-ink-muted">
          Conversations with creatives about the craft, the process and the choices behind the work.
        </p>
        <p className="max-w-[298px] text-body-sm text-muted-01">
          Weekly deliverables [Social] · [Posters] · [Motion]
        </p>
        <p className="text-ui">Watch</p>
        <p className="text-label text-ink-muted uppercase">Notes · layer0</p>
      </section>

      <section className="mt-section border-t border-line pt-10">
        <p className="text-label text-ink-muted uppercase">Colour</p>
        <div className="mt-10 grid grid-cols-7 gap-6">
          <div className="aspect-square border border-line bg-bg" title="bg #0E0E0E" />
          <div className="aspect-square bg-surface" title="surface #181713" />
          <div className="aspect-square bg-line" title="line #22211D" />
          <div className="aspect-square bg-tan" title="tan #897C6B" />
          <div className="aspect-square bg-ink" title="ink #DAC5A6" />
          <div className="aspect-square bg-ink-muted" title="ink-muted #8E7F6C" />
          <div className="aspect-square bg-muted-01" title="muted-01 #B19D77" />
        </div>
      </section>
    </main>
  );
}
