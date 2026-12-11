import type { Metadata } from "next";

import { Container } from "@/components/layout/Container";
import { LabeledSection } from "@/components/layout/LabeledSection";
import { CtaFooter } from "@/components/layout/footers/CtaFooter";
import { PageHeader } from "@/components/layout/PageHeader";
import { RichText } from "@/components/shared/RichText";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { PAGE_DESCRIPTIONS, PAGE_TITLES, SECTION_LABELS } from "@/constants/copy";
import { BIO_PLACEHOLDERS, PLACEHOLDER_TEXT } from "@/constants/placeholders";
import { AboutLists } from "@/features/about/components/AboutLists";
import { FaqList } from "@/features/about/components/FaqList";
import { getAboutPage } from "@/features/about/services/aboutService";
import {
  aboutFaqs,
  aboutJsonLd,
  aboutServices,
  aboutTools,
} from "@/features/about/utils/aboutUtils";
import { getSiteSettings } from "@/lib/sanity/siteSettings";
import { toCtaFooterProps } from "@/lib/utils/settingsUtils";
import { pageMetadata } from "@/lib/utils/seoUtils";
import { ROUTES } from "@/constants/routes";
import { JsonLd } from "@/components/shared/JsonLd";
import { clientEnv } from "@/lib/env";

export async function generateMetadata(): Promise<Metadata> {
  const [settings, about] = await Promise.all([getSiteSettings(), getAboutPage()]);
  return pageMetadata({
    title: PAGE_TITLES.about,
    description: about?.statement ?? PAGE_DESCRIPTIONS.about,
    path: ROUTES.about,
    seo: about?.seo,
    keywords: [settings?.ownerName, settings?.jobTitle],
    siteKeywords: settings?.keywords,
    type: "profile",
  });
}

/** About (Figma "About"): portrait and bio, tools and services, questions. */
export default async function AboutPage() {
  const [about, settings] = await Promise.all([getAboutPage(), getSiteSettings()]);

  return (
    <>
      <main>
        <JsonLd data={aboutJsonLd(about, clientEnv.NEXT_PUBLIC_SITE_URL)} />
        <PageHeader title={PAGE_TITLES.about} />
        <Container className="grid gap-10 md:grid-cols-[520fr_728fr] md:gap-16">
          <MediaFrame
            image={about?.portrait}
            ratio="4:5"
            label="Portrait"
            preload
            sizes="(min-width: 1440px) 520px, (min-width: 768px) 40vw, 100vw"
          />
          <div className="flex flex-col gap-12">
            <DisplayHeading as="p" size={44}>
              {about?.statement ?? PLACEHOLDER_TEXT.statement}
            </DisplayHeading>
            <div className="max-w-150">
              {about?.body && about.body.length > 0 ? (
                <RichText value={about.body} />
              ) : (
                <div className="flex flex-col gap-6">
                  {BIO_PLACEHOLDERS.map((paragraph) => (
                    <p key={paragraph} className="text-body-lg">
                      {paragraph}
                    </p>
                  ))}
                </div>
              )}
            </div>
          </div>
        </Container>
        <Container className="pt-section">
          <LabeledSection label={SECTION_LABELS.toolsAndServices}>
            <AboutLists tools={aboutTools(about)} services={aboutServices(settings?.services)} />
          </LabeledSection>
        </Container>
        <Container className="pt-section pb-30">
          <LabeledSection label={SECTION_LABELS.questions}>
            <FaqList items={aboutFaqs(about)} />
          </LabeledSection>
        </Container>
      </main>
      <CtaFooter {...toCtaFooterProps(settings)} variant="compact" />
    </>
  );
}
