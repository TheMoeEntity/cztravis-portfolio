/**
 * The image's LQIP (Sanity's ~20px blurred preview, a base64 data URL), when
 * the query dereferenced its asset with FIGURE_PROJECTION. Undefined for a
 * bare asset reference, or anything that isn't an image data URL.
 *
 * MediaFrame turns on next/image's blur placeholder only when this returns a
 * value: `placeholder="blur"` without a data URL is an error in Next.
 */
export function imageLqip(image: unknown): string | undefined {
  if (typeof image !== "object" || image === null || !("asset" in image)) return undefined;
  const { asset } = image;
  if (typeof asset !== "object" || asset === null || !("metadata" in asset)) return undefined;
  const { metadata } = asset;
  if (typeof metadata !== "object" || metadata === null || !("lqip" in metadata)) return undefined;
  const { lqip } = metadata;
  return typeof lqip === "string" && lqip.startsWith("data:image/") ? lqip : undefined;
}
