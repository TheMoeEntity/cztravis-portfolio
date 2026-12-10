import Link from "next/link";
import { Suspense } from "react";

import { Container } from "@/components/layout/Container";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { NavLinks, NavList } from "@/components/layout/NavLinks";
import { WORDMARK } from "@/constants/brand";
import { ROUTES, SITE_TOP_ID } from "@/constants/routes";
import { SITE_NAME } from "@/constants/site";
import { getSiteSettings } from "@/lib/sanity/siteSettings";
import { siteEmail, toSocialLinks } from "@/lib/utils/settingsUtils";

/**
 * The site header: the "cz." wordmark and the nav, 84px tall at every width
 * (28px padding top and bottom around the 28px wordmark).
 *
 * From 393px (most current phones) the five links sit inline. Below that
 * they don't fit (at 320px they ran 28px off screen), so a hamburger opens
 * them full screen, with the email and socials (from Site settings, a
 * cached read).
 *
 * Why the Suspense boundaries: with Cache Components, reading the active
 * segment suspends on pages whose URL isn't known at build time (a project
 * slug that wasn't pre-generated). Without a boundary that would block the
 * whole layout from prerendering. The fallback is the same nav with nothing
 * underlined, so the header never jumps.
 */
export async function SiteHeader() {
  const settings = await getSiteSettings();

  return (
    // tabIndex -1: focusable by script only ("Back to top" moves focus here),
    // never a Tab stop, and no outline since the header isn't a control.
    <header id={SITE_TOP_ID} tabIndex={-1} className="outline-none">
      <Container className="flex items-center justify-between gap-6 py-7">
        <Link
          href={ROUTES.home}
          aria-label={`${SITE_NAME}, home`}
          className="font-display text-display-28"
        >
          {WORDMARK}
        </Link>
        <nav aria-label="Main" className="hidden nav:block">
          <Suspense fallback={<NavList activeSegment={null} />}>
            <NavLinks />
          </Suspense>
        </nav>
        <MobileMenu email={siteEmail(settings)} socials={toSocialLinks(settings?.socials ?? null)}>
          <Suspense fallback={<NavList activeSegment={null} variant="overlay" />}>
            <NavLinks variant="overlay" />
          </Suspense>
        </MobileMenu>
      </Container>
    </header>
  );
}
