/**
 * Fallback while a detail page streams in after a client-side navigation.
 * Deliberately empty: the content arrives in a moment from cached data, and a
 * fake layout that then jumps would look worse than a calm blank page. The
 * min height keeps the footer from flashing up under the header.
 */
export function PageSkeleton() {
  return <main aria-busy="true" className="min-h-screen" />;
}
