import { normalizeWebRoutePathname } from "./route-auth-policy";

const AUTH_ENTRY_ROUTE_SEGMENTS = new Set([
  "login",
  "account-activation",
  "accept-invitation",
  "forgot-password",
  "reset-password",
  "create-password",
]);

type SearchParamValue = string | string[] | undefined;

function pickFirst(value: SearchParamValue): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

function isInternalPagePath(pathname: string): boolean {
  return !(
    pathname.startsWith("/api/") ||
    pathname.startsWith("/_next/") ||
    pathname === "/api" ||
    pathname === "/_next"
  );
}

function isAuthEntryPath(pathname: string): boolean {
  const normalized = normalizeWebRoutePathname(pathname);
  return normalized
    .split("/")
    .filter(Boolean)
    .some((segment) => AUTH_ENTRY_ROUTE_SEGMENTS.has(segment.toLowerCase()));
}

export function isLoginPagePath(pathSegments: readonly string[]): boolean {
  return (
    pathSegments.length === 1 && pathSegments[0]?.toLowerCase() === "login"
  );
}

export function normalizeLoginCallbackUrl(
  value: SearchParamValue,
): string | null {
  const rawValue = pickFirst(value);
  if (typeof rawValue !== "string") {
    return null;
  }

  const trimmed = rawValue.trim();
  if (!trimmed || trimmed.startsWith("//")) {
    return null;
  }

  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed)) {
    return null;
  }

  if (!trimmed.startsWith("/")) {
    return null;
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed, "https://mh.local");
  } catch {
    return null;
  }

  const pathname = parsed.pathname;
  if (!isInternalPagePath(pathname) || isAuthEntryPath(pathname)) {
    return null;
  }

  return `${pathname}${parsed.search}${parsed.hash}`;
}

export function resolveAuthenticatedLoginRedirect(input: {
  callbackUrl: SearchParamValue;
  site: string;
  locale: string;
}): string {
  return (
    normalizeLoginCallbackUrl(input.callbackUrl) ??
    `/${input.site}/${input.locale}/`
  );
}
