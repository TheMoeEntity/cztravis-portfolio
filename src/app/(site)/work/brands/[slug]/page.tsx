import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { PageSkeleton } from "@/components/layout/PageSkeleton";
import { BrandDetail } from "@/features/brands/components/BrandDetail";
import { getAllBrands, getBrand } from "@/features/brands/services/brandService";
import { slugParams } from "@/lib/utils/collectionUtils";

export async function generateStaticParams() {
  const brands = await getAllBrands();
  return slugParams(brands.map((brand) => brand.slug));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/brands/[slug]">): Promise<Metadata> {
  const brand = await getBrand((await params).slug);
  // notFound() here too, so an unknown slug gets the 404 page's <title>
  // instead of the site default. The HTTP status stays 200: with Cache
  // Components the shell streams first, so Next marks the page noindex
  // instead. A real 404 status needs a Proxy check (Phase 9).
  if (!brand) notFound();
  return { title: brand.name, description: brand.intro };
}

/**
 * A brand's page. The slug is read inside Suspense, not here: every link to
 * this route then shares one prefetched shell, so a click shows it at once
 * (Next's "instant navigation" check). Slugs known at build time are still
 * fully prerendered, so a first visit gets the complete page as static HTML.
 */
export default function BrandPage({ params, searchParams }: PageProps<"/work/brands/[slug]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <BrandDetail params={params} searchParams={searchParams} />
    </Suspense>
  );
}
