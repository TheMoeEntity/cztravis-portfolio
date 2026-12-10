import { Suspense } from "react";

import { LiveContent } from "@/components/layout/LiveContent";
import { ScrollTopButton } from "@/components/layout/ScrollTopButton";
import { SiteHeader } from "@/components/layout/SiteHeader";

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
 */
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <SiteHeader />
      {children}
      <ScrollTopButton />
      <Suspense fallback={null}>
        <LiveContent />
      </Suspense>
    </>
  );
}
