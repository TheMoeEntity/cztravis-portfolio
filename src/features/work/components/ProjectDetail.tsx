import { notFound } from "next/navigation";

import { Container } from "@/components/layout/Container";
import { LabeledSection } from "@/components/layout/LabeledSection";
import { LinkFooter } from "@/components/layout/footers/LinkFooter";
import { NextItemFooter } from "@/components/layout/footers/NextItemFooter";
import { PageHeader } from "@/components/layout/PageHeader";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { MetaList } from "@/components/ui/MetaList";
import { LINK_LABELS, NEXT_LABELS, SECTION_LABELS } from "@/constants/copy";
import { PLACEHOLDER_TEXT } from "@/constants/placeholders";
import { ROUTES } from "@/constants/routes";
import { ProjectImages } from "@/features/work/components/ProjectImages";
import { ProjectProcess } from "@/features/work/components/ProjectProcess";
import { getProject, getSideProjects } from "@/features/work/services/workService";
import type { ProjectDetailProps } from "@/features/work/types";
import {
  processSlots,
  projectCredits,
  projectEyebrow,
  projectHref,
  projectImageSlots,
} from "@/features/work/utils/workUtils";
import { nextInCycle } from "@/lib/utils/collectionUtils";
import { joinMeta } from "@/lib/utils/textUtils";

/**
 * A side project (the graphic template, Figma "Project detail"). Missing
 * optional content shows Figma's placeholders, so a half-filled project
 * still reads as designed. Motion projects use the same page for now; their
 * video sections arrive with the player in Phase 4.
 */
export async function ProjectDetail({ params }: ProjectDetailProps) {
  const { slug } = await params;
  const [project, projects] = await Promise.all([getProject(slug), getSideProjects()]);
  if (!project) notFound();

  const next = nextInCycle(projects, (p) => p._id === project._id);
  const images = projectImageSlots(project);

  return (
    <>
      <main>
        <PageHeader
          eyebrow={joinMeta(projectEyebrow(project))}
          title={project.title}
          size={128}
          intro={project.brief ?? PLACEHOLDER_TEXT.brief}
        />
        <Container>
          <MediaFrame
            image={project.cover}
            ratio="3:2"
            label="Cover"
            accent
            preload
            sizes="(min-width: 1440px) 1312px, 100vw"
          />
        </Container>
        <Container className="py-30">
          <LabeledSection label={SECTION_LABELS.meaning}>
            <DisplayHeading as="p" size={44}>
              {project.meaning ?? PLACEHOLDER_TEXT.meaning}
            </DisplayHeading>
          </LabeledSection>
        </Container>
        <ProjectImages supporting={images.supporting} crops={images.crops} />
        <ProjectProcess steps={processSlots(project.process)} />
        <Container className="py-30">
          <LabeledSection label={SECTION_LABELS.credits}>
            <div className="max-w-160 border-t border-line pt-6">
              <MetaList items={projectCredits(project)} />
            </div>
          </LabeledSection>
        </Container>
      </main>
      {next?.slug ? (
        <NextItemFooter
          eyebrow={NEXT_LABELS.project}
          title={next.title}
          href={projectHref(next.slug)}
          back={{ label: NEXT_LABELS.backToProjects, href: ROUTES.sideProjects }}
        />
      ) : (
        <LinkFooter label={LINK_LABELS.startProject} href={ROUTES.contact} />
      )}
    </>
  );
}
