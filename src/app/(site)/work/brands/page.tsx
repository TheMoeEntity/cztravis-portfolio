import type { Metadata } from "next";

import { Container } from "@/components/layout/Container";
import { LinkFooter } from "@/components/layout/footers/LinkFooter";
import { PageHeader } from "@/components/layout/PageHeader";
import { BrandList } from "@/components/shared/BrandList";
import { DEFAULT_INTROS, LINK_LABELS, PAGE_TITLES, WORK_TAB_LABELS } from "@/constants/copy";
import { ROUTES } from "@/constants/routes";
import { getAllBrands } from "@/features/brands/services/brandService";
import { allBrandRows } from "@/features/brands/utils/brandUtils";
import { WorkSwitch } from "@/features/work/components/WorkSwitch";
import { getSideProjects } from "@/features/work/services/workService";
import { workTabs } from "@/features/work/utils/workUtils";
import { getSiteSettings } from "@/lib/sanity/siteSettings";
import { pageMetadata } from "@/lib/utils/seoUtils";
import { JsonLd } from "@/components/shared/JsonLd";
import { clientEnv } from "@/lib/env";
import { indexPageJsonLd } from "@/lib/utils/structuredDataUtils";

export async function generateMetadata(): Promise<Metadata> {
  const [settings, brands] = await Promise.all([getSiteSettings(), getAllBrands()]);
  return pageMetadata({
    title: `${WORK_TAB_LABELS.brandWork} · ${PAGE_TITLES.work}`,
    description: settings?.brandWorkIntro ?? DEFAULT_INTROS.brandWork,
    path: ROUTES.brandWork,
    keywords: brands.map((brand) => brand.name),
    siteKeywords: settings?.keywords,
  });
}

/** Work → Brand work: every brand as a numbered row. */
export default async function BrandWorkPage() {
  const [settings, brands, projects] = await Promise.all([
    getSiteSettings(),
    getAllBrands(),
    getSideProjects(),
  ]);

  return (
    <>
      <main>
        <JsonLd
          data={indexPageJsonLd({
            base: clientEnv.NEXT_PUBLIC_SITE_URL,
            trail: [
              { name: PAGE_TITLES.work, path: ROUTES.work },
              { name: WORK_TAB_LABELS.brandWork, path: ROUTES.brandWork },
            ],
            description: settings?.brandWorkIntro ?? DEFAULT_INTROS.brandWork,
          })}
        />
        <PageHeader
          title={PAGE_TITLES.work}
          intro={settings?.brandWorkIntro ?? DEFAULT_INTROS.brandWork}
          spacing="tight"
        />
        <WorkSwitch
          tabs={workTabs({
            active: "brandWork",
            brandCount: brands.length,
            projectCount: projects.length,
          })}
        />
        <section className="pt-16 pb-section">
          <Container>
            <BrandList brands={allBrandRows(brands)} />
          </Container>
        </section>
      </main>
      <LinkFooter label={LINK_LABELS.startProject} href={ROUTES.contact} />
    </>
  );
}
