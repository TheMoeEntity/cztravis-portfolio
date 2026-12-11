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
import { VideoPlayer } from "@/components/shared/video/VideoPlayer";
import { ProjectBreakdown } from "@/features/work/components/ProjectBreakdown";
import { ProjectImages } from "@/features/work/components/ProjectImages";
import { ProjectProcess } from "@/features/work/components/ProjectProcess";
import { getProject, getSideProjects } from "@/features/work/services/workService";
import type { ProjectDetailProps } from "@/features/work/types";
import {
  projectJsonLd,
  breakdownClips,
  processSlots,
  projectCredits,
  projectEyebrow,
  projectImageSlots,
} from "@/features/work/utils/workUtils";
import { nextInCycle } from "@/lib/utils/collectionUtils";
import { toVideoSource } from "@/lib/utils/playerUtils";
import { projectHref } from "@/lib/utils/routeUtils";
import { joinMeta } from "@/lib/utils/textUtils";
import { JsonLd } from "@/components/shared/JsonLd";
import { clientEnv } from "@/lib/env";

/**
 * A side project (Figma "Project detail"). Missing optional content shows
 * Figma's placeholders, so a half-filled project still reads as designed.
 *
 * Motion projects (no Figma frame of their own) keep the same frame and
 * rhythm with motion in place of stills: the video replaces the cover (the
 * cover becomes its poster), the breakdown loops replace the image grid and
 * process row, and the process note sits where the process images were.
 * A motion project without a video yet shows its cover, as a graphic one does.
 */
export async function ProjectDetail({ params }: ProjectDetailProps) {
  const { slug } = await params;
  const [project, projects] = await Promise.all([getProject(slug), getSideProjects()]);
  if (!project) notFound();

  const next = nextInCycle(projects, (p) => p._id === project._id);
  const images = projectImageSlots(project);
  const isMotion = project.discipline === "motion";
  const video = isMotion ? toVideoSource(project.video) : null;

  return (
    <>
      <main>
        <JsonLd data={projectJsonLd(project, clientEnv.NEXT_PUBLIC_SITE_URL)} />
        <PageHeader
          eyebrow={joinMeta(projectEyebrow(project))}
          title={project.title}
          size={128}
          intro={project.brief ?? PLACEHOLDER_TEXT.brief}
        />
        <Container>
          {video ? (
            <VideoPlayer source={video} poster={project.cover} title={project.title} preload />
          ) : (
            <MediaFrame
              image={project.cover}
              ratio="3:2"
              label="Cover"
              accent
              preload
              sizes="(min-width: 1440px) 1312px, 100vw"
            />
          )}
        </Container>
        <Container className="py-30">
          <LabeledSection label={SECTION_LABELS.meaning}>
            <DisplayHeading as="p" size={44}>
              {project.meaning ?? PLACEHOLDER_TEXT.meaning}
            </DisplayHeading>
          </LabeledSection>
        </Container>
        {isMotion ? (
          <>
            <ProjectBreakdown clips={breakdownClips(project)} />
            {project.processNote && (
              <Container className="pt-section">
                <LabeledSection label={SECTION_LABELS.process}>
                  <p className="max-w-160 text-body-lg">{project.processNote}</p>
                </LabeledSection>
              </Container>
            )}
          </>
        ) : (
          <>
            <ProjectImages supporting={images.supporting} crops={images.crops} />
            <ProjectProcess steps={processSlots(project.process)} />
          </>
        )}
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
