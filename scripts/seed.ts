/*
 * Seeds the dataset with the real copy from the Figma design.
 *
 *   pnpm seed
 *
 * Safe to run any number of times, on any dataset. Every document has a
 * fixed id, and a document that already exists, published or as a draft, is
 * never written to, so the seed can't overwrite an edit made in the Studio.
 * (createOrReplace would reset Travis's edits on every run.)
 *
 * Existing ids are skipped before writing (see scripts/lib/seedUtils.ts).
 *
 * Only real content is seeded. Anything the design shows as a placeholder
 * stays empty, and the site renders the placeholder. Each document
 * satisfies its schema's required fields: the API, unlike the Studio, doesn't
 * run validation, so the seed must not create a document the Studio would
 * refuse to publish.
 */
import { getCliClient } from "sanity/cli";

import { createAll, planSeed } from "./lib/seedUtils";

import { SANITY_API_VERSION, SINGLETON_IDS } from "@/constants/sanity";
import { SITE_DESCRIPTION, SITE_NAME } from "@/constants/site";
import { slugify } from "@/lib/utils/textUtils";
import type { Brand, SiteSettings } from "@/types/sanity.generated";
import type { SeedDocument, SeededDocument } from "@/types/sanity";

const STUDIO = "Omen studioz";

const siteSettings = {
  _id: SINGLETON_IDS.siteSettings,
  _type: "siteSettings",
  title: SITE_NAME,
  description: SITE_DESCRIPTION,
  hero: {
    headline: "Design is the first layer.",
    subline: "Graphic and motion design. Films in the making.",
  },
  workIntro: "Weekly brand deliverables and personal side projects, kept apart.",
  brandWorkIntro: `Weekly deliverables made at ${STUDIO} for the brands I work with.`,
  sideProjectsIntro: "Posters, motion and identity work made on my own terms.",
  notesIntro:
    "Process writing and layer0, a series where we sit down with creatives to uncover the real story behind the work.",
  seriesName: "layer0",
  availability: { isOpen: true, label: "Open to commissions" },
  services: ["Poster design", "Motion design", "Visual identity"],
} satisfies SeedDocument<SiteSettings>;

/** A brand under a stable id derived from its name, e.g. "brand-speakeasy". */
function brand(name: string, sortOrder: number): SeedDocument<Brand> {
  const slug = slugify(name);
  return {
    _id: `brand-${slug}`,
    _type: "brand",
    name,
    slug: { _type: "slug", current: slug },
    sortOrder,
    studio: STUDIO,
    cadence: "Weekly deliverables",
  };
}

const documents: SeededDocument[] = [
  siteSettings,
  brand("Speakeasy", 1),
  brand("Bosswoods", 2),
  brand("Cocofest", 3),
];

async function seed() {
  const client = getCliClient({ apiVersion: SANITY_API_VERSION });
  const { projectId, dataset } = client.config();
  console.log(`Seeding ${projectId}/${dataset}…`);

  const { existing, missing } = await planSeed(client, documents);
  if (missing.length === 0) {
    console.log("Done: nothing to create, no writes made.");
    return;
  }
  await createAll(client, missing);
  console.log(`Done: ${missing.length} created, ${existing.size} already existed.`);
}

seed().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
