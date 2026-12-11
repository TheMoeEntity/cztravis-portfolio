/** Document types that have a detail page at /<prefix>/<slug>. */
export type DetailDocumentType = "project" | "brand" | "note";

/** A detail URL, read back as the document it names. */
export type DetailRoute = { type: DetailDocumentType; slug: string };

/** What a slug check concluded: "unknown" means it couldn't tell (Sanity slow or down). */
export type SlugStatus = "exists" | "missing" | "unknown";

/** Reads a Sanity query's JSON `result`; throws on network errors and timeouts. */
export type SanityQueryFetcher = <T>(query: string, params: Record<string, string>) => Promise<T>;

export type SanityQueryFetcherOptions = {
  projectId: string;
  dataset: string;
  /** Abort and throw after this long. */
  timeoutMs: number;
};

export type SlugCheckerOptions = {
  fetchQuery: SanityQueryFetcher;
  /** Milliseconds since epoch; injectable for tests. */
  now?: () => number;
  /** How long the list of published slugs is trusted. */
  ttlMs: number;
  /** Called when a check fails open, for the logs. */
  onError?: (error: unknown) => void;
};

/** One row of the published-slug list. */
export type SlugRow = { _type: DetailDocumentType; slug: string };
