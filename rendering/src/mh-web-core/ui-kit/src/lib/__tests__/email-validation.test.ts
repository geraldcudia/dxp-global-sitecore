import {
  isBackendEmailValidationMessage,
  isValidEmailAddress,
} from "../email-validation";

test("isValidEmailAddress accepts standard email addresses", () => {
  expect(isValidEmailAddress("member@example.com")).toBe(true);
  expect(isValidEmailAddress("member.name+tag@example.co.th")).toBe(true);
});

test("isValidEmailAddress rejects malformed domains that previously slipped through", () => {
  expect(isValidEmailAddress("member@example..com")).toBe(false);
  expect(isValidEmailAddress("member@-example.com")).toBe(false);
  expect(isValidEmailAddress("member@example")).toBe(false);
});

test("isBackendEmailValidationMessage detects raw backend email format messages", () => {
  expect(
    isBackendEmailValidationMessage('data/email must match format "email"'),
  ).toBe(true);
  expect(isBackendEmailValidationMessage("Invalid email")).toBe(true);
  expect(
    isBackendEmailValidationMessage("Unexpected error while requesting password reset"),
  ).toBe(false);
});
