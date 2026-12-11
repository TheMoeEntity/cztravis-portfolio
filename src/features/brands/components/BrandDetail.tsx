import { notFound } from "next/navigation";
import { Suspense } from "react";

import { Container } from "@/components/layout/Container";
import { LabeledSection } from "@/components/layout/LabeledSection";
import { LinkFooter } from "@/components/layout/footers/LinkFooter";
import { NextItemFooter } from "@/components/layout/footers/NextItemFooter";
import { PageHeader } from "@/components/layout/PageHeader";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { MetaList } from "@/components/ui/MetaList";
import { BRAND_BREADCRUMB, LINK_LABELS, NEXT_LABELS, SECTION_LABELS } from "@/constants/copy";
import { PLACEHOLDER_TEXT } from "@/constants/placeholders";
import { ROUTES } from "@/constants/routes";
import { DeliverablesSection } from "@/features/brands/components/DeliverablesSection";
import { FilteredDeliverables } from "@/features/brands/components/FilteredDeliverables";
import {
  getAllBrands,
  getBrand,
  getDeliverablesPage,
} from "@/features/brands/services/brandService";
import type { BrandDetailProps } from "@/features/brands/types";
import { brandJsonLd, brandMeta, brandNote } from "@/features/brands/utils/brandUtils";
import { brandHref } from "@/lib/utils/routeUtils";
import { nextInCycle } from "@/lib/utils/collectionUtils";
import { JsonLd } from "@/components/shared/JsonLd";
import { clientEnv } from "@/lib/env";

/**
 * A brand's page (Figma "Brand work detail"): cover, meta row, overview,
 * deliverables by month with a type filter and "Show earlier work", the
 * rights note, then the next brand.
 *
 * Reads the slug itself, so the page can wrap it in Suspense (see the page).
 * Within it, only the deliverables wait on ?type=; their fallback is the
 * unfiltered first page, so the prerendered page is already complete.
 */
export async function BrandDetail({ params, searchParams }: BrandDetailProps) {
  const { slug } = await params;
  const [brand, brands] = await Promise.all([getBrand(slug), getAllBrands()]);
  if (!brand) notFound();

  const firstPage = await getDeliverablesPage({ brandId: brand._id, type: null, cursor: null });
  const next = nextInCycle(brands, (b) => b._id === brand._id);

  return (
    <>
      <main>
        <JsonLd data={brandJsonLd(brand, clientEnv.NEXT_PUBLIC_SITE_URL)} />
        <PageHeader
          eyebrow={BRAND_BREADCRUMB}
          title={brand.name}
          intro={brand.intro ?? PLACEHOLDER_TEXT.brandIntro}
        />
        <Container>
          <MediaFrame
            image={brand.cover}
            ratio="21:9"
            label="Cover"
            preload
            sizes="(min-width: 1440px) 1312px, 100vw"
          />
        </Container>
        <Container className="pt-16">
          <MetaList items={brandMeta(brand)} layout="columns" />
        </Container>
        <Container className="py-30">
          <LabeledSection label={SECTION_LABELS.overview}>
            <DisplayHeading as="p" size={36} className="leading-[1.3] tracking-[-0.01em]">
              {brand.overview ?? PLACEHOLDER_TEXT.overview}
            </DisplayHeading>
          </LabeledSection>
        </Container>
        <Suspense
          fallback={<DeliverablesSection brand={brand} type={null} initialPage={firstPage} />}
        >
          <FilteredDeliverables brand={brand} searchParams={searchParams} />
        </Suspense>
        <Container className="pb-30">
          <LabeledSection label={SECTION_LABELS.note}>
            <p className="max-w-160 text-body-sm leading-[1.6] text-ink-muted">
              {brandNote(brand)}
            </p>
          </LabeledSection>
        </Container>
      </main>
      {next?.slug ? (
        <NextItemFooter
          eyebrow={NEXT_LABELS.brand}
          title={next.name}
          href={brandHref(next.slug)}
          back={{ label: NEXT_LABELS.backToWork, href: ROUTES.work }}
        />
      ) : (
        <LinkFooter label={LINK_LABELS.startProject} href={ROUTES.contact} />
      )}
    </>
  );
}
