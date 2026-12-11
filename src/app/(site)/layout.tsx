import { Analytics } from "@vercel/analytics/next";
import { Suspense } from "react";

import { LiveContent } from "@/components/layout/LiveContent";
import { ScrollTopButton } from "@/components/layout/ScrollTopButton";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { isAnalyticsEnabled } from "@/lib/utils/envUtils";
import { SiteJsonLd } from "@/features/about/components/SiteJsonLd";

/*
 * Layout for every public page: the header, then the page.
 *
 * There's no footer here on purpose. The design has four footers (full,
 * "Start a project", "Next item", minimal) and each page picks its own, so
 * every page renders its footer itself.
 *
 * <LiveContent /> (live updates, and draft preview tools) lives here and not
 * in the root layout so the Studio at /studio, which has its own live
 * connection, doesn't open a second one. It reads draft mode, so it sits in
 * its own Suspense boundary: the page around it stays static.
 *
 * Vercel Web Analytics is here for the same reason: it counts visitors to the
 * site, not editors in the Studio. It's cookieless (no consent banner needed)
 * and loads after the page, so it doesn't affect LCP.
 */
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <SiteHeader />
      {children}
      <ScrollTopButton />
      <SiteJsonLd />
      <Suspense fallback={null}>
        <LiveContent />
      </Suspense>
      {isAnalyticsEnabled({ VERCEL_ENV: process.env.VERCEL_ENV }) && <Analytics />}
    </>
  );
}
