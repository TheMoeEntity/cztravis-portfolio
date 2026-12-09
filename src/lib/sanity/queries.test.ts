import { describe, expect, it } from "vitest";

import { SINGLETON_IDS } from "@/constants/sanity";
import { SITE_SETTINGS_QUERY } from "@/lib/sanity/queries";

/*
 * TypeGen can't read an interpolated id, so queries write singleton ids out
 * by hand. This test is what keeps them in step with SINGLETON_IDS: rename an
 * id in one place only and it fails, instead of the site silently finding
 * no settings.
 */
describe("singleton queries", () => {
  it("SITE_SETTINGS_QUERY reads the siteSettings singleton id", () => {
    expect(SITE_SETTINGS_QUERY).toContain(`_id == "${SINGLETON_IDS.siteSettings}"`);
  });
});
