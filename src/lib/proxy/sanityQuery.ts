import { SANITY_API_VERSION } from "@/constants/sanity";
import type { SanityQueryFetcher, SanityQueryFetcherOptions } from "@/types/proxy";

/**
 * A minimal GROQ fetcher for the proxy: published content from Sanity's CDN,
 * with a hard timeout. Plain fetch instead of the Sanity client keeps the
 * proxy small and makes the timeout explicit. Values are sent as GROQ
 * params (JSON-encoded), never pasted into the query text, so a slug can't
 * change what the query does.
 */
export function createSanityQueryFetcher({
  projectId,
  dataset,
  timeoutMs,
}: SanityQueryFetcherOptions): SanityQueryFetcher {
  const endpoint = `https://${projectId}.apicdn.sanity.io/v${SANITY_API_VERSION}/data/query/${dataset}`;

  return async function fetchQuery<T>(query: string, params: Record<string, string>): Promise<T> {
    const url = new URL(endpoint);
    url.searchParams.set("query", query);
    url.searchParams.set("perspective", "published");
    for (const [name, value] of Object.entries(params)) {
      url.searchParams.set("$" + name, JSON.stringify(value));
    }
    const response = await fetch(url, { signal: AbortSignal.timeout(timeoutMs) });
    if (!response.ok) throw new Error(`Sanity query failed with ${response.status}`);
    const body = (await response.json()) as { result: T };
    return body.result;
  };
}
