import type { Metadata } from "next";

import { SITE_LOCALE } from "@/constants/seo";
import { SITE_DESCRIPTION, SITE_NAME } from "@/constants/site";
import { clientEnv } from "@/lib/env";
import { getSiteSettings } from "@/lib/sanity/siteSettings";
import { fontVariables } from "@/styles/fonts";
import "@/styles/globals.css";

/**
 * Defaults for every page, from Site settings in the Studio. Pages override
 * title, description, canonical and Open Graph through pageMetadata().
 *
 * No canonical here on purpose: children inherit it, so a page that forgot
 * its own would point Google at the home page.
 */
export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const name = settings?.title ?? SITE_NAME;
  const description = settings?.description ?? SITE_DESCRIPTION;
  const owner = settings?.ownerName ?? name;
  return {
    metadataBase: new URL(clientEnv.NEXT_PUBLIC_SITE_URL),
    title: { default: name, template: `%s · ${name}` },
    description,
    applicationName: name,
    authors: [{ name: owner, url: "/" }],
    creator: owner,
    keywords: settings?.keywords ?? undefined,
    openGraph: {
      type: "website",
      siteName: name,
      locale: SITE_LOCALE.openGraph,
      title: name,
      description,
    },
    twitter: { card: "summary_large_image", title: name, description },
    // Large image previews in Google results and Discover: the work is visual.
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

/*
 * The root layout only sets up the document: fonts, global CSS, metadata.
 * Site chrome (the header) lives in app/(site)/layout.tsx, so the embedded
 * Sanity Studio at /studio sits outside it.
 */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang={SITE_LOCALE.lang} className={`${fontVariables} antialiased`}>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
