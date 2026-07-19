type BasicAuthConfig = {
  enabled: boolean;
  username: string | null;
  password: string | null;
  realm: string;
  bypassWechat: boolean;
};

/**
 * Normalizes a process env value into a trimmed non-empty string.
 * @param {string | undefined} value - The raw environment value.
 * @returns {string | null} The trimmed string, or null when the value is empty.
 */
function asNonEmptyString(value: string | undefined): string | null {
  if (typeof value !== "string") {
    return null;
  }

  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

/**
 * Converts common truthy string values into a boolean flag.
 * @param {string | undefined} value - The raw environment value.
 * @param {boolean} [defaultValue=false] - The value to use when the env var is omitted or invalid.
 * @returns {boolean} True when the value represents an enabled flag.
 */
function asBooleanFlag(
  value: string | undefined,
  defaultValue = false,
): boolean {
  const normalized = asNonEmptyString(value)?.toLowerCase();
  if (!normalized) {
    return defaultValue;
  }

  if (
    normalized === "1" ||
    normalized === "true" ||
    normalized === "yes" ||
    normalized === "on"
  ) {
    return true;
  }

  if (
    normalized === "0" ||
    normalized === "false" ||
    normalized === "no" ||
    normalized === "off"
  ) {
    return false;
  }

  return defaultValue;
}

/**
 * Resolves the Basic Auth middleware configuration from runtime environment variables.
 * @param {NodeJS.ProcessEnv} [source=process.env] - The environment source to read from.
 * @returns {BasicAuthConfig} The normalized middleware configuration.
 */
export function resolveBasicAuthConfig(
  source: NodeJS.ProcessEnv = process.env,
): BasicAuthConfig {
  return {
    enabled: asBooleanFlag(source.BASIC_AUTH_ENABLED),
    username: asNonEmptyString(source.BASIC_AUTH_USERNAME),
    password: asNonEmptyString(source.BASIC_AUTH_PASSWORD),
    realm: asNonEmptyString(source.BASIC_AUTH_REALM) ?? "Restricted Area",
    bypassWechat: asBooleanFlag(source.BASIC_AUTH_BYPASS_WECHAT, true),
  };
}

/**
 * Checks whether the middleware has a complete username/password pair configured.
 * @param {BasicAuthConfig} config - The normalized Basic Auth configuration.
 * @returns {boolean} True when both username and password are available.
 */
export function hasValidBasicAuthCredentials(config: BasicAuthConfig): boolean {
  return Boolean(config.username && config.password);
}
