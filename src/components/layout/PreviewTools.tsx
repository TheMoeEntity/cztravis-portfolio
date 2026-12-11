"use client";

import dynamic from "next/dynamic";

/*
 * Draft preview's browser code (<VisualEditing />, which talks to the
 * Studio, and the preview banner), loaded only when preview is on.
 *
 * Why this wrapper exists: Next picks a page's JavaScript from what its
 * modules import, not from what actually renders. Importing these directly
 * in LiveContent, even behind `preview &&`, put ~120KB (compressed) of
 * Studio messaging code on every public page. `next/dynamic` inside a client
 * component splits each into its own file, fetched only when this renders,
 * which LiveContent does only in draft mode.
 */
const VisualEditing = dynamic(() =>
  import("next-sanity/visual-editing").then((module) => module.VisualEditing),
);
const PreviewBanner = dynamic(() =>
  import("@/components/layout/PreviewBanner").then((module) => module.PreviewBanner),
);

export function PreviewTools() {
  return (
    <>
      <VisualEditing />
      <PreviewBanner />
    </>
  );
}
