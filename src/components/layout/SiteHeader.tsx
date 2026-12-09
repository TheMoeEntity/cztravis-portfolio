import Link from "next/link";
import { Suspense } from "react";

import { Container } from "@/components/layout/Container";
import { NavLinks, NavList } from "@/components/layout/NavLinks";
import { WORDMARK } from "@/constants/brand";
import { SITE_NAME } from "@/constants/site";
import { ROUTES } from "@/constants/routes";

/**
 * The site header: the "cz." wordmark and five links, 84px tall at 1440
 * (28px padding top and bottom around the 28px wordmark).
 *
 * Why the Suspense boundary: with Cache Components, reading the active
 * segment suspends on pages whose URL isn't known at build time (a project
 * slug that wasn't pre-generated). Without a boundary that would block the
 * whole layout from prerendering. The fallback is the same nav with nothing
 * underlined, so the header never jumps.
 */
export function SiteHeader() {
  return (
    <header>
      <Container className="flex items-center justify-between gap-6 py-7">
        <Link
          href={ROUTES.home}
          aria-label={`${SITE_NAME}, home`}
          className="font-display text-display-28"
        >
          {WORDMARK}
        </Link>
        <nav aria-label="Main">
          <Suspense fallback={<NavList activeSegment={null} />}>
            <NavLinks />
          </Suspense>
        </nav>
      </Container>
    </header>
  );
}
