import { clientEnv } from "@/lib/env";
import { getSiteIndex } from "@/lib/sanity/siteIndex";
import { llmsText } from "@/lib/utils/siteIndexUtils";

/**
 * /llms.txt (llmstxt.org): the site as a Markdown map for AI assistants.
 * Built from the same cached index as the sitemap, so it's prerendered and
 * refreshed on publish like every page.
 */
export async function GET(): Promise<Response> {
  const text = llmsText(await getSiteIndex(), clientEnv.NEXT_PUBLIC_SITE_URL);
  return new Response(text, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
