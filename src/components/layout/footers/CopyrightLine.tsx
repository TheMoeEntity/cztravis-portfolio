import { cacheLife } from "next/cache";

import { SITE_NAME } from "@/constants/site";

/**
 * "© 2026 CZ.TRAVIS".
 *
 * Why "use cache": with Cache Components, reading the clock while a page
 * prerenders is an error, because the page would freeze whatever time the
 * build ran. Caching it says out loud that the year may be up to a day old,
 * which is fine for a copyright line, and keeps every page static.
 */
export async function CopyrightLine() {
  "use cache";
  cacheLife("days");
  const year = new Date().getFullYear();
  return (
    <p className="text-label text-ink-muted uppercase">
      © {year} {SITE_NAME}
    </p>
  );
}
