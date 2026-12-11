/*
 * GROQ pieces shared by the queries. Plain strings, interpolated into
 * defineQuery templates; Sanity typegen follows the import, so the generated
 * result types include what these add.
 */

/**
 * An image field with its asset dereferenced to the two things the site
 * needs: the asset id (to build CDN URLs) and its LQIP, a ~20px blurred copy
 * Sanity generates on upload, as a base64 data URL of a few hundred bytes.
 * next-sanity's <Image> finds `asset.metadata.lqip` on its own and shows it
 * as the blur placeholder while the real image downloads.
 *
 * `...` keeps alt, caption, hotspot and crop; "asset" then replaces the bare
 * reference with the dereferenced asset. Use it as `"cover": cover${FIGURE_PROJECTION}`;
 * on an array of figures it applies to each item.
 */
export const FIGURE_PROJECTION = `{ ..., "asset": asset->{ _id, metadata { lqip } } }`;

/** A rich-text field whose inline figures get the same treatment. Use as `"body": body${RICH_TEXT_PROJECTION}`. */
export const RICH_TEXT_PROJECTION = `[]{ ..., _type == "figure" => ${FIGURE_PROJECTION} }`;

/** A document's optional search and sharing overrides (schemaTypes/objects/seo.ts). */
export const SEO_PROJECTION = `seo{ title, description, "image": image${FIGURE_PROJECTION} }`;
