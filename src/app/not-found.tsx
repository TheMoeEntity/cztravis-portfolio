import type { Metadata } from "next";

import { SiteHeader } from "@/components/layout/SiteHeader";
import { NotFoundView } from "@/components/shared/NotFoundView";
import { NOT_FOUND_COPY } from "@/constants/copy";

export const metadata: Metadata = { title: NOT_FOUND_COPY.metaTitle };

/**
 * URLs that match no route at all (/typo). Those render inside the root
 * layout only, which has no site chrome, so this adds the header itself.
 */
export default function RootNotFound() {
  return (
    <>
      <SiteHeader />
      <NotFoundView />
    </>
  );
}
