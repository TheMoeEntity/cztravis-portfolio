import { Image, isImageWithAsset } from "next-sanity/image";

import { SANITY_IMAGE_PROJECT } from "@/lib/sanity/imageProject";
import { imageLqip } from "@/lib/utils/imageUtils";
import type { AspectRatio, MediaFrameProps, PlaceholderShade } from "@/types/ui";

/* Written out in full so Tailwind can find every class in the source. */
const RATIO_CLASS: Record<AspectRatio, string> = {
  "1:1": "aspect-square",
  "4:5": "aspect-[4/5]",
  "2:3": "aspect-[2/3]",
  "3:2": "aspect-[3/2]",
  "16:9": "aspect-video",
  "21:9": "aspect-[21/9]",
};

const SHADE_CLASS: Record<PlaceholderShade, string> = {
  1: "bg-tan",
  2: "bg-tan-2",
  3: "bg-tan-3",
};

/**
 * An image slot at a fixed aspect ratio, with the design's placeholder built
 * in. With an image, it shows the image cropped around the hotspot Travis set
 * in the Studio. Without one, it shows Figma's tan block with its
 * "[LABEL, RATIO]" text, so a page can go live half-filled and still look
 * deliberate. That fallback is the "placeholders on purpose" of the brief.
 *
 * While the image downloads, the frame shows its LQIP: a blurred 20px copy
 * that arrives inside the HTML (when the query used FIGURE_PROJECTION), so
 * the shape and colours appear at once instead of an empty tan block.
 *
 * The slot, not the image, owns the ratio: the frame keeps its shape before
 * the image loads (no layout shift) and editors can't upload a shape that
 * breaks the grid.
 *
 * The placeholder is hidden from screen readers: it's decoration, and the
 * caption or heading next to it already says what the work is.
 */
export function MediaFrame({
  image,
  ratio,
  label,
  tone = "light",
  shade = 1,
  accent = false,
  sizes,
  preload = false,
  className = "",
}: MediaFrameProps) {
  const frame = `relative overflow-hidden ${RATIO_CLASS[ratio]} ${className}`;

  if (image && isImageWithAsset(image)) {
    const lqip = imageLqip(image);
    return (
      <div className={`${frame} ${tone === "dark" ? "bg-line" : "bg-tan"}`}>
        <Image
          src={image}
          alt={image.alt ?? ""}
          fill
          sizes={sizes}
          preload={preload}
          fetchPriority={preload ? "high" : undefined}
          placeholder={lqip ? "blur" : "empty"}
          blurDataURL={lqip}
          projectId={SANITY_IMAGE_PROJECT.projectId}
          dataset={SANITY_IMAGE_PROJECT.dataset}
          className="object-cover"
        />
      </div>
    );
  }

  const surface =
    tone === "dark"
      ? "border border-line-dark bg-line text-ink-muted"
      : `${SHADE_CLASS[shade]} text-bg`;

  return (
    <div aria-hidden className={`${frame} ${surface}`}>
      {label && (
        <span className="absolute bottom-3 left-3 text-label uppercase">
          [{label}, {ratio}]
        </span>
      )}
      {accent && <span className="absolute top-6 right-6 size-3.5 rounded-full bg-ink" />}
    </div>
  );
}
