import { SanityLive } from "@/lib/sanity/live";

/*
 * Layout for every public page. Phase 2 adds the header and footer here.
 *
 * <SanityLive /> lives here and not in the root layout so the Studio at
 * /studio, which has its own live connection, doesn't open a second one.
 * includeDrafts is false: the public site never shows drafts (preview arrives
 * in Phase 6).
 */
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      {children}
      <SanityLive includeDrafts={false} />
    </>
  );
}
