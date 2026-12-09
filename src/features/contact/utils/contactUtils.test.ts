import { describe, expect, it } from "vitest";

import { CONTACT_MESSAGES } from "@/constants/copy";
import { contactSchema } from "@/features/contact/schema";
import {
  clientIp,
  firstInvalidField,
  inquiryEmail,
  isLikelyBot,
  readContactValues,
  toFieldErrors,
} from "@/features/contact/utils/contactUtils";

const VALID = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  projectType: "Poster design",
  message: "A poster for a small gig at the end of the month.",
};

function errorsFor(values: Record<string, unknown>) {
  const result = contactSchema.safeParse(values);
  return result.success ? {} : toFieldErrors(result.error);
}

describe("contactSchema", () => {
  it("accepts a complete submission and trims it", () => {
    const result = contactSchema.safeParse({ ...VALID, name: "  Ada Lovelace  " });
    expect(result.success && result.data.name).toBe("Ada Lovelace");
  });

  it("names the fix for every empty field", () => {
    expect(errorsFor({ name: " ", email: "", projectType: "", message: "" })).toEqual({
      name: CONTACT_MESSAGES.nameRequired,
      email: CONTACT_MESSAGES.emailInvalid,
      projectType: CONTACT_MESSAGES.projectTypeRequired,
      message: CONTACT_MESSAGES.messageTooShort,
    });
  });

  it("rejects malformed emails, short messages and oversized fields", () => {
    expect(errorsFor({ ...VALID, email: "ada@" }).email).toBe(CONTACT_MESSAGES.emailInvalid);
    expect(errorsFor({ ...VALID, message: "Hi" }).message).toBe(CONTACT_MESSAGES.messageTooShort);
    expect(errorsFor({ ...VALID, name: "a".repeat(101) }).name).toBe(CONTACT_MESSAGES.nameTooLong);
    expect(errorsFor({ ...VALID, message: "a".repeat(5001) }).message).toBe(
      CONTACT_MESSAGES.messageTooLong,
    );
  });

  it("rejects non-string values posted by hand", () => {
    expect(errorsFor({ ...VALID, name: 42 }).name).toBeDefined();
  });
});

describe("readContactValues", () => {
  it("reads the four fields and turns missing or file values into empty strings", () => {
    const data = new FormData();
    data.set("name", "Ada");
    data.set("message", new Blob(["x"]));
    expect(readContactValues(data)).toEqual({
      name: "Ada",
      email: "",
      projectType: "",
      message: "",
    });
  });
});

describe("firstInvalidField", () => {
  it("follows the form's order, not the error object's", () => {
    expect(firstInvalidField({ message: "x", email: "y" })).toBe("email");
    expect(firstInvalidField({})).toBeNull();
  });
});

describe("isLikelyBot", () => {
  const now = 1_000_000;
  it("flags a filled honeypot", () => {
    expect(isLikelyBot({ honeypot: "https://spam.example", startedAt: "", now })).toBe(true);
  });
  it("flags a form sent faster than a person could type", () => {
    expect(isLikelyBot({ honeypot: "", startedAt: String(now - 1500), now })).toBe(true);
  });
  it("lets a normal, unhurried submission through, with or without JavaScript", () => {
    expect(isLikelyBot({ honeypot: "", startedAt: String(now - 30_000), now })).toBe(false);
    expect(isLikelyBot({ honeypot: "", startedAt: "", now })).toBe(false);
    expect(isLikelyBot({ honeypot: "", startedAt: "garbage", now })).toBe(false);
  });
});

describe("clientIp", () => {
  const headers = (entries: Record<string, string>) => new Headers(entries);
  it("takes the first x-forwarded-for entry, then x-real-ip", () => {
    expect(clientIp(headers({ "x-forwarded-for": "203.0.113.7, 10.0.0.1" }))).toBe("203.0.113.7");
    expect(clientIp(headers({ "x-real-ip": "198.51.100.2" }))).toBe("198.51.100.2");
    expect(clientIp(headers({}))).toBe("unknown");
  });
});

describe("inquiryEmail", () => {
  const email = inquiryEmail({
    ...VALID,
    name: "Eve\nBcc: victim@example.com",
    message: '<script>alert("x")</script>\nSecond line',
    submittedAt: "2026-12-09T10:00:00.000Z",
    ipHash: "abc",
  });

  it("keeps the subject on one line, whatever the visitor typed", () => {
    expect(email.subject).toBe("New inquiry: Poster design from Eve Bcc: victim@example.com");
    expect(email.subject).not.toMatch(/\n/);
  });

  it("escapes the visitor's text in the HTML version", () => {
    expect(email.html).not.toContain("<script>");
    expect(email.html).toContain("&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;");
  });

  it("keeps the message as typed in the plain-text version", () => {
    expect(email.text).toContain('<script>alert("x")</script>\nSecond line');
  });
});
