"use server";

import { z } from "zod";

import { DELIVERABLE_TYPES } from "@/constants/content";
import { getDeliverablesPage } from "@/features/brands/services/brandService";
import type { DeliverablesPage } from "@/features/brands/types";

/*
 * A server action is a public endpoint: its id ships in the page's
 * JavaScript, so anyone can call it with anything. Every argument is
 * validated before it reaches a query.
 */
const inputSchema = z.object({
  brandId: z.string().regex(/^[A-Za-z0-9._-]{1,128}$/),
  type: z.enum(DELIVERABLE_TYPES.map((option) => option.value)).nullable(),
  cursor: z
    .object({
      date: z.iso.date(),
      id: z.string().regex(/^[A-Za-z0-9._-]{1,128}$/),
    })
    .nullable(),
});

/** "Show earlier work": the page of deliverables before the cursor. */
export async function loadEarlierDeliverables(input: unknown): Promise<DeliverablesPage> {
  return getDeliverablesPage(inputSchema.parse(input));
}
