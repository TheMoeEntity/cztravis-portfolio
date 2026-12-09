import { CONTACT_FORM_LABELS } from "@/constants/copy";
import { FormField } from "@/features/contact/components/FormField";
import type { ContactFormProps } from "@/features/contact/types";

const FIELD_CLASS = "w-full bg-transparent text-body-lg outline-none";
/* Figma: a 52px row for one-line fields, a 140px box for the message. */
const LINE_FIELD_CLASS = `${FIELD_CLASS} h-13`;

/**
 * Contact → the form, UI only. Phase 5 adds the server action (validation,
 * spam protection, saving the inquiry, then email).
 *
 * Until then the button is type="button" and there is no submit button, so
 * the browser can't submit the form on Enter either. A form without an
 * action would send a GET to this page and put the visitor's name, email and
 * message in the URL, which ends up in logs and history.
 */
export function ContactForm({ projectTypes }: ContactFormProps) {
  return (
    <form className="flex flex-col gap-8" noValidate>
      <FormField id="contact-name" label={CONTACT_FORM_LABELS.name}>
        <input
          id="contact-name"
          name="name"
          autoComplete="name"
          required
          className={LINE_FIELD_CLASS}
        />
      </FormField>
      <FormField id="contact-email" label={CONTACT_FORM_LABELS.email}>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          className={LINE_FIELD_CLASS}
        />
      </FormField>
      <FormField id="contact-type" label={CONTACT_FORM_LABELS.projectType}>
        <select
          id="contact-type"
          name="projectType"
          className={`${LINE_FIELD_CLASS} appearance-none`}
        >
          {projectTypes.map((type) => (
            <option key={type} value={type} className="bg-bg">
              {type}
            </option>
          ))}
        </select>
      </FormField>
      <FormField id="contact-message" label={CONTACT_FORM_LABELS.message}>
        <textarea
          id="contact-message"
          name="message"
          required
          className={`${FIELD_CLASS} h-35 resize-none py-3.5`}
        />
      </FormField>
      <button
        type="button"
        className="self-start bg-ink px-10 py-4 text-ui text-bg transition-opacity hover:opacity-90"
      >
        {CONTACT_FORM_LABELS.send}
      </button>
    </form>
  );
}
