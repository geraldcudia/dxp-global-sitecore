import assert from "node:assert/strict";
import test from "node:test";

import {
  isBackendEmailValidationMessage,
  isValidEmailAddress,
} from "../email-validation";

test("isValidEmailAddress accepts standard email addresses", () => {
  assert.equal(isValidEmailAddress("member@example.com"), true);
  assert.equal(isValidEmailAddress("member.name+tag@example.co.th"), true);
});

test("isValidEmailAddress rejects malformed domains that previously slipped through", () => {
  assert.equal(isValidEmailAddress("member@example..com"), false);
  assert.equal(isValidEmailAddress("member@-example.com"), false);
  assert.equal(isValidEmailAddress("member@example"), false);
});

test("isBackendEmailValidationMessage detects raw backend email format messages", () => {
  assert.equal(
    isBackendEmailValidationMessage('data/email must match format "email"'),
    true,
  );
  assert.equal(isBackendEmailValidationMessage("Invalid email"), true);
  assert.equal(
    isBackendEmailValidationMessage("Unexpected error while requesting password reset"),
    false,
  );
});
