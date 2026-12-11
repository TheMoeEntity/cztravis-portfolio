import { serializeJsonLd } from "@/lib/utils/structuredDataUtils";
import type { JsonLdProps } from "@/types/seo";

/**
 * schema.org structured data as a <script type="application/ld+json">.
 * Rendered by the server into the HTML, where crawlers read it; it does
 * nothing in the browser. serializeJsonLd escapes Studio text so it can't
 * break out of the script tag.
 */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      // Safe: serializeJsonLd escapes <, >, & and line separators.
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
