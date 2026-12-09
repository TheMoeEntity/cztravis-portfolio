/**
 * Site-wide defaults used before Sanity exists. In Phase 1 these become
 * fallbacks for the `siteSettings` document, so the site still renders while
 * the CMS is empty.
 */
export const SITE_NAME = "CZ.Travis";

/** Copy taken from the Figma home hero subline. */
export const SITE_DESCRIPTION = "Graphic and motion design. Films in the making.";

/**
 * Travis's contact email, shown in the footers and on Contact. The Studio's
 * siteSettings → email overrides it, so it can change without a deploy.
 */
export const CONTACT_EMAIL = "ezetravis17@gmail.com";

/** Credit for the site's developer, beside the copyright line in every footer. */
export const SITE_CREDIT = {
  prefix: "Site by",
  name: "Moses Nwigberi",
  url: "https://mosesnwigberi.com",
} as const;
