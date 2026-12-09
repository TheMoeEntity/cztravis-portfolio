import Link from "next/link";

import type { FilterChipsProps } from "@/types/ui";

/**
 * "All · Posters · Motion · Identity". Each option is a link to the same page
 * with a ?type= query, so a filtered view can be shared and the back button
 * works. `scroll={false}` keeps the page still while the list changes.
 */
export function FilterChips({ label, items }: FilterChipsProps) {
  return (
    <nav aria-label={label}>
      <ul className="flex flex-wrap gap-x-8 gap-y-3">
        {items.map(({ label: optionLabel, href, isActive }) => (
          <li key={href}>
            <Link
              href={href}
              scroll={false}
              aria-current={isActive ? "true" : undefined}
              className={`block text-ui underline-offset-4 ${
                isActive ? "text-ink underline" : "text-ink-muted hover:text-ink"
              }`}
            >
              {optionLabel}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
