import Link from "next/link";

import type { TabNavProps } from "@/types/ui";

/**
 * Work → All / Brand work / Side projects, each with its count. Every tab is
 * its own route, so tabs stay statically rendered and crawlable, and the
 * active one is marked with aria-current for screen readers.
 *
 * The active tab's 1px ink underline sits on top of the row's hairline
 * (-mb-px), as in Figma. On narrow screens the row scrolls sideways instead
 * of wrapping.
 */
export function TabNav({ label, items }: TabNavProps) {
  return (
    <nav aria-label={label} className="overflow-x-auto">
      <ul className="flex min-w-max gap-10 border-b border-line">
        {items.map(({ label: tabLabel, href, count, isActive }) => (
          <li key={href} className="-mb-px">
            <Link
              href={href}
              aria-current={isActive ? "page" : undefined}
              className={`flex items-baseline gap-1.5 border-b py-4 text-ui ${
                isActive
                  ? "border-ink text-ink"
                  : "border-transparent text-ink-muted hover:text-ink"
              }`}
            >
              {tabLabel}
              <span className="font-normal text-ink-muted">{count}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
