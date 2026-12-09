"use client";

import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";

import { NAV_ITEMS } from "@/constants/routes";
import type { NavListProps } from "@/types/ui";

/**
 * The nav links, underlined on the section you're in. Reads the active
 * segment on the client, so it's a small client island inside an otherwise
 * server-rendered header.
 *
 * NavList is the markup on its own. SiteHeader renders it with nothing
 * highlighted as the Suspense fallback, for pages whose URL isn't known at
 * build time.
 */
export function NavLinks() {
  const segment = useSelectedLayoutSegment();
  return <NavList activeSegment={segment} />;
}

export function NavList({ activeSegment }: NavListProps) {
  return (
    <ul className="flex gap-5 md:gap-10">
      {NAV_ITEMS.map(({ label, href, segment }) => {
        const isActive = segment === activeSegment;
        return (
          <li key={href}>
            <Link
              href={href}
              aria-current={isActive ? "page" : undefined}
              className={`text-ui underline-offset-4 ${isActive ? "underline" : "hover:underline"}`}
            >
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
