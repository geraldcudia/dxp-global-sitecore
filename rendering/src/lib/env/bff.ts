/**
 * Normalizes an environment variable into a non-empty string.
 * @param {string | null | undefined} value - Raw environment variable value.
 * @returns {string | null} Trimmed value or null when empty.
 */
function asNonEmptyString(value: string | null | undefined): string | null {
  if (!value) {
    return null;
  }

  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function asHttpBaseUrl(value: string | null | undefined): string | null {
  const trimmed = asNonEmptyString(value);
  if (!trimmed) {
    return null;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return null;
    }

    return trimmed.replace(/\/$/, "");
  } catch {
    return null;
  }
}

export const DEFAULT_AVAILABILITY_BASE_URL = "https://cdm-dev.minorhotelgroup.com/cch/availability";
export const DEFAULT_CONTENT_BASE_URL = "https://cdm-dev.minorhotelgroup.com/cch/content";
export const DEFAULT_MEMBER_BASE_URL = "https://cdm-dev.minorhotelgroup.com/cch/member";
export const DEFAULT_PAYMENT_BASE_URL = "https://cdm-dev.minorhotelgroup.com/cch/payment";
export const DEFAULT_RESERVATION_BASE_URL = "https://cdm-dev.minorhotelgroup.com/cch/reservation";

export function resolveAvailabilityBaseUrl(
  source: NodeJS.ProcessEnv = process.env,
): string {
  return asHttpBaseUrl(source.MH_AVAILABILITY_API_URL) ?? DEFAULT_AVAILABILITY_BASE_URL;
}

export function resolveContentBaseUrl(
  source: NodeJS.ProcessEnv = process.env,
): string {
  return asHttpBaseUrl(source.MH_CONTENT_API_URL) ?? DEFAULT_CONTENT_BASE_URL;
}

export function resolveMemberBaseUrl(
  source: NodeJS.ProcessEnv = process.env,
): string {
  return asHttpBaseUrl(source.MH_MEMBER_API_URL) ?? DEFAULT_MEMBER_BASE_URL;
}

export function resolvePaymentBaseUrl(
  source: NodeJS.ProcessEnv = process.env,
): string {
  return asHttpBaseUrl(source.MH_PAYMENT_API_URL) ?? DEFAULT_PAYMENT_BASE_URL;
}

export function resolveReservationBaseUrl(
  source: NodeJS.ProcessEnv = process.env,
): string {
  return asHttpBaseUrl(source.MH_RESERVATION_API_URL) ?? DEFAULT_RESERVATION_BASE_URL;
}
