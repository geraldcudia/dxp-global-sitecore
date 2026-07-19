const EMAIL_LOCAL_PART_PATTERN =
  /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+$/;
const EMAIL_DOMAIN_LABEL_PATTERN = /^[A-Za-z0-9-]+$/;
const BACKEND_EMAIL_VALIDATION_PATTERNS = [
  /data\/email must match format ["']email["']/i,
  /email must match format ["']email["']/i,
  /must be a valid email/i,
  /invalid email/i,
] as const;

/**
 * Validate an email address using stricter client-side rules that better match backend schema checks.
 * The validation intentionally rejects malformed domains such as consecutive dots or labels with leading/trailing hyphens.
 *
 * @param {unknown} value - Candidate email value to validate.
 * @returns {boolean} True when the value is a syntactically valid email address.
 */
export function isValidEmailAddress(value: unknown): value is string {
  if (typeof value !== "string" || value.length === 0 || /\s/.test(value)) {
    return false;
  }

  if (value.length > 254) {
    return false;
  }

  const parts = value.split("@");
  if (parts.length !== 2) {
    return false;
  }

  const [localPart, domainPart] = parts;
  if (!localPart || !domainPart || localPart.length > 64) {
    return false;
  }

  if (
    localPart.startsWith(".") ||
    localPart.endsWith(".") ||
    localPart.includes("..") ||
    !EMAIL_LOCAL_PART_PATTERN.test(localPart)
  ) {
    return false;
  }

  const domainLabels = domainPart.split(".");
  if (domainLabels.length < 2 || domainLabels.some((label) => label.length === 0)) {
    return false;
  }

  const topLevelDomain = domainLabels.at(-1);
  if (!topLevelDomain || !/^[A-Za-z]{2,63}$/.test(topLevelDomain)) {
    return false;
  }

  return domainLabels.every((label) => {
    if (
      label.length === 0 ||
      label.length > 63 ||
      label.startsWith("-") ||
      label.endsWith("-")
    ) {
      return false;
    }

    return EMAIL_DOMAIN_LABEL_PATTERN.test(label);
  });
}

/**
 * Detect raw backend/BFF email-format validation messages so the UI can map them back to a friendly invalid-email message.
 *
 * @param {string | null | undefined} message - Message returned by an API or transport layer.
 * @returns {boolean} True when the message represents an email-format validation failure.
 */
export function isBackendEmailValidationMessage(
  message: string | null | undefined,
): boolean {
  if (!message) {
    return false;
  }

  return BACKEND_EMAIL_VALIDATION_PATTERNS.some((pattern) => pattern.test(message));
}
