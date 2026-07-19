export const DEFAULT_BFF_BASE_URL =
  "https://mh-service.vercel.app";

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

/**
 * Resolves the BFF base URL for server-side code.
 *
 * Server-only variables are preferred so ACA runtime injection and XM Cloud
 * build-time configuration can be managed independently from browser-exposed
 * `NEXT_PUBLIC_*` variables.
 *
 * Preferred resolution order:
 * 1. MH_BFF_BASE_URL_RUNTIME
 * 2. MH_BFF_BASE_URL_BUILD
 * 3. Legacy fallbacks kept during migration
 * 4. Default MH dev BFF
 *
 * @param {NodeJS.ProcessEnv} [source=process.env] - Environment source.
 * @returns {string} Base URL without a trailing slash.
 */
export function resolveBffBaseUrl(
  source: NodeJS.ProcessEnv = process.env,
): string {
  const baseUrl =
    asHttpBaseUrl(source.MH_BFF_BASE_URL_RUNTIME) ??
    asHttpBaseUrl(source.MH_BFF_BASE_URL_BUILD) ??
    asHttpBaseUrl(source.BFF_API_PROXY_TARGET) ??
    asHttpBaseUrl(source.MH_BFF_BASE_URL) ??
    DEFAULT_BFF_BASE_URL;

  return baseUrl;
}

/**
 * Resolves the DAB API prefix used when proxying BFF requests.
 * @param {NodeJS.ProcessEnv} [source=process.env] - Environment source.
 * @returns {string} Normalized prefix beginning with `/`.
 */
export function resolveDabApiPrefix(
  source: NodeJS.ProcessEnv = process.env,
): string {
  const configured =
    asNonEmptyString(source.NEXT_PUBLIC_DAB_API_PREFIX) ?? "/dab";

  if (!configured.startsWith("/")) {
    return `/${configured}`.replace(/\/$/, "");
  }

  return configured.replace(/\/$/, "");
}
