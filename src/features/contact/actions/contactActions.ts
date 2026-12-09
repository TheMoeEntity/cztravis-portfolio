"use server";

import { headers } from "next/headers";
import { after } from "next/server";

import { HONEYPOT_FIELD, STARTED_AT_FIELD } from "@/constants/contact";
import { CONTACT_MESSAGES } from "@/constants/copy";
import { contactSchema } from "@/features/contact/schema";
import { sendInquiryEmail } from "@/features/contact/services/emailService";
import {
  hashIp,
  isRateLimited,
  markEmailed,
  saveInquiry,
} from "@/features/contact/services/inquiryService";
import type { ContactFormState } from "@/features/contact/types";
import {
  clientIp,
  isLikelyBot,
  readContactValues,
  toFieldErrors,
} from "@/features/contact/utils/contactUtils";
import { getSiteSettings } from "@/lib/sanity/siteSettings";
import { getWriteClient } from "@/lib/sanity/writeClient";
import { getServerEnv } from "@/lib/serverEnv";
import { siteEmail } from "@/lib/utils/settingsUtils";

const SUCCESS: ContactFormState = { status: "success" };

/**
 * The contact form's server action. Anyone can call it directly, so it
 * trusts nothing from the form:
 *
 * 1. Spam check. Bots get a fake success: telling them they were caught
 *    only teaches them to adapt.
 * 2. Validation with the same zod schema the browser uses.
 * 3. Rate limit: 3 per visitor per 15 minutes, counted in Sanity.
 * 4. Save the inquiry. This is the record; nothing below can lose it.
 * 5. Email Travis, after the response is sent, so the visitor never waits
 *    on it. A failed email is logged and the Studio shows it wasn't sent.
 */
export async function submitInquiry(
  _previous: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  const now = new Date();
  const values = readContactValues(formData);
  const field = (name: string) => {
    const value = formData.get(name);
    return typeof value === "string" ? value : "";
  };

  if (
    isLikelyBot({
      honeypot: field(HONEYPOT_FIELD),
      startedAt: field(STARTED_AT_FIELD),
      now: now.getTime(),
    })
  ) {
    return SUCCESS;
  }

  const parsed = contactSchema.safeParse(values);
  if (!parsed.success) {
    return {
      status: "error",
      values,
      fieldErrors: toFieldErrors(parsed.error),
      formError: CONTACT_MESSAGES.fixErrors,
    };
  }

  const settings = await getSiteSettings();
  const fallbackEmail = siteEmail(settings);
  const unavailable: ContactFormState = {
    status: "error",
    values,
    fieldErrors: {},
    formError: `${CONTACT_MESSAGES.unavailable} ${fallbackEmail}.`,
  };

  const client = getWriteClient();
  if (!client) {
    console.error("[contact] SANITY_WRITE_TOKEN is not set, so inquiries can't be saved.");
    return unavailable;
  }

  const { INQUIRY_HASH_SALT, CONTACT_TO_EMAIL } = getServerEnv();
  const ipHash = hashIp(clientIp(await headers()), INQUIRY_HASH_SALT ?? "");
  const inquiry = { ...parsed.data, submittedAt: now.toISOString(), ipHash };

  let inquiryId: string;
  try {
    if (await isRateLimited(client, ipHash, now)) {
      return { status: "error", values, fieldErrors: {}, formError: CONTACT_MESSAGES.tooMany };
    }
    inquiryId = await saveInquiry(client, inquiry);
  } catch (error) {
    console.error("[contact] Couldn't save the inquiry:", error);
    return unavailable;
  }

  after(async () => {
    const sent = await sendInquiryEmail({
      inquiryId,
      inquiry,
      to: CONTACT_TO_EMAIL || fallbackEmail,
    });
    if (!sent) return;
    try {
      await markEmailed(client, inquiryId, new Date());
    } catch (error) {
      console.error(`[contact] Email sent, but couldn't mark ${inquiryId} as emailed:`, error);
    }
  });

  return SUCCESS;
}
