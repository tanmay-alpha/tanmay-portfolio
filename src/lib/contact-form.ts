/**
 * Contact form limits, shared by the API schema (authoritative) and the
 * client-side pre-check (so users see field errors before a round trip and
 * the client bundle does not need zod).
 */
export const CONTACT_LIMITS = {
  nameMax: 120,
  emailMax: 200,
  messageMin: 10,
  messageMax: 5000,
} as const;

export type ContactField = "name" | "email" | "message";
export type ContactFieldErrors = Partial<Record<ContactField, string>>;

export const CONTACT_MESSAGES = {
  nameRequired: "Name is required",
  nameTooLong: `Name must be at most ${CONTACT_LIMITS.nameMax} characters`,
  emailInvalid: "Enter a valid email address",
  emailTooLong: `Email must be at most ${CONTACT_LIMITS.emailMax} characters`,
  messageTooShort: `Message must be at least ${CONTACT_LIMITS.messageMin} characters`,
  messageTooLong: `Message must be at most ${CONTACT_LIMITS.messageMax} characters`,
} as const;

// Deliberately loose: the server's zod email check is authoritative.
const EMAIL_SHAPE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactFields(fields: {
  name: string;
  email: string;
  message: string;
}): ContactFieldErrors {
  const errors: ContactFieldErrors = {};
  const name = fields.name.trim();
  const email = fields.email.trim();
  const message = fields.message.trim();

  if (!name) errors.name = CONTACT_MESSAGES.nameRequired;
  else if (name.length > CONTACT_LIMITS.nameMax) errors.name = CONTACT_MESSAGES.nameTooLong;

  if (!EMAIL_SHAPE.test(email)) errors.email = CONTACT_MESSAGES.emailInvalid;
  else if (email.length > CONTACT_LIMITS.emailMax) errors.email = CONTACT_MESSAGES.emailTooLong;

  if (message.length < CONTACT_LIMITS.messageMin) errors.message = CONTACT_MESSAGES.messageTooShort;
  else if (message.length > CONTACT_LIMITS.messageMax) errors.message = CONTACT_MESSAGES.messageTooLong;

  return errors;
}

/**
 * Map API validation issues ({ path, message }[]) onto form fields so
 * server-side rejections show next to the right input.
 */
export function fieldErrorsFromIssues(issues: unknown): ContactFieldErrors {
  const errors: ContactFieldErrors = {};
  if (!Array.isArray(issues)) return errors;
  for (const issue of issues) {
    if (!issue || typeof issue !== "object") continue;
    const { path, message } = issue as { path?: unknown; message?: unknown };
    const field: unknown = Array.isArray(path) ? path[0] : undefined;
    if (
      (field === "name" || field === "email" || field === "message") &&
      typeof message === "string" &&
      !errors[field]
    ) {
      errors[field] = message;
    }
  }
  return errors;
}
