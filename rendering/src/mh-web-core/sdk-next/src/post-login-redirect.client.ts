"use client";

const POST_LOGIN_REDIRECT_COOKIE = "mh_post_login_redirect";
const POST_LOGIN_REDIRECT_MAX_AGE_SECONDS = 60 * 30;
const AUTH_ENTRY_ROUTES = new Set([
  "login",
  "account-activation",
  "accept-invitation",
  "forgot-password",
  "reset-password",
  "create-password",
]);
const DEFAULT_SITE_NAME =
  process.env.NEXT_PUBLIC_DEFAULT_SITE_NAME?.trim().toLowerCase() || null;

function normalizeRelativeUrl(value: string | null | undefined): string | null {
  if (typeof value !== "string") {
    return null;
  }

  const trimmed = value.trim();
  if (!trimmed) {
    return null;
  }

  if (trimmed.startsWith("//")) {
    return null;
  }

  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed)) {
    return null;
  }

  if (!trimmed.startsWith("/")) {
    return null;
  }

  return trimmed;
}

function deriveLandingPathFromPathname(pathname: string): string {
  const cleanPathname = pathname.split("?")[0] ?? "";
  const segments = cleanPathname.split("/").filter(Boolean);
  const isDefaultSitePrefixed =
    Boolean(DEFAULT_SITE_NAME) &&
    segments[0]?.toLowerCase() === DEFAULT_SITE_NAME &&
    segments.length >= 2;

  const normalizeLandingPath = (site: string, locale?: string): string => {
    if (isDefaultSitePrefixed && locale) {
      return `/${locale}`;
    }

    return locale ? `/${site}/${locale}` : `/${site}`;
  };

  const authRouteIndex = segments.findIndex((segment) =>
    AUTH_ENTRY_ROUTES.has(segment)
  );
  if (authRouteIndex >= 0) {
    if (authRouteIndex >= 2) {
      return normalizeLandingPath(segments[0], segments[1]);
    }
    if (authRouteIndex >= 1) {
      return normalizeLandingPath(segments[0]);
    }
    return "/";
  }

  if (segments.length >= 2) {
    return normalizeLandingPath(segments[0], segments[1]);
  }

  if (segments.length === 1) {
    return `/${segments[0]}`;
  }

  return "/";
}

function getCookieValue(name: string): string | null {
  if (typeof document === "undefined") {
    return null;
  }

  const escapedName = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = document.cookie.match(
    new RegExp(`(?:^|;\\s*)${escapedName}=([^;]*)`)
  );
  if (!match) {
    return null;
  }

  try {
    return decodeURIComponent(match[1]);
  } catch {
    return match[1];
  }
}

function setCookieValue(name: string, value: string, maxAgeSeconds: number): void {
  if (typeof document === "undefined") {
    return;
  }

  const isSecure = typeof window !== "undefined" && window.location.protocol === "https:";
  const securePart = isSecure ? "; Secure" : "";
  document.cookie = `${name}=${encodeURIComponent(
    value
  )}; Path=/; Max-Age=${maxAgeSeconds}; SameSite=Lax${securePart}`;
}

function clearCookieValue(name: string): void {
  if (typeof document === "undefined") {
    return;
  }

  document.cookie = `${name}=; Path=/; Max-Age=0; SameSite=Lax`;
}

export function shouldTrackPostLoginReturnUrl(pathname: string): boolean {
  if (!pathname || !pathname.startsWith("/")) {
    return false;
  }

  const segments = pathname.split("?")[0].split("/").filter(Boolean);
  if (segments.some((segment) => AUTH_ENTRY_ROUTES.has(segment))) {
    return false;
  }

  if (
    pathname.startsWith("/api/") ||
    pathname.startsWith("/_next/")
  ) {
    return false;
  }

  return true;
}

export function rememberPostLoginReturnUrl(targetUrl: string): void {
  const normalized = normalizeRelativeUrl(targetUrl);
  if (!normalized) {
    return;
  }

  setCookieValue(
    POST_LOGIN_REDIRECT_COOKIE,
    normalized,
    POST_LOGIN_REDIRECT_MAX_AGE_SECONDS
  );
}

export function consumePostLoginReturnUrl(): string | null {
  const cookieValue = normalizeRelativeUrl(
    getCookieValue(POST_LOGIN_REDIRECT_COOKIE)
  );
  clearCookieValue(POST_LOGIN_REDIRECT_COOKIE);
  return cookieValue;
}

export function readPostLoginReturnUrl(): string | null {
  return normalizeRelativeUrl(getCookieValue(POST_LOGIN_REDIRECT_COOKIE));
}

export function clearPostLoginReturnUrl(): void {
  clearCookieValue(POST_LOGIN_REDIRECT_COOKIE);
}

export function resolvePostLoginRedirectTarget(input: {
  loginSuccessRedirectUrl?: string;
  callbackUrlFromQuery?: string;
}): string {
  const fromCookie = readPostLoginReturnUrl();
  if (fromCookie) {
    return fromCookie;
  }

  const fromSitecore = normalizeRelativeUrl(input.loginSuccessRedirectUrl);
  if (fromSitecore) {
    return fromSitecore;
  }

  const fromQuery = normalizeRelativeUrl(input.callbackUrlFromQuery);
  if (fromQuery) {
    return fromQuery;
  }

  if (typeof window !== "undefined") {
    return deriveLandingPathFromPathname(window.location.pathname || "/");
  }

  return "/";
}
