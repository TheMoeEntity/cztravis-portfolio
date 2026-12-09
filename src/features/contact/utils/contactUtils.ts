import type { z } from "zod";

import { MIN_FILL_SECONDS } from "@/constants/contact";
import type {
  BotCheckInput,
  ContactField,
  ContactFieldErrors,
  ContactValues,
  FieldErrorAttributes,
  InquiryEmail,
  InquiryInput,
} from "@/features/contact/types";
import { escapeHtml, singleLine } from "@/lib/utils/textUtils";

const FIELDS: readonly ContactField[] = ["name", "email", "projectType", "message"];

/** The four fields from a submission, as strings (a missing field is ""). */
export function readContactValues(formData: FormData): ContactValues {
  const read = (field: ContactField) => {
    const value = formData.get(field);
    return typeof value === "string" ? value : "";
  };
  return {
    name: read("name"),
    email: read("email"),
    projectType: read("projectType"),
    message: read("message"),
  };
}

/** The first message for each field that failed. */
export function toFieldErrors(error: z.ZodError): ContactFieldErrors {
  const errors: ContactFieldErrors = {};
  for (const issue of error.issues) {
    const field = issue.path[0];
    if (typeof field === "string" && (FIELDS as readonly string[]).includes(field)) {
      errors[field as ContactField] ??= issue.message;
    }
  }
  return errors;
}

/** The first field with an error, in the order the form shows them. */
export function firstInvalidField(errors: ContactFieldErrors): ContactField | null {
  return FIELDS.find((field) => errors[field]) ?? null;
}

/**
 * True for submissions that look automated: the hidden honeypot was filled
 * in, or the form was sent faster than a person could type. Without
 * JavaScript there's no start time, so only the honeypot applies.
 */
export function isLikelyBot({ honeypot, startedAt, now }: BotCheckInput): boolean {
  if (honeypot.trim() !== "") return true;
  const started = Number(startedAt);
  if (!startedAt || !Number.isFinite(started)) return false;
  return now - started < MIN_FILL_SECONDS * 1000;
}

/**
 * The visitor's IP from the proxy headers. On Vercel the first entry of
 * x-forwarded-for is set by Vercel itself, so the visitor can't fake it.
 */
export function clientIp(headers: Pick<Headers, "get">): string {
  const forwarded = headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || headers.get("x-real-ip")?.trim() || "unknown";
}

/** The notification email. Every value is the visitor's, so all of it is escaped. */
export function inquiryEmail(inquiry: InquiryInput): InquiryEmail {
  const name = singleLine(inquiry.name);
  const projectType = singleLine(inquiry.projectType);
  const subject = `New inquiry: ${projectType} from ${name}`;
  const text = [
    `Name: ${name}`,
    `Email: ${inquiry.email}`,
    `Project type: ${projectType}`,
    "",
    inquiry.message,
    "",
    "Reply to this email to answer them directly. It's also saved in the Studio, under Inquiries.",
  ].join("\n");
  const html = `<p><strong>Name:</strong> ${escapeHtml(name)}<br><strong>Email:</strong> ${escapeHtml(inquiry.email)}<br><strong>Project type:</strong> ${escapeHtml(projectType)}</p><p style="white-space:pre-wrap">${escapeHtml(inquiry.message)}</p><p style="color:#8e7f6c">Reply to this email to answer them directly. It's also saved in the Studio, under Inquiries.</p>`;
  return { subject, text, html };
}

/** Id of a field's error message. */
export function fieldErrorId(fieldId: string): string {
  return `${fieldId}-error`;
}

/** Marks a field invalid and points it at its message, or does nothing without an error. */
export function fieldErrorProps(fieldId: string, error: string | undefined): FieldErrorAttributes {
  return {
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? fieldErrorId(fieldId) : undefined,
  };
}
