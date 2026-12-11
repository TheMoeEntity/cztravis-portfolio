import { STATIC_PARAMS_PLACEHOLDER } from "@/constants/routes";
import type { ContentOption } from "@/types/content";

/**
 * The item after the one matching `isCurrent`, wrapping to the first, for
 * "Next project" links. Null when the list has no other item to go to.
 */
export function nextInCycle<T>(items: readonly T[], isCurrent: (item: T) => boolean): T | null {
  const index = items.findIndex(isCurrent);
  if (index === -1 || items.length < 2) return null;
  return items[(index + 1) % items.length] ?? null;
}

/**
 * generateStaticParams for a [slug] route. Cache Components rejects an empty
 * list, so an empty collection yields the placeholder slug (which the page
 * 404s) instead of breaking the build.
 */
export function slugParams(slugs: readonly (string | null)[]): { slug: string }[] {
  const real = slugs.filter((slug): slug is string => Boolean(slug));
  return (real.length > 0 ? real : [STATIC_PARAMS_PLACEHOLDER]).map((slug) => ({ slug }));
}

/** A list from the CMS, or the placeholder list while it's empty. */
export function listOrPlaceholder<T>(
  list: readonly T[] | null | undefined,
  placeholder: readonly T[],
): readonly T[] {
  return list && list.length > 0 ? list : placeholder;
}

/** The display title of a Studio option ("poster" → "Posters"), or undefined for an unknown value. */
export function optionTitle(
  options: readonly ContentOption[],
  value: string | null | undefined,
): string | undefined {
  return options.find((option) => option.value === value)?.title;
}
