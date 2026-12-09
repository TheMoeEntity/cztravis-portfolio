import { draftMode } from "next/headers";
import { VisualEditing } from "next-sanity/visual-editing";

import { PreviewBanner } from "@/components/layout/PreviewBanner";
import { isPreviewAvailable, SanityLive } from "@/lib/sanity/live";
import { expireSyncTags } from "@/lib/sanity/liveActions";

/**
 * Keeps pages in step with Sanity. For every visitor: <SanityLive /> listens
 * for published changes (see lib/sanity/live.ts). During draft preview it
 * also streams drafts, <VisualEditing /> connects the page to the Studio's
 * Presentation tool (navigation, refresh on edit), and outside the Studio a
 * banner says this isn't the live site.
 */
export async function LiveContent() {
  const preview = isPreviewAvailable && (await draftMode()).isEnabled;
  return (
    <>
      <SanityLive includeDrafts={preview} action={expireSyncTags} />
      {preview && (
        <>
          <VisualEditing />
          <PreviewBanner />
        </>
      )}
    </>
  );
}
