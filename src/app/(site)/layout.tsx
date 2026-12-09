import { SiteHeader } from "@/components/layout/SiteHeader";
import { SanityLive } from "@/lib/sanity/live";
import { expireSyncTags } from "@/lib/sanity/liveActions";

/*
 * Layout for every public page: the header, then the page.
 *
 * There's no footer here on purpose. The design has four footers (full,
 * "Start a project", "Next item", minimal) and each page picks its own, so
 * every page renders its footer itself.
 *
 * <SanityLive /> lives here and not in the root layout so the Studio at
 * /studio, which has its own live connection, doesn't open a second one.
 * includeDrafts is false: the public site never shows drafts (preview arrives
 * in Phase 6). `action` makes open tabs show a publish at once (see
 * liveActions.ts for why the default lagged one version behind).
 */
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <SiteHeader />
      {children}
      <SanityLive includeDrafts={false} action={expireSyncTags} />
    </>
  );
}
