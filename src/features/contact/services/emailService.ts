import "server-only";

import { EMAIL_TIMEOUT_MS, RESEND_ENDPOINT, RESEND_TEST_SENDER } from "@/constants/contact";
import type { SendInquiryEmailInput } from "@/features/contact/types";
import { inquiryEmail } from "@/features/contact/utils/contactUtils";
import { getServerEnv } from "@/lib/serverEnv";

/**
 * Emails Travis about a new inquiry through Resend's API. Reply-To is the
 * visitor, so answering is one click. The inquiry id is the idempotency key:
 * if this is ever retried, Resend sends the email once.
 *
 * Returns whether it was sent. It never throws: the inquiry is already saved,
 * so a failed email is logged, not shown to the visitor.
 */
export async function sendInquiryEmail({
  inquiryId,
  inquiry,
  to,
}: SendInquiryEmailInput): Promise<boolean> {
  const { RESEND_API_KEY, CONTACT_FROM_EMAIL } = getServerEnv();
  if (!RESEND_API_KEY) {
    console.warn(`[contact] RESEND_API_KEY is not set, so no email for ${inquiryId}.`);
    return false;
  }

  const { subject, text, html } = inquiryEmail(inquiry);
  try {
    const response = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
        "Idempotency-Key": inquiryId,
      },
      body: JSON.stringify({
        from: CONTACT_FROM_EMAIL || RESEND_TEST_SENDER,
        to: [to],
        reply_to: inquiry.email,
        subject,
        text,
        html,
      }),
      signal: AbortSignal.timeout(EMAIL_TIMEOUT_MS),
    });
    if (!response.ok) {
      console.error(
        `[contact] Resend refused the email for ${inquiryId}: ${response.status} ${await response.text()}`,
      );
      return false;
    }
    return true;
  } catch (error) {
    console.error(`[contact] Couldn't reach Resend for ${inquiryId}:`, error);
    return false;
  }
}
