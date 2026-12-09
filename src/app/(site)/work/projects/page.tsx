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

export const metadata = { title: `${WORK_TAB_LABELS.sideProjects} · ${PAGE_TITLES.work}` };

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
