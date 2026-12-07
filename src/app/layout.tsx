import type { Metadata } from "next";

import { SITE_DESCRIPTION, SITE_NAME } from "@/constants/site";
import { clientEnv } from "@/lib/env";
import { fontVariables } from "@/styles/fonts";
import "@/styles/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(clientEnv.NEXT_PUBLIC_SITE_URL),
  title: { default: SITE_NAME, template: `%s · ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
};

/*
 * The root layout only sets up the document: fonts, global CSS, metadata.
 * Site chrome (header, footer) arrives in Phase 2 as app/(site)/layout.tsx, so
 * the embedded Sanity Studio at /studio can sit outside it.
 */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fontVariables} antialiased`}>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
