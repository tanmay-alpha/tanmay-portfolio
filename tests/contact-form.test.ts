import assert from "node:assert/strict";
import { test } from "node:test";

import { fieldErrorsFromIssues, validateContactFields } from "../src/lib/contact-form.ts";

test("validateContactFields flags each invalid field and accepts trimmed valid input", () => {
  assert.deepEqual(
    Object.keys(validateContactFields({ name: "  ", email: "nope", message: " short " })).sort(),
    ["email", "message", "name"],
  );
  assert.deepEqual(
    validateContactFields({ name: " Ada ", email: " ada@example.test ", message: "  long enough message  " }),
    {},
  );
  assert.ok(validateContactFields({ name: "n".repeat(121), email: "a@b.co", message: "m".repeat(10) }).name);
  assert.ok(validateContactFields({ name: "n", email: "a@b.co", message: "m".repeat(5001) }).message);
});

test("fieldErrorsFromIssues keeps the first message per known field and ignores the rest", () => {
  assert.deepEqual(
    fieldErrorsFromIssues([
      { path: ["email"], message: "Enter a valid email address" },
      { path: ["email"], message: "second" },
      { path: ["turnstileToken"], message: "ignored" },
      null,
    ]),
    { email: "Enter a valid email address" },
  );
  assert.deepEqual(fieldErrorsFromIssues("not an array"), {});
});
