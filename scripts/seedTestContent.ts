/*
 * Fills the site with sample content so no page shows a placeholder: seven
 * side projects, a film, the About page, deliverables for every brand (enough
 * for Speakeasy to need "Show earlier work"), three notes (an episode, an
 * essay using every rich-text block, a behind-the-scenes post), and the empty
 * fields of siteSettings and the brands (hero portrait, reply time, made-up
 * social links, brand intros, covers, overviews).
 *
 *   pnpm seed:test
 *
 * Kept on purpose for the handover. Every new document's id starts with
 * "test-" (except the About singleton, which has a fixed id) and its text
 * with "Sample", so it's easy to find, replace or delete in the Studio.
 *
 * Safety, as in scripts/seed.ts:
 * - New documents: fixed ids, skipped if they (or a draft) exist, one
 *   transaction.
 * - Existing documents: only empty fields are filled, never overwritten, and
 *   a document with an open draft is left alone. Fields are checked before
 *   writing, so a re-run that finds nothing empty makes no writes.
 * - Images are generated locally (gradients, no downloads) and uploaded only
 *   when something will be written. Sanity names assets by content hash, so
 *   a re-run reuses them instead of duplicating.
 * - Breakdown loops are three tiny MP4s in scripts/assets/loops, made with
 *   ffmpeg from its built-in generators (no footage, nothing licensed).
 * - Videos are Blender Foundation open movies on Blender's own YouTube
 *   channel (Creative Commons), standing in until Travis has his own.
 */
import { readFile } from "node:fs/promises";
import path from "node:path";

import type { SanityClient } from "@sanity/client";
import { getCliClient } from "sanity/cli";

import { SANITY_API_VERSION, SINGLETON_IDS } from "@/constants/sanity";
import type {
  AboutPage,
  Deliverable,
  Figure,
  Film,
  Note,
  Project,
  RichText,
} from "@/types/sanity.generated";
import type { SeedDocument, SeededDocument } from "@/types/sanity";
import type { FieldFill, GradientImageSpec } from "@/types/seed";

import { gradientPng } from "./lib/png";
import { applyFills, createAll, planFills, planSeed } from "./lib/seedUtils";

// ---------- Images ----------

const TAN: GradientImageSpec["from"] = [137, 124, 107];
const INK: GradientImageSpec["from"] = [218, 197, 166];
const RUST: GradientImageSpec["from"] = [150, 84, 58];
const OLIVE: GradientImageSpec["from"] = [96, 102, 70];
const NIGHT: GradientImageSpec["from"] = [32, 36, 48];
const PLUM: GradientImageSpec["from"] = [92, 60, 78];
const TEAL: GradientImageSpec["from"] = [46, 88, 92];

const IMAGES = {
  wide1: { width: 1800, height: 1200, from: RUST, to: NIGHT },
  wide2: { width: 1800, height: 1200, from: OLIVE, to: TAN },
  wide3: { width: 1800, height: 1200, from: PLUM, to: INK },
  wide4: { width: 1800, height: 1200, from: TEAL, to: NIGHT },
  tall1: { width: 1200, height: 1500, from: TAN, to: RUST },
  tall2: { width: 1200, height: 1500, from: NIGHT, to: OLIVE },
  tall3: { width: 1200, height: 1500, from: INK, to: PLUM },
  tall4: { width: 1200, height: 1500, from: TEAL, to: TAN },
  square1: { width: 1200, height: 1200, from: RUST, to: INK },
  square2: { width: 1200, height: 1200, from: OLIVE, to: NIGHT },
  square3: { width: 1200, height: 1200, from: TAN, to: PLUM },
  film1: { width: 1920, height: 1080, from: NIGHT, to: RUST },
  film2: { width: 1920, height: 1080, from: PLUM, to: OLIVE },
  film3: { width: 1920, height: 1080, from: TEAL, to: PLUM },
  poster: { width: 1200, height: 1800, from: NIGHT, to: TEAL },
  banner1: { width: 2100, height: 900, from: RUST, to: PLUM },
  banner2: { width: 2100, height: 900, from: OLIVE, to: TEAL },
  banner3: { width: 2100, height: 900, from: TAN, to: NIGHT },
} satisfies Record<string, GradientImageSpec>;

type ImageKey = keyof typeof IMAGES;

// ---------- Breakdown loops ----------

const LOOPS_DIR = path.join(process.cwd(), "scripts/assets/loops");

const CLIPS = {
  gradient: "sample-gradient-pass.mp4",
  cellular: "sample-cellular-texture.mp4",
  fractal: "sample-fractal-zoom.mp4",
} as const;

type ClipKey = keyof typeof CLIPS;
type AssetIds = Record<ImageKey | ClipKey, string>;

const ASSET_KEYS = [...Object.keys(IMAGES), ...Object.keys(CLIPS)] as (ImageKey | ClipKey)[];

// ---------- Videos (Blender open movies, CC BY) ----------

const VIDEOS = {
  bigBuckBunny: "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
  sintel: "https://www.youtube.com/watch?v=eRsGyueVLvQ",
  tearsOfSteel: "https://www.youtube.com/watch?v=R6MlUcmOul8",
  spring: "https://www.youtube.com/watch?v=WhWc3b3KhnY",
} as const;

async function uploadAssets(client: SanityClient): Promise<AssetIds> {
  const images = (Object.keys(IMAGES) as ImageKey[]).map(async (key) => {
    const asset = await client.assets.upload("image", gradientPng(IMAGES[key]), {
      filename: `test-${key}.png`,
    });
    return [key, asset._id] as const;
  });
  const clips = (Object.keys(CLIPS) as ClipKey[]).map(async (key) => {
    const file = await readFile(path.join(LOOPS_DIR, CLIPS[key]));
    const asset = await client.assets.upload("file", file, {
      filename: CLIPS[key],
      contentType: "video/mp4",
    });
    return [key, asset._id] as const;
  });
  return Object.fromEntries(await Promise.all([...images, ...clips])) as AssetIds;
}

// ---------- Content ----------

function slug(current: string) {
  return { _type: "slug" as const, current };
}

function keyed<T extends object>(item: T, key: string): T & { _key: string } {
  return { ...item, _key: key };
}

/** A paragraph block from plain text. */
function paragraph(key: string, text: string) {
  return {
    _type: "block" as const,
    _key: key,
    style: "normal" as const,
    markDefs: [],
    children: [{ _type: "span" as const, _key: `${key}s`, marks: [], text }],
  };
}

/** Everything to write, built from the uploaded asset ids. */
function testContent(assets: AssetIds): { documents: SeededDocument[]; fills: FieldFill[] } {
  const figure = (key: ImageKey, alt: string, caption?: string): Figure => ({
    _type: "figure",
    asset: { _type: "reference", _ref: assets[key] },
    alt,
    ...(caption ? { caption } : {}),
  });

  const video = (url: string) => ({
    _type: "videoEmbed" as const,
    provider: "youtube" as const,
    url,
  });

  const loop = (key: ClipKey, label: string, poster: ImageKey) =>
    keyed(
      {
        _type: "loopClip" as const,
        label,
        clip: { _type: "file" as const, asset: { _type: "reference" as const, _ref: assets[key] } },
        poster: figure(poster, `Sample still: ${label}`),
      },
      key,
    );

  // Motion projects: a video and three breakdown loops each.
  const motionMedia = (url: string) => ({
    video: video(url),
    breakdown: [
      loop("gradient", "Sample: gradient pass", "wide4"),
      loop("cellular", "Sample: cellular texture", "wide2"),
      loop("fractal", "Sample: fractal zoom", "wide3"),
    ],
  });

  const MOTION_VIDEOS: Partial<Record<string, string>> = {
    "signal-loop": VIDEOS.bigBuckBunny,
    "paper-cuts": VIDEOS.tearsOfSteel,
  };

  // ----- Side projects: seven, as many as Figma's side-projects grid shows.

  const project = (
    id: string,
    title: string,
    discipline: Project["discipline"],
    year: number,
    brief: string,
    cover: ImageKey,
  ): SeedDocument<Project> => ({
    _id: `test-project-${id}`,
    _type: "project",
    title: `Sample: ${title}`,
    slug: slug(`sample-${id}`),
    discipline,
    year,
    brief,
    cover: figure(cover, `Sample cover for ${title}`),
    meaning: `Sample text. What ${title} is about emotionally: a single idea, held long enough to see it change.`,
    supportingImages: [
      keyed(figure("tall1", `Sample supporting image 1 for ${title}`), "s1"),
      keyed(figure("tall2", `Sample supporting image 2 for ${title}`), "s2"),
    ],
    detailCrops: [
      keyed(figure("square1", `Sample detail 1 for ${title}`), "d1"),
      keyed(figure("square2", `Sample detail 2 for ${title}`), "d2"),
      keyed(figure("square3", `Sample detail 3 for ${title}`), "d3"),
    ],
    process: [
      keyed(
        {
          _type: "processStep" as const,
          image: figure("square3", "Sample first sketch"),
          label: "Start",
        },
        "p1",
      ),
      keyed(
        {
          _type: "processStep" as const,
          image: figure("square2", "Sample layered draft"),
          label: "Layers",
        },
        "p2",
      ),
      keyed(
        {
          _type: "processStep" as const,
          image: figure("square1", "Sample final piece"),
          label: "Final",
        },
        "p3",
      ),
    ],
    processNote:
      "Sample process note: started from one reference, then built everything else around it.",
    credits: {
      _type: "credits",
      role: "Design",
      tools:
        discipline === "motion" ? ["After Effects", "Premiere Pro"] : ["Photoshop", "Illustrator"],
      client: "Self-initiated",
    },
    ...(discipline === "motion" ? motionMedia(MOTION_VIDEOS[id] ?? VIDEOS.bigBuckBunny) : {}),
  });

  const projects = [
    project(
      "night-market",
      "Night Market",
      "poster",
      2026,
      "A gig poster series for a night market that never existed.",
      "wide1",
    ),
    project(
      "signal-loop",
      "Signal Loop",
      "motion",
      2025,
      "A ten-second loop about waiting for a reply.",
      "wide2",
    ),
    project(
      "halftone-wordmark",
      "Halftone Wordmark",
      "identity",
      2025,
      "A wordmark drawn from enlarged print dots.",
      "wide3",
    ),
    project(
      "tide-tables",
      "Tide Tables",
      "poster",
      2025,
      "Posters that read like a coastal timetable.",
      "wide4",
    ),
    project(
      "paper-cuts",
      "Paper Cuts",
      "motion",
      2026,
      "Stop-motion type cut from one sheet of paper.",
      "wide1",
    ),
    project(
      "north-signal",
      "North Signal",
      "identity",
      2024,
      "An identity for a fictional radio station.",
      "wide2",
    ),
    project(
      "late-shift",
      "Late Shift",
      "poster",
      2024,
      "A poster for the people who keep the city running.",
      "wide3",
    ),
  ];

  // ----- Deliverables: every brand gets some; Speakeasy gets more than a page.

  const DELIVERABLE_IMAGES: ImageKey[] = [
    "tall1",
    "square1",
    "tall2",
    "square2",
    "tall3",
    "square3",
  ];
  const DELIVERABLE_KINDS = ["social", "poster", "motion"] as const;
  /** Every 2.5 days back from 28 Nov 2026, so they span three months. */
  const daysBack = (n: number) =>
    new Date(Date.UTC(2026, 10, 28) - n * 2.5 * 86_400_000).toISOString().slice(0, 10);
  const deliverable = (brand: string, n: number, date: string): SeedDocument<Deliverable> => {
    const label = String(n).padStart(2, "0");
    return {
      _id: `test-deliverable-${brand}-${label}`,
      _type: "deliverable",
      brand: { _type: "reference", _ref: `brand-${brand}` },
      title: `Sample deliverable ${label}`,
      type: DELIVERABLE_KINDS[n % DELIVERABLE_KINDS.length] ?? "social",
      date,
      image: figure(
        DELIVERABLE_IMAGES[n % DELIVERABLE_IMAGES.length] ?? "tall1",
        `Sample deliverable ${label}`,
      ),
    };
  };
  const deliverables = [
    ...Array.from({ length: 30 }, (_, i) => deliverable("speakeasy", i + 1, daysBack(i))),
    ...Array.from({ length: 11 }, (_, i) => deliverable("bosswoods", i + 1, daysBack(i * 3))),
    ...Array.from({ length: 11 }, (_, i) => deliverable("cocofest", i + 1, daysBack(i * 3 + 1))),
  ];

  // ----- Notes.

  const essayBody: RichText = [
    {
      _type: "block",
      _key: "b1",
      style: "normal",
      markDefs: [],
      children: [
        { _type: "span", _key: "b1s1", marks: [], text: "Sample essay. Every design starts as a " },
        { _type: "span", _key: "b1s2", marks: ["em"], text: "first layer" },
        { _type: "span", _key: "b1s3", marks: [], text: ": the decision everything else sits on." },
      ],
    },
    {
      _type: "block",
      _key: "b2",
      style: "h2",
      markDefs: [],
      children: [{ _type: "span", _key: "b2s1", marks: [], text: "Sample section heading" }],
    },
    {
      _type: "block",
      _key: "b3",
      style: "normal",
      markDefs: [{ _type: "link", _key: "l1", href: "https://www.sanity.io/docs" }],
      children: [
        { _type: "span", _key: "b3s1", marks: [], text: "This paragraph has " },
        { _type: "span", _key: "b3s2", marks: ["strong"], text: "bold text" },
        { _type: "span", _key: "b3s3", marks: [], text: " and " },
        { _type: "span", _key: "b3s4", marks: ["l1"], text: "an external link" },
        { _type: "span", _key: "b3s5", marks: [], text: ", to check how inline marks render." },
      ],
    },
    { _type: "pullQuote", _key: "q1", text: "Sample pull quote: the work is the layers you keep." },
    {
      ...figure("wide1", "Sample figure inside an essay", "Sample caption under a figure"),
      _key: "f1",
    },
    paragraph(
      "b4",
      "A closing paragraph, long enough to wrap onto several lines so the reading measure and line height can be judged at a glance on both desktop and mobile.",
    ),
  ];

  const notes: SeedDocument<Note>[] = [
    {
      _id: "test-note-episode-01",
      _type: "note",
      kind: "episode",
      title: "Sample episode: A poster from one photograph",
      slug: slug("sample-episode-poster-from-one-photograph"),
      date: "2026-11-20",
      summary: "Sample summary: a conversation about starting small and building up.",
      cover: figure("film1", "Sample episode still"),
      guestName: "Sample Guest",
      guestDiscipline: "Illustrator",
      video: video(VIDEOS.sintel),
      recordedOn: "2026-11-02",
      runtime: "14:48",
      episodeSummary:
        "Sample summary: how one photograph became a poster, and why the guest still starts every piece the same way.",
      chapters: [
        keyed({ _type: "chapter" as const, start: "0:00", title: "Sample: introductions" }, "c1"),
        keyed({ _type: "chapter" as const, start: "1:45", title: "Sample: the photograph" }, "c2"),
        keyed({ _type: "chapter" as const, start: "4:30", title: "Sample: first drafts" }, "c3"),
        keyed({ _type: "chapter" as const, start: "8:10", title: "Sample: what changed" }, "c4"),
        keyed({ _type: "chapter" as const, start: "12:20", title: "Sample: advice" }, "c5"),
      ],
      pullQuote: "Sample quote: the first version is for you, the second one is for everyone else.",
      guestWork: [
        keyed(
          {
            _type: "guestWork" as const,
            image: figure("tall1", "Sample guest poster 1"),
            title: "Sample piece one",
            year: 2024,
          },
          "g1",
        ),
        keyed(
          {
            _type: "guestWork" as const,
            image: figure("tall2", "Sample guest poster 2"),
            title: "Sample piece two",
            year: 2025,
          },
          "g2",
        ),
        keyed(
          {
            _type: "guestWork" as const,
            image: figure("tall4", "Sample guest poster 3"),
            title: "Sample piece three",
            year: 2026,
          },
          "g3",
        ),
      ],
      body: [
        paragraph(
          "e1",
          "Sample episode notes. What we talked about, in a few short paragraphs, for anyone who'd rather read than watch.",
        ),
        paragraph(
          "e2",
          "Sample second paragraph: where the guest's work can be found, and what to look at first.",
        ),
      ],
    },
    {
      _id: "test-note-essay-01",
      _type: "note",
      kind: "essay",
      title: "Sample essay: Why design is the first layer",
      slug: slug("sample-essay-design-is-the-first-layer"),
      date: "2026-11-05",
      summary: "Sample summary: on the decision every other decision sits on.",
      cover: figure("film2", "Sample essay cover"),
      author: "cz.travis",
      body: essayBody,
    },
    {
      _id: "test-note-bts-01",
      _type: "note",
      kind: "behindTheScenes",
      title: "Sample behind the scenes: Setting up the studio",
      slug: slug("sample-bts-setting-up-the-studio"),
      date: "2026-10-12",
      summary: "Sample summary: a look at the desk, the wall and the work in progress.",
      cover: figure("film3", "Sample behind-the-scenes cover"),
      author: "cz.travis",
      body: [
        paragraph(
          "t1",
          "Sample behind-the-scenes post. A short walk through how the studio is set up and why.",
        ),
        paragraph(
          "t2",
          "Sample second paragraph: the one tool that changed the most about the work this year.",
        ),
      ],
    },
  ];

  // ----- Film.

  const film: SeedDocument<Film> = {
    _id: "test-film-01",
    _type: "film",
    title: "Sample film: The Quiet Hour",
    slug: slug("sample-the-quiet-hour"),
    status: "inDevelopment",
    format: "Short film",
    year: 2027,
    director: "cz.travis",
    logline:
      "Sample logline: a sign painter spends one last night finishing a mural nobody asked for.",
    statement: "Sample statement: a film about finishing things, and who we finish them for.",
    still: figure("film1", "Sample film still"),
    video: video(VIDEOS.spring),
    poster: figure("poster", "Sample film poster"),
    storyboard: [
      keyed(
        {
          _type: "storyboardFrame" as const,
          image: figure("film2", "Sample storyboard frame 1"),
          shot: "Wide: the empty street at dusk.",
        },
        "f1",
      ),
      keyed(
        {
          _type: "storyboardFrame" as const,
          image: figure("film3", "Sample storyboard frame 2"),
          shot: "Close: paint on the brush.",
        },
        "f2",
      ),
      keyed(
        {
          _type: "storyboardFrame" as const,
          image: figure("film1", "Sample storyboard frame 3"),
          shot: "Wide: the finished wall at dawn.",
        },
        "f3",
      ),
    ],
  };

  // ----- About (a singleton: fixed id, not "test-").

  const about: SeedDocument<AboutPage> = {
    _id: SINGLETON_IDS.aboutPage,
    _type: "aboutPage",
    statement:
      "Sample statement: I make posters, motion and identities, and I'm learning to make films.",
    portrait: figure("tall4", "Sample portrait"),
    body: [
      paragraph("a1", "Sample bio, paragraph one: who I am and where I work from."),
      paragraph(
        "a2",
        "Sample bio, paragraph two: how I got into design, and the things I care about getting right.",
      ),
      paragraph(
        "a3",
        "Sample bio, paragraph three: where I'm heading with film, and what I'm making next.",
      ),
    ],
    tools: ["Photoshop", "Illustrator", "After Effects", "Premiere Pro"],
    faqs: [
      keyed(
        {
          _type: "faqItem" as const,
          question: "How long does a project take?",
          answer: "Sample answer: most projects take two to four weeks, depending on scope.",
        },
        "q1",
      ),
      keyed(
        {
          _type: "faqItem" as const,
          question: "How does pricing work?",
          answer: "Sample answer: a fixed quote per project, agreed before work starts.",
        },
        "q2",
      ),
      keyed(
        {
          _type: "faqItem" as const,
          question: "How many revisions are included?",
          answer: "Sample answer: two rounds of revisions, then hourly.",
        },
        "q3",
      ),
    ],
  };

  // ----- Empty fields on documents that already exist (never overwritten).

  const brandFill = (id: string, name: string, startYear: number, cover: ImageKey): FieldFill => ({
    id: `brand-${id}`,
    fields: {
      intro: `Sample intro: weekly social, poster and motion work for ${name}.`,
      role: "Designer",
      startYear,
      overview: `Sample overview: what ${name} needed, what the weekly work has been, and how it has changed the brand's look over time.`,
      cover: figure(cover, `Sample cover for ${name}`),
    },
  });

  const fills: FieldFill[] = [
    {
      id: SINGLETON_IDS.siteSettings,
      fields: {
        "hero.image": figure("tall3", "Sample hero portrait"),
        replyTime: "Sample reply time: usually within three days.",
        // Made-up handles, chosen so they're unlikely to be anyone's real
        // account. Replace with Travis's real ones in the Studio.
        socials: [
          keyed(
            {
              _type: "socialLink" as const,
              platform: "instagram",
              url: "https://www.instagram.com/cztravis.sample",
            },
            "instagram",
          ),
          keyed(
            {
              _type: "socialLink" as const,
              platform: "youtube",
              url: "https://www.youtube.com/@cztravis-sample",
            },
            "youtube",
          ),
        ],
      },
    },
    brandFill("speakeasy", "Speakeasy", 2023, "banner1"),
    brandFill("bosswoods", "Bosswoods", 2024, "banner2"),
    brandFill("cocofest", "Cocofest", 2025, "banner3"),
  ];

  const documents: SeededDocument[] = [...projects, ...deliverables, ...notes, film, about];

  // Test documents created by an earlier, thinner run of this script get
  // their new fields too (only where empty).
  const testFills = documents.map(({ _id, _type, ...fields }) => {
    void _type;
    return { id: _id, fields };
  });

  return { documents, fills: [...fills, ...testFills] };
}

// ---------- Run ----------

async function seedTestContent() {
  const client = getCliClient({ apiVersion: SANITY_API_VERSION });
  const { projectId, dataset } = client.config();
  console.log(`Seeding test content into ${projectId}/${dataset}…`);

  // Plan with stand-in asset ids: only ids and field presence matter here.
  const standIn = Object.fromEntries(ASSET_KEYS.map((key) => [key, "pending"])) as AssetIds;
  const planned = testContent(standIn);
  const { existing, missing } = await planSeed(client, planned.documents);
  const missingIds = new Set(missing.map(({ _id }) => _id));
  const fillPlans = await planFills(
    client,
    planned.fills.filter(({ id }) => !missingIds.has(id)),
  );

  for (const { id, keys, skipped } of fillPlans) {
    if (skipped === "draft") console.log(`  skip     ${id} (has unpublished edits)`);
    else if (keys.length > 0) console.log(`  fill     ${id}: ${keys.join(", ")}`);
  }
  const fillCount = fillPlans.filter(({ keys, skipped }) => !skipped && keys.length > 0).length;

  if (missing.length === 0 && fillCount === 0) {
    console.log("Done: nothing to create or fill, no writes made.");
    return;
  }

  console.log(`Uploading ${ASSET_KEYS.length} generated images and clips…`);
  const content = testContent(await uploadAssets(client));
  if (missing.length > 0) {
    await createAll(
      client,
      content.documents.filter(({ _id }) => missingIds.has(_id)),
    );
  }
  const patched = await applyFills(client, fillPlans, content.fills);
  // Fills also cover siteSettings and the brands, which aren't test documents,
  // so count only the test documents that were patched.
  const patchedTestDocs = fillPlans.filter(
    ({ id, keys, skipped }) => !skipped && keys.length > 0 && existing.has(id),
  ).length;
  console.log(
    `Done: ${missing.length} created, ${patched} filled, ${existing.size - patchedTestDocs} test documents already complete.`,
  );
}

seedTestContent().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
