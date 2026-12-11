import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { PageSkeleton } from "@/components/layout/PageSkeleton";
import { BrandDetail } from "@/features/brands/components/BrandDetail";
import { getAllBrands, getBrand } from "@/features/brands/services/brandService";
import { DELIVERABLE_TYPES } from "@/constants/content";
import { getSiteSettings } from "@/lib/sanity/siteSettings";
import { optionTitle, slugParams } from "@/lib/utils/collectionUtils";
import { brandHref } from "@/lib/utils/routeUtils";
import { pageMetadata } from "@/lib/utils/seoUtils";

export async function generateStaticParams() {
  const brands = await getAllBrands();
  return slugParams(brands.map((brand) => brand.slug));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/brands/[slug]">): Promise<Metadata> {
  const [brand, settings] = await Promise.all([getBrand((await params).slug), getSiteSettings()]);
  // Unknown slugs get a real 404 from src/proxy.ts; this is the fallback.
  if (!brand) notFound();
  return pageMetadata({
    title: brand.name,
    description: brand.intro,
    // One canonical for every ?type= filter of this brand's deliverables.
    path: brandHref(brand.slug),
    seo: brand.seo,
    keywords: [
      brand.name,
      brand.studio,
      ...brand.types.map((type) => optionTitle(DELIVERABLE_TYPES, type)),
    ],
    siteKeywords: settings?.keywords,
  });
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
