import type { DocumentActionsResolver, TemplateResolver } from "sanity";

import {
  DELIVERABLE_BY_BRAND_TEMPLATE,
  SINGLETON_TYPES,
  STUDIO_UNCREATABLE_TYPES,
} from "@/constants/sanity";
import type { DeliverableTemplateParams } from "@/types/sanity";

/*
 * Sanity has no built-in "singleton" switch. A singleton is an ordinary
 * document type plus three rules, all enforced here:
 *   1. It lives at a fixed id (structure.ts opens that id directly).
 *   2. It can't be created from the "+ Create" menu (templates below).
 *   3. It can't be deleted, duplicated or unpublished (actions below).
 * Without 2 and 3, a stray click makes a second "Site settings" with a random
 * id, and the site, which reads the fixed id, silently ignores the edits.
 */

/** The only actions a singleton offers. Publishing and discarding edits are all it needs. */
const SINGLETON_ACTIONS: ReadonlySet<string> = new Set(["publish", "discardChanges", "restore"]);

export const documentActions: DocumentActionsResolver = (previous, { schemaType }) =>
  SINGLETON_TYPES.has(schemaType)
    ? previous.filter(({ action }) => action !== undefined && SINGLETON_ACTIONS.has(action))
    : previous;

/**
 * Removing a type's templates hides it from the "+ Create" menu and from the
 * "+" on its list pane. Inquiries are hidden too: the contact form is their
 * only source.
 */
export const templates: TemplateResolver = (previous) => [
  ...previous.filter(({ schemaType }) => !STUDIO_UNCREATABLE_TYPES.has(schemaType)),
  {
    id: DELIVERABLE_BY_BRAND_TEMPLATE,
    title: "Deliverable for brand",
    schemaType: "deliverable",
    parameters: [{ name: "brandId", type: "string" }],
    value: ({ brandId }: DeliverableTemplateParams) => ({
      brand: { _type: "reference", _ref: brandId },
    }),
  },
];
