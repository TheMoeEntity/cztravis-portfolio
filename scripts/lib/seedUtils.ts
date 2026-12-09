import type { SanityClient } from "@sanity/client";

import type { FieldFill, FillPlan, SeedPlan } from "@/types/seed";

/**
 * Splits documents into those that already exist and those to create.
 *
 * Raw perspective sees drafts too, and "drafts.x" counts as x existing, so a
 * seed never touches a document Travis has started editing. Existing ids are
 * skipped before writing (not left to createIfNotExists): on an existing
 * document the Content Lake still counts createIfNotExists as an update and
 * bumps its _rev, a real write that makes SanityLive expire pages for nothing.
 */
export async function planSeed<T extends { _id: string }>(
  client: SanityClient,
  documents: readonly T[],
): Promise<SeedPlan<T>> {
  const ids = documents.map(({ _id }) => _id);
  const found = await client.fetch<string[]>(
    "*[_id in $ids || _id in $draftIds]._id",
    { ids, draftIds: ids.map((id) => `drafts.${id}`) },
    { perspective: "raw" },
  );
  const existing = new Set(found.map((id) => id.replace(/^drafts\./, "")));
  for (const id of ids) console.log(`  ${existing.has(id) ? "exists " : "create "}  ${id}`);
  return { existing, missing: documents.filter(({ _id }) => !existing.has(_id)) };
}

/**
 * Creates the documents in one transaction: either all of them or none.
 * createIfNotExists stays as the guard in case two seeds race.
 */
export async function createAll<T extends { _id: string; _type: string }>(
  client: SanityClient,
  documents: readonly T[],
): Promise<void> {
  const transaction = client.transaction();
  for (const document of documents) transaction.createIfNotExists(document);
  await transaction.commit({ visibility: "sync" });
}

function valueAt(document: Record<string, unknown>, path: string): unknown {
  return path
    .split(".")
    .reduce<unknown>(
      (value, key) =>
        value && typeof value === "object" ? (value as Record<string, unknown>)[key] : undefined,
      document,
    );
}

function isEmpty(value: unknown): boolean {
  return value === undefined || value === null || (Array.isArray(value) && value.length === 0);
}

/**
 * For each fill, the keys that are empty on the published document. A
 * document with an open draft is skipped: the Studio shows the draft, and
 * publishing it would discard a patch made underneath.
 */
export async function planFills(
  client: SanityClient,
  fills: readonly FieldFill[],
): Promise<FillPlan[]> {
  const ids = fills.map(({ id }) => id);
  const documents = await client.fetch<Record<string, unknown>[]>(
    "*[_id in $ids || _id in $draftIds]",
    { ids, draftIds: ids.map((id) => `drafts.${id}`) },
    { perspective: "raw" },
  );
  const byId = new Map(documents.map((document) => [String(document._id), document]));
  return fills.map(({ id, fields }) => {
    if (byId.has(`drafts.${id}`)) return { id, keys: [], skipped: "draft" as const };
    const document = byId.get(id);
    if (!document) return { id, keys: [], skipped: "absent" as const };
    return { id, keys: Object.keys(fields).filter((key) => isEmpty(valueAt(document, key))) };
  });
}

/**
 * Applies the planned fills in one transaction. setIfMissing (not set) still
 * guards each field, in case someone filled it since the plan was made.
 */
export async function applyFills(
  client: SanityClient,
  plans: readonly FillPlan[],
  fills: readonly FieldFill[],
): Promise<number> {
  const fieldsById = new Map(fills.map(({ id, fields }) => [id, fields]));
  const transaction = client.transaction();
  let patched = 0;
  for (const { id, keys, skipped } of plans) {
    const fields = fieldsById.get(id);
    if (skipped || keys.length === 0 || !fields) continue;
    transaction.patch(id, (patch) =>
      patch.setIfMissing(Object.fromEntries(keys.map((key) => [key, fields[key]]))),
    );
    patched++;
  }
  if (patched > 0) await transaction.commit({ visibility: "sync" });
  return patched;
}
