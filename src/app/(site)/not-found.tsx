import type { Metadata } from "next";

import { NotFoundView } from "@/components/shared/NotFoundView";
import { NOT_FOUND_COPY } from "@/constants/copy";

export const metadata: Metadata = { title: NOT_FOUND_COPY.metaTitle };

/**
 * notFound() from any public page (an unknown project, brand or note slug).
 * The site layout already renders the header.
 */
export default function SiteNotFound() {
  return <NotFoundView />;
}
