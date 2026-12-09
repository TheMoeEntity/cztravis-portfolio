import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Container } from "@/components/layout/Container";
import { LabeledSection } from "@/components/layout/LabeledSection";
import { NavList } from "@/components/layout/NavLinks";
import { CtaFooter } from "@/components/layout/footers/CtaFooter";
import { LinkFooter } from "@/components/layout/footers/LinkFooter";
import { MinimalFooter } from "@/components/layout/footers/MinimalFooter";
import { NextItemFooter } from "@/components/layout/footers/NextItemFooter";
import { BrandList } from "@/components/shared/BrandList";
import { EditorialGrid } from "@/components/shared/EditorialGrid";
import { AvailabilityBadge } from "@/components/ui/AvailabilityBadge";
import { Caption } from "@/components/ui/Caption";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FilterChips } from "@/components/ui/FilterChips";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { MetaList } from "@/components/ui/MetaList";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TabNav } from "@/components/ui/TabNav";
import { TextLink } from "@/components/ui/TextLink";
import { CONTACT_EMAIL } from "@/constants/site";
import { ROUTES } from "@/constants/routes";
import { FaqList } from "@/features/about/components/FaqList";
import { Storyboard } from "@/features/film/components/Storyboard";
import { NoteList } from "@/features/notes/components/NoteList";
import { isDevToolingEnabled } from "@/lib/utils/envUtils";
import type { DisplaySize } from "@/types/ui";

import {
  SAMPLE_BRAND_META,
  SAMPLE_BRANDS,
  SAMPLE_CREDITS,
  SAMPLE_DELIVERABLES,
  SAMPLE_FAQS,
  SAMPLE_FILTERS,
  SAMPLE_GRID_ITEMS,
  SAMPLE_NOTES,
  SAMPLE_SIDE_PROJECTS,
  SAMPLE_SOCIALS,
  SAMPLE_STORYBOARD,
  SAMPLE_TABS,
} from "./kitchenSinkSamples";

export const metadata: Metadata = {
  title: "Kitchen sink",
  robots: { index: false, follow: false },
};

const DISPLAY_SIZES: DisplaySize[] = [180, 144, 128, 120, 64, 56, 44, 40, 36, 28];

/**
 * Every Phase 2 component with Figma's placeholder content, for checking
 * against the design side by side. Development and preview deploys only: the
 * production site answers 404.
 */
export default function KitchenSinkPage() {
  if (
    !isDevToolingEnabled({ NODE_ENV: process.env.NODE_ENV, VERCEL_ENV: process.env.VERCEL_ENV })
  ) {
    notFound();
  }

  return (
    <main>
      <Container className="flex flex-col gap-section pt-24 pb-section">
        <header className="flex flex-col gap-6">
          <Eyebrow>Development only</Eyebrow>
          <DisplayHeading as="h1" size={144}>
            Kitchen sink
          </DisplayHeading>
        </header>

        <section className="flex flex-col gap-10">
          <SectionHeader title="Display scale" link={{ label: "All work", href: ROUTES.work }} />
          {DISPLAY_SIZES.map((size) => (
            <div key={size} className="flex items-baseline gap-6">
              <span className="w-10 shrink-0 text-label text-ink-muted">{size}</span>
              <DisplayHeading as="p" size={size}>
                Design is the first layer.
              </DisplayHeading>
            </div>
          ))}
          <div className="flex flex-wrap items-center gap-10">
            <Caption parts={["[Project title]", "Motion", "[Year]"]} />
            <TextLink href={ROUTES.film}>View film</TextLink>
            <TextLink href={ROUTES.work} muted>
              All work
            </TextLink>
            <AvailabilityBadge isOpen />
            <AvailabilityBadge isOpen={false} />
          </div>
        </section>

        <section className="flex flex-col gap-10">
          <SectionHeader title="Media frames" />
          <div className="grid grid-cols-2 items-start gap-6 md:grid-cols-6">
            <MediaFrame ratio="4:5" label="Poster" shade={1} sizes="200px" />
            <MediaFrame ratio="1:1" label="Poster" shade={2} sizes="200px" />
            <MediaFrame ratio="3:2" label="Motion piece" shade={3} sizes="200px" />
            <MediaFrame ratio="2:3" label="Poster" tone="dark" sizes="200px" />
            <MediaFrame ratio="16:9" label="Film still" tone="dark" sizes="200px" />
            <MediaFrame ratio="4:5" label="Hero poster" accent sizes="200px" />
          </div>
          <MediaFrame ratio="21:9" label="Brand cover" accent sizes="100vw" />
        </section>

        <section className="flex flex-col gap-10">
          <SectionHeader title="Navigation, inside Work" />
          <NavList activeSegment="work" />
        </section>

        <section className="flex flex-col gap-10">
          <SectionHeader title="Tabs and filters" />
          <TabNav label="Work sections" items={SAMPLE_TABS} />
          <FilterChips label="Filter side projects" items={SAMPLE_FILTERS} />
        </section>

        <LabeledSection label="Credits">
          <div className="max-w-160 border-t border-line pt-6">
            <MetaList items={SAMPLE_CREDITS} />
          </div>
        </LabeledSection>

        <section className="flex flex-col gap-10">
          <SectionHeader title="Brand meta" />
          <MetaList items={SAMPLE_BRAND_META} layout="columns" />
        </section>

        <section className="flex flex-col gap-10">
          <SectionHeader title="Selected work" link={{ label: "All work", href: ROUTES.work }} />
          <EditorialGrid recipe="selected" items={SAMPLE_GRID_ITEMS} />
        </section>

        <section className="flex flex-col gap-10">
          <SectionHeader title="Side projects" />
          <EditorialGrid recipe="sideProjects" items={SAMPLE_SIDE_PROJECTS} />
        </section>

        <section className="flex flex-col gap-10">
          <SectionHeader title="Deliverables" />
          <EditorialGrid recipe="deliverables" items={SAMPLE_DELIVERABLES} />
        </section>

        <section className="flex flex-col gap-10">
          <SectionHeader
            title="Brand work"
            link={{ label: "View all brand work", href: ROUTES.brandWork }}
          />
          <BrandList brands={SAMPLE_BRANDS} />
        </section>

        <section className="flex flex-col gap-6">
          <Eyebrow as="h2">Archive</Eyebrow>
          <NoteList notes={SAMPLE_NOTES} />
        </section>

        <LabeledSection label="Questions">
          <FaqList items={SAMPLE_FAQS} />
        </LabeledSection>
      </Container>

      <div className="bg-surface py-section">
        <Container>
          <Storyboard title="Process · Storyboard" frames={SAMPLE_STORYBOARD} />
        </Container>
      </div>

      <div className="flex flex-col gap-section py-section">
        <CtaFooter email={CONTACT_EMAIL} availability={{ isOpen: true }} socials={SAMPLE_SOCIALS} />
        <CtaFooter
          email="hello@example.com"
          availability={{ isOpen: false }}
          socials={SAMPLE_SOCIALS}
        />
        <LinkFooter label="Start a project" href={ROUTES.contact} />
        <NextItemFooter
          eyebrow="Next project"
          title="[Next project title]"
          href={`${ROUTES.sideProjects}/sample-1`}
          back={{ label: "All", href: ROUTES.sideProjects }}
        />
        <MinimalFooter />
      </div>
    </main>
  );
}
