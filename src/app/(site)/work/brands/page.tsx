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

export const metadata = { title: `${WORK_TAB_LABELS.brandWork} · ${PAGE_TITLES.work}` };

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
