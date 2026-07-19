/**
 * Base URL used by sdk-api adapters. In the browser this stays same-origin so
 * client code can hit app-local proxy routes instead of external BFF origins.
 */
function getBffBaseUrl(): string {
  if (typeof window !== "undefined") {
    return "";
  }

  const env = process.env.PORT?.trim() || "3000";
  return `http://127.0.0.1:${env}`;
}

export const BFF_BASE_URL = getBffBaseUrl();
