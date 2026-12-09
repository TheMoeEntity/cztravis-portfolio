import type { ReactNode, Ref } from "react";

import type { AvailabilityBadgeProps, SocialLinkItem } from "@/types/ui";

export interface ContactDetailsProps {
  email: string;
  availability: AvailabilityBadgeProps;
  replyTime?: string | null;
  socials: readonly SocialLinkItem[];
}

export interface ContactFormProps {
  /** Options of the "Project type" field (siteSettings → services). */
  projectTypes: readonly string[];
}

/** The four fields a visitor fills in. */
export type ContactField = "name" | "email" | "projectType" | "message";

export type ContactValues = Record<ContactField, string>;

export type ContactFieldErrors = Partial<Record<ContactField, string>>;

/**
 * What the server action returns to the form. On "error" the values come back
 * so nothing the visitor typed is lost.
 */
export type ContactFormState =
  | { status: "idle" }
  | { status: "success" }
  | {
      status: "error";
      values: ContactValues;
      fieldErrors: ContactFieldErrors;
      /** A problem with the whole submission (rate limit, server unavailable). */
      formError?: string;
    };

/** A validated inquiry, ready to save and email. */
export interface InquiryInput extends ContactValues {
  submittedAt: string;
  ipHash: string;
}

export interface BotCheckInput {
  honeypot: string;
  /** ms since epoch when the form was shown, or empty without JavaScript. */
  startedAt: string;
  now: number;
}

/** The notification email, already escaped. */
export interface InquiryEmail {
  subject: string;
  text: string;
  html: string;
}

export interface SendInquiryEmailInput {
  inquiryId: string;
  inquiry: InquiryInput;
  to: string;
}

export interface FormFieldProps {
  id: string;
  label: string;
  /** Shown under the field, and linked to it for screen readers (see fieldErrorProps). */
  error?: string;
  children: ReactNode;
}

/** ARIA attributes that tie a field to its error message. */
export interface FieldErrorAttributes {
  "aria-invalid": true | undefined;
  "aria-describedby": string | undefined;
}

export interface ContactSuccessProps {
  ref: Ref<HTMLDivElement>;
}
