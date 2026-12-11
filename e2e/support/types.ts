/** One call the fake YouTube player received (see fixtures/fake-youtube-api.js). */
export type FakeYouTubeCall = {
  name: string;
  args: unknown[];
};

/** What the fake YouTube script exposes on `window`. */
export type FakeYouTubeWindow = Window & {
  __fakeYouTube?: { calls: FakeYouTubeCall[] };
};

/** A page to scan for accessibility problems. */
/** What a page's structured data contains, for the SEO spec. */
export type JsonLdSummary = {
  /** @type of every entity, graphs flattened. */
  types: string[];
  /** @id references that no entity on the page defines. */
  dangling: string[];
};

export type AuditRoute = {
  name: string;
  path: string;
};
