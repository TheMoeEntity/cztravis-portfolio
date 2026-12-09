import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { PageSkeleton } from "@/components/layout/PageSkeleton";
import { ProjectDetail } from "@/features/work/components/ProjectDetail";
import { getProject, getSideProjects } from "@/features/work/services/workService";
import { slugParams } from "@/lib/utils/collectionUtils";

export async function generateStaticParams() {
  const projects = await getSideProjects();
  return slugParams(projects.map((project) => project.slug));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/projects/[slug]">): Promise<Metadata> {
  const project = await getProject((await params).slug);
  // notFound() here too, so an unknown slug gets the 404 page's <title>
  // instead of the site default. The HTTP status stays 200: with Cache
  // Components the shell streams first, so Next marks the page noindex
  // instead. A real 404 status needs a Proxy check (Phase 9).
  if (!project) notFound();
  return { title: project.title, description: project.brief };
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
