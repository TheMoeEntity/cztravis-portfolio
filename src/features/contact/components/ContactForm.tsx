"use client";

import { useActionState, useEffect, useRef, useState, type FormEvent } from "react";

import { CONTACT_LIMITS, HONEYPOT_FIELD, STARTED_AT_FIELD } from "@/constants/contact";
import { CONTACT_FORM_LABELS, CONTACT_MESSAGES } from "@/constants/copy";
import { submitInquiry } from "@/features/contact/actions/contactActions";
import { ContactSuccess } from "@/features/contact/components/ContactSuccess";
import { FormField } from "@/features/contact/components/FormField";
import { contactSchema } from "@/features/contact/schema";
import type {
  ContactField,
  ContactFieldErrors,
  ContactFormProps,
  ContactFormState,
} from "@/features/contact/types";
import {
  fieldErrorProps,
  firstInvalidField,
  readContactValues,
  toFieldErrors,
} from "@/features/contact/utils/contactUtils";

const FIELD_CLASS = "w-full bg-transparent text-body-lg outline-none";
/* Figma: a 52px row for one-line fields, a 140px box for the message. */
const LINE_FIELD_CLASS = `${FIELD_CLASS} h-13`;

const FIELD_IDS: Record<ContactField, string> = {
  name: "contact-name",
  email: "contact-email",
  projectType: "contact-type",
  message: "contact-message",
};

const INITIAL_STATE: ContactFormState = { status: "idle" };

/**
 * Contact → the form.
 *
 * - Works before JavaScript loads: it posts straight to the server action.
 * - With JavaScript, the same zod rules run on submit for instant feedback,
 *   and the server checks again (it's the check that counts).
 * - Errors sit under each field and are announced; focus moves to the
 *   first field to fix. What was typed is kept.
 * - Two hidden fields catch bots: a honeypot people never see, and the time
 *   the form was shown (sent in under 3 seconds means a script).
 */
export function ContactForm({ projectTypes }: ContactFormProps) {
  const [state, formAction, pending] = useActionState(submitInquiry, INITIAL_STATE);
  const [clientErrors, setClientErrors] = useState<ContactFieldErrors | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const summaryRef = useRef<HTMLParagraphElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const startedAtRef = useRef<HTMLInputElement>(null);

  const serverErrors = state.status === "error" ? state.fieldErrors : {};
  const errors = clientErrors ?? serverErrors;
  const formError = clientErrors
    ? CONTACT_MESSAGES.fixErrors
    : state.status === "error"
      ? state.formError
      : undefined;
  const values = state.status === "error" ? state.values : undefined;

  /** Focus the first field to fix, or the message when the problem isn't one field. */
  function focusProblem(fieldErrors: ContactFieldErrors) {
    const field = firstInvalidField(fieldErrors);
    if (field) formRef.current?.querySelector<HTMLElement>(`#${FIELD_IDS[field]}`)?.focus();
    else summaryRef.current?.focus();
  }

  // Stamped after hydration, and again after each response (React resets
  // the form's fields once an action finishes).
  useEffect(() => {
    if (startedAtRef.current) startedAtRef.current.value = String(Date.now());
  }, [state]);

  useEffect(() => {
    if (state.status === "success") successRef.current?.focus();
    if (state.status === "error") focusProblem(state.fieldErrors);
  }, [state]);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    const result = contactSchema.safeParse(readContactValues(new FormData(event.currentTarget)));
    if (result.success) {
      setClientErrors(null);
      return;
    }
    event.preventDefault();
    const fieldErrors = toFieldErrors(result.error);
    setClientErrors(fieldErrors);
    focusProblem(fieldErrors);
  }

  if (state.status === "success") return <ContactSuccess ref={successRef} />;

  return (
    <form
      ref={formRef}
      action={formAction}
      onSubmit={onSubmit}
      noValidate
      className="relative flex flex-col gap-8"
    >
      <FormField id={FIELD_IDS.name} label={CONTACT_FORM_LABELS.name} error={errors.name}>
        <input
          id={FIELD_IDS.name}
          name="name"
          autoComplete="name"
          required
          maxLength={CONTACT_LIMITS.nameMax}
          defaultValue={values?.name}
          {...fieldErrorProps(FIELD_IDS.name, errors.name)}
          className={LINE_FIELD_CLASS}
        />
      </FormField>
      <FormField id={FIELD_IDS.email} label={CONTACT_FORM_LABELS.email} error={errors.email}>
        <input
          id={FIELD_IDS.email}
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={CONTACT_LIMITS.emailMax}
          defaultValue={values?.email}
          {...fieldErrorProps(FIELD_IDS.email, errors.email)}
          className={LINE_FIELD_CLASS}
        />
      </FormField>
      <FormField
        id={FIELD_IDS.projectType}
        label={CONTACT_FORM_LABELS.projectType}
        error={errors.projectType}
      >
        <select
          id={FIELD_IDS.projectType}
          name="projectType"
          defaultValue={values?.projectType}
          {...fieldErrorProps(FIELD_IDS.projectType, errors.projectType)}
          className={`${LINE_FIELD_CLASS} appearance-none`}
        >
          {projectTypes.map((type) => (
            <option key={type} value={type} className="bg-bg">
              {type}
            </option>
          ))}
        </select>
      </FormField>
      <FormField id={FIELD_IDS.message} label={CONTACT_FORM_LABELS.message} error={errors.message}>
        <textarea
          id={FIELD_IDS.message}
          name="message"
          required
          maxLength={CONTACT_LIMITS.messageMax}
          defaultValue={values?.message}
          {...fieldErrorProps(FIELD_IDS.message, errors.message)}
          className={`${FIELD_CLASS} h-35 resize-none py-3.5`}
        />
      </FormField>

      {/* Spam checks. Off-screen rather than display:none, which some bots skip. */}
      <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
        <label htmlFor="contact-website">Website</label>
        <input id="contact-website" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" />
      </div>
      <input ref={startedAtRef} type="hidden" name={STARTED_AT_FIELD} />

      {formError && (
        <p ref={summaryRef} tabIndex={-1} role="alert" className="text-body text-ink outline-none">
          {formError}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="self-start bg-ink px-10 py-4 text-ui text-bg transition-opacity hover:opacity-90 disabled:cursor-wait disabled:opacity-60"
      >
        {pending ? CONTACT_MESSAGES.sending : CONTACT_FORM_LABELS.send}
      </button>
    </form>
  );
}
