"use server";

import { draftMode } from "next/headers";
import { redirect } from "next/navigation";

import { safeRedirectPath } from "@/lib/utils/routeUtils";

/**
 * "Exit preview": turns draft mode off and returns to the same page, now
 * showing published content. The page comes from the form, so it's checked:
 * only paths on this site, never a full URL.
 */
export async function exitPreview(formData: FormData): Promise<void> {
  (await draftMode()).disable();
  redirect(safeRedirectPath(formData.get("redirectTo")));
}
