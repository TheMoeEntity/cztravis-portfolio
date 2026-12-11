import type { DetailRoute, SlugCheckerOptions, SlugRow, SlugStatus } from "@/types/proxy";

const SLUG_LIST_QUERY = `*[_type in ["project", "brand", "note"] && defined(slug.current)]{ _type, "slug": slug.current }`;
const SLUG_COUNT_QUERY = `count(*[_type == $type && slug.current == $slug])`;

const keyOf = (type: string, slug: string) => `${type}:${slug}`;

/**
 * Decides whether a detail URL's document is published, cheaply enough to
 * run on every request to a detail page (prefetches included).
 *
 * - Known slugs are answered from a list of every published slug, fetched
 *   at most once per `ttlMs` per warm instance (one small query a minute).
 * - A slug not on the list gets its own exact query before it's called
 *   missing, so something published seconds ago is never 404'd by a stale
 *   list.
 * - Any failure returns "unknown", and the caller lets the page render: a
 *   slow Sanity must never take pages down. The page's own notFound() is
 *   still there behind this.
 *
 * The cache is an optimisation only. Proxy instances come and go, so a cold
 * one simply fetches the list again; nothing here is needed for correctness.
 */
export function createSlugChecker({
  fetchQuery,
  now = Date.now,
  ttlMs,
  onError,
}: SlugCheckerOptions) {
  let list: { at: number; keys: ReadonlySet<string> } | null = null;
  let pending: Promise<ReadonlySet<string>> | null = null;

  async function publishedKeys(): Promise<ReadonlySet<string>> {
    if (list && now() - list.at < ttlMs) return list.keys;
    // One request at a time: a burst of prefetches shares the same fetch.
    pending ??= fetchQuery<SlugRow[]>(SLUG_LIST_QUERY, {})
      .then((rows) => {
        const keys = new Set(rows.map((row) => keyOf(row._type, row.slug)));
        list = { at: now(), keys };
        return keys;
      })
      .finally(() => {
        pending = null;
      });
    return pending;
  }

  return async function check({ type, slug }: DetailRoute): Promise<SlugStatus> {
    try {
      if ((await publishedKeys()).has(keyOf(type, slug))) return "exists";
      const count = await fetchQuery<number>(SLUG_COUNT_QUERY, { type, slug });
      return count > 0 ? "exists" : "missing";
    } catch (error) {
      onError?.(error);
      return "unknown";
    }
  };
}
