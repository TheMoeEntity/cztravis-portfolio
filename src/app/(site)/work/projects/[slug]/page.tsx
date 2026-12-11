import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { PageSkeleton } from "@/components/layout/PageSkeleton";
import { ProjectDetail } from "@/features/work/components/ProjectDetail";
import { getProject, getSideProjects } from "@/features/work/services/workService";
import { DISCIPLINES } from "@/constants/content";
import { getSiteSettings } from "@/lib/sanity/siteSettings";
import { optionTitle, slugParams } from "@/lib/utils/collectionUtils";
import { projectHref } from "@/lib/utils/routeUtils";
import { pageMetadata } from "@/lib/utils/seoUtils";

export async function generateStaticParams() {
  const projects = await getSideProjects();
  return slugParams(projects.map((project) => project.slug));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/projects/[slug]">): Promise<Metadata> {
  const [project, settings] = await Promise.all([
    getProject((await params).slug),
    getSiteSettings(),
  ]);
  // Unknown slugs get a real 404 from src/proxy.ts before rendering. This
  // stays as the fallback (e.g. a slug unpublished a moment ago): the 404
  // page's <title> and a noindex tag.
  if (!project) notFound();
  return pageMetadata({
    title: project.title,
    description: project.brief,
    path: projectHref(project.slug),
    seo: project.seo,
    keywords: [optionTitle(DISCIPLINES, project.discipline), project.credits?.client],
    siteKeywords: settings?.keywords,
  });
}

/**
 * A side project's page. The slug is read inside Suspense (see the brand
 * page for why); known slugs are still fully prerendered.
 */
export default function ProjectPage({ params }: PageProps<"/work/projects/[slug]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <ProjectDetail params={params} />
    </Suspense>
  );
}
