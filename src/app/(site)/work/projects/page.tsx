import type { Metadata } from "next";

import { Suspense } from "react";

import { LinkFooter } from "@/components/layout/footers/LinkFooter";
import { PageHeader } from "@/components/layout/PageHeader";
import { DEFAULT_INTROS, LINK_LABELS, PAGE_TITLES, WORK_TAB_LABELS } from "@/constants/copy";
import { ROUTES } from "@/constants/routes";
import { getAllBrands } from "@/features/brands/services/brandService";
import { FilteredSideProjects } from "@/features/work/components/FilteredSideProjects";
import { SideProjectsSection } from "@/features/work/components/SideProjectsSection";
import { WorkSwitch } from "@/features/work/components/WorkSwitch";
import { getSideProjects } from "@/features/work/services/workService";
import { sideProjectItems, workTabs } from "@/features/work/utils/workUtils";
import { getSiteSettings } from "@/lib/sanity/siteSettings";
import { pageMetadata } from "@/lib/utils/seoUtils";
import { DISCIPLINES } from "@/constants/content";
import { JsonLd } from "@/components/shared/JsonLd";
import { clientEnv } from "@/lib/env";
import { indexPageJsonLd } from "@/lib/utils/structuredDataUtils";

/**
 * One canonical for every filter (?type=poster and so on): the filtered
 * views are subsets of this page, and Google should rank the whole list.
 */
export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return pageMetadata({
    title: `${WORK_TAB_LABELS.sideProjects} · ${PAGE_TITLES.work}`,
    description: settings?.sideProjectsIntro ?? DEFAULT_INTROS.sideProjects,
    path: ROUTES.sideProjects,
    keywords: DISCIPLINES.map((discipline) => discipline.title),
    siteKeywords: settings?.keywords,
  });
}

/**
 * Work → Side projects, filterable by discipline through ?type=.
 *
 * Why the Suspense: the filter is read from the URL, which only exists per
 * request, so that part can't be prerendered. Everything else (header, tabs,
 * the cached project list) is in the static shell. The fallback is the
 * unfiltered grid, which is what most visitors ask for anyway; a filtered
 * URL streams its grid in the same response.
 */
export default async function SideProjectsPage({ searchParams }: PageProps<"/work/projects">) {
  const [settings, brands, projects] = await Promise.all([
    getSiteSettings(),
    getAllBrands(),
    getSideProjects(),
  ]);
  const items = sideProjectItems(projects);

  return (
    <>
      <main>
        <JsonLd
          data={indexPageJsonLd({
            base: clientEnv.NEXT_PUBLIC_SITE_URL,
            trail: [
              { name: PAGE_TITLES.work, path: ROUTES.work },
              { name: WORK_TAB_LABELS.sideProjects, path: ROUTES.sideProjects },
            ],
            description: settings?.sideProjectsIntro ?? DEFAULT_INTROS.sideProjects,
          })}
        />
        <PageHeader
          title={PAGE_TITLES.work}
          intro={settings?.sideProjectsIntro ?? DEFAULT_INTROS.sideProjects}
          spacing="tight"
        />
        <WorkSwitch
          tabs={workTabs({
            active: "sideProjects",
            brandCount: brands.length,
            projectCount: projects.length,
          })}
        />
        <Suspense fallback={<SideProjectsSection items={items} discipline={null} />}>
          <FilteredSideProjects items={items} searchParams={searchParams} />
        </Suspense>
      </main>
      <LinkFooter label={LINK_LABELS.startProject} href={ROUTES.contact} />
    </>
  );
}
