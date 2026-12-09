import { z } from "zod";

import { CONTACT_LIMITS } from "@/constants/contact";
import { CONTACT_MESSAGES } from "@/constants/copy";

/**
 * The contact form's rules, used twice: in the browser for instant feedback,
 * and in the server action, which is the one that counts. A server action is
 * a public endpoint; anyone can post to it without the form.
 */
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, CONTACT_MESSAGES.nameRequired)
    .max(CONTACT_LIMITS.nameMax, CONTACT_MESSAGES.nameTooLong),
  email: z
    .string()
    .trim()
    .max(CONTACT_LIMITS.emailMax, CONTACT_MESSAGES.emailInvalid)
    .pipe(z.email(CONTACT_MESSAGES.emailInvalid)),
  projectType: z
    .string()
    .trim()
    .min(1, CONTACT_MESSAGES.projectTypeRequired)
    .max(CONTACT_LIMITS.projectTypeMax, CONTACT_MESSAGES.projectTypeRequired),
  message: z
    .string()
    .trim()
    .min(CONTACT_LIMITS.messageMin, CONTACT_MESSAGES.messageTooShort)
    .max(CONTACT_LIMITS.messageMax, CONTACT_MESSAGES.messageTooLong),
});
