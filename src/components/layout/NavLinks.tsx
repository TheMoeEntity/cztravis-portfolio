"use client";

import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";

import { NAV_ITEMS } from "@/constants/routes";
import type { NavLinksProps, NavListProps, NavVariant } from "@/types/ui";

/** List and link styles for each place the nav appears. */
const VARIANT_CLASSES: Record<NavVariant, { list: string; link: string }> = {
  inline: { list: "flex gap-5 md:gap-10", link: "text-ui underline-offset-4" },
  overlay: {
    list: "flex flex-col gap-3",
    link: "font-display text-display-56 underline-offset-8 decoration-1",
  },
};

/**
 * The nav links, underlined on the section you're in. Reads the active
 * segment on the client, so it's a small client island inside an otherwise
 * server-rendered header.
 *
 * NavList is the markup on its own. SiteHeader renders it with nothing
 * highlighted as the Suspense fallback, for pages whose URL isn't known at
 * build time.
 */
export function NavLinks({ variant = "inline" }: NavLinksProps) {
  const segment = useSelectedLayoutSegment();
  return <NavList activeSegment={segment} variant={variant} />;
}

export function NavList({ activeSegment, variant = "inline" }: NavListProps) {
  const classes = VARIANT_CLASSES[variant];
  return (
    <ul className={classes.list}>
      {NAV_ITEMS.map(({ label, href, segment }) => {
        const isActive = segment === activeSegment;
        return (
          <li key={href}>
            <Link
              href={href}
              aria-current={isActive ? "page" : undefined}
              className={`${classes.link} ${isActive ? "underline" : "hover:underline"}`}
            >
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
