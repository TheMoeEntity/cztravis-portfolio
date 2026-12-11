import { JsonLd } from "@/components/shared/JsonLd";
import { SITE_NAME } from "@/constants/site";
import { getAboutPage } from "@/features/about/services/aboutService";
import { clientEnv } from "@/lib/env";
import { jsonLdImage } from "@/lib/sanity/jsonLdImage";
import { getSiteSettings } from "@/lib/sanity/siteSettings";
import { siteGraph } from "@/lib/utils/structuredDataUtils";

/**
 * The site's person (the About page's subject, hence this feature) and
 * website, on every public page. Each page's own
 * data points at them by @id ("creator: #person"), so they must be on every
 * page for those links to resolve. Both reads are cached, so this adds no
 * request-time work and the page stays static.
 *
 * The email is published only if it's set in the Studio: the placeholder
 * address the footers fall back to isn't Travis's.
 */
export async function SiteJsonLd() {
  const [settings, about] = await Promise.all([getSiteSettings(), getAboutPage()]);
  return (
    <JsonLd
      data={siteGraph({
        base: clientEnv.NEXT_PUBLIC_SITE_URL,
        name: settings?.title ?? SITE_NAME,
        ownerName: settings?.ownerName,
        jobTitle: settings?.jobTitle,
        description: settings?.description,
        email: settings?.email,
        socials: settings?.socials?.flatMap((social) => (social.url ? [social.url] : [])),
        image: jsonLdImage(about?.portrait),
      })}
    />
  );
}
