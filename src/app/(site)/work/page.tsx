import type { Metadata } from "next";

import { Container } from "@/components/layout/Container";
import { LinkFooter } from "@/components/layout/footers/LinkFooter";
import { PageHeader } from "@/components/layout/PageHeader";
import { BrandList } from "@/components/shared/BrandList";
import { EditorialGrid } from "@/components/shared/EditorialGrid";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { DEFAULT_INTROS, LINK_LABELS, PAGE_TITLES, SECTION_LABELS } from "@/constants/copy";
import { ROUTES } from "@/constants/routes";
import { getAllBrands } from "@/features/brands/services/brandService";
import { allBrandRows } from "@/features/brands/utils/brandUtils";
import { WorkSwitch } from "@/features/work/components/WorkSwitch";
import { getSideProjects } from "@/features/work/services/workService";
import { filterByDiscipline, sideProjectItems, workTabs } from "@/features/work/utils/workUtils";
import { getSiteSettings } from "@/lib/sanity/siteSettings";
import { pageMetadata } from "@/lib/utils/seoUtils";
import { DISCIPLINES } from "@/constants/content";
import { JsonLd } from "@/components/shared/JsonLd";
import { clientEnv } from "@/lib/env";
import { indexPageJsonLd } from "@/lib/utils/structuredDataUtils";

/** How many side projects the "All" tab previews: one pass of the grid recipe. */
const ALL_TAB_PROJECT_COUNT = 5;

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return pageMetadata({
    title: PAGE_TITLES.work,
    description: settings?.workIntro ?? DEFAULT_INTROS.work,
    path: ROUTES.work,
    keywords: DISCIPLINES.map((discipline) => discipline.title),
    siteKeywords: settings?.keywords,
  });
}

/** Work → All: brand rows, then a preview of the side projects. */
export default async function WorkPage() {
  const [settings, brands, projects] = await Promise.all([
    getSiteSettings(),
    getAllBrands(),
    getSideProjects(),
  ]);
  const preview = filterByDiscipline(sideProjectItems(projects), null).slice(
    0,
    ALL_TAB_PROJECT_COUNT,
  );

  return (
    <>
      <main>
        <JsonLd
          data={indexPageJsonLd({
            base: clientEnv.NEXT_PUBLIC_SITE_URL,
            trail: [{ name: PAGE_TITLES.work, path: ROUTES.work }],
            description: settings?.workIntro ?? DEFAULT_INTROS.work,
          })}
        />
        <PageHeader
          title={PAGE_TITLES.work}
          intro={settings?.workIntro ?? DEFAULT_INTROS.work}
          spacing="tight"
        />
        <WorkSwitch
          tabs={workTabs({
            active: "all",
            brandCount: brands.length,
            projectCount: projects.length,
          })}
        />
        <section className="pt-24">
          <Container className="flex flex-col gap-8">
            <SectionHeader
              title={SECTION_LABELS.brandWork}
              link={{ label: LINK_LABELS.viewAllBrandWork, href: ROUTES.brandWork }}
            />
            <BrandList brands={allBrandRows(brands)} />
          </Container>
        </section>
        <section className="pt-24 pb-section">
          <Container className="flex flex-col gap-10">
            <SectionHeader
              title={SECTION_LABELS.sideProjects}
              link={{ label: LINK_LABELS.viewAllSideProjects, href: ROUTES.sideProjects }}
            />
            <EditorialGrid recipe="selected" items={preview} />
          </Container>
        </section>
      </main>
      <LinkFooter label={LINK_LABELS.startProject} href={ROUTES.contact} />
    </>
  );
}
