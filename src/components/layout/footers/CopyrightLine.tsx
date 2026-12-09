import { cacheLife } from "next/cache";

import { SITE_CREDIT, SITE_NAME } from "@/constants/site";

/**
 * "© 2026 CZ.TRAVIS · SITE BY MOSES NWIGBERI", in every footer, the name
 * linking to the developer's site.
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
      {/* Each half stays whole, so a narrow screen wraps at the dot. */}
      <span className="whitespace-nowrap">
        © {year} {SITE_NAME} ·
      </span>{" "}
      <span className="whitespace-nowrap">
        {SITE_CREDIT.prefix}{" "}
        {/* noopener without noreferrer: the developer's analytics can see
            visits came from this site. */}
        <a
          href={SITE_CREDIT.url}
          target="_blank"
          rel="noopener"
          className="underline-offset-4 transition-colors hover:text-ink hover:underline"
        >
          {SITE_CREDIT.name}
        </a>
      </span>
    </p>
  );
}
