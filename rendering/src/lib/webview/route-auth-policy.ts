const DEFAULT_AUTH_REQUIRED_PATTERNS = [
  "/booking/**",
  "/bookings/**",
  "/confirmation/**",
  "/dashboard/**",
  "/documents/**",
  "/financials/**",
  "/inbox/**",
  "/my-profile/**",
  "/membership/benefits/**",
  "/home---personalized",
  "/personalisation-quiz-result/**",
  "/personalized-quiz-result/**",
  "/point-conversion/**",
  "/point-redemption/**",
  "/pointredemption/**",
  "/pointredemptionofferdetail",
  "/pointredemptionlandingpage",
  "/pointredemptionpaymentstep1",
  "/points-conversion/**",
  "/points-redemption/**",
  "/quiz/**",
  "/wishlist/**",
];

const SITE_LOCALE_SEGMENT_PATTERN = /^[a-z]{2}(?:-[a-z]{2})?$/i;

function asNonEmptyString(value: string | null | undefined): string | null {
  if (typeof value !== "string") {
    return null;
  }

  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function splitCsv(value: string | null | undefined): string[] {
  const trimmed = asNonEmptyString(value);
  if (!trimmed) {
    return [];
  }

  return trimmed
    .split(",")
    .map((item) => item.trim())
    .filter((item) => item.length > 0);
}

export function normalizeWebRoutePathname(pathname: string): string {
  const segments = pathname.split("/").filter(Boolean);

  if (
    segments.length >= 2 &&
    SITE_LOCALE_SEGMENT_PATTERN.test(segments[1] ?? "")
  ) {
    return `/${segments.slice(2).join("/")}` || "/";
  }

  if (
    segments.length >= 1 &&
    SITE_LOCALE_SEGMENT_PATTERN.test(segments[0] ?? "")
  ) {
    return `/${segments.slice(1).join("/")}` || "/";
  }

  return pathname.startsWith("/") ? pathname : `/${pathname}`;
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/gu, "\\$&");
}

function patternSegmentToRegExp(segment: string): string {
  return escapeRegExp(segment).replace(/\\\*/gu, "[^/]*");
}

function patternToRegExp(pattern: string): RegExp {
  const normalizedPattern = normalizeWebRoutePathname(pattern);
  const segments = normalizedPattern.split("/").filter(Boolean);

  if (segments.length === 0) {
    return /^\/?$/i;
  }

  const normalized = segments
    .map((segment) =>
      segment === "**" ? "(?:/.*)?" : `/${patternSegmentToRegExp(segment)}`,
    )
    .join("");

  return new RegExp(`^${normalized}/?$`, "i");
}

export function matchesWebRoutePattern(
  pattern: string,
  pathname: string,
): boolean {
  return patternToRegExp(pattern).test(normalizeWebRoutePathname(pathname));
}

export function getWebRouteAuthRequiredPatterns(): string[] {
  const configured = splitCsv(process.env.MH_WEBVIEW_AUTH_REQUIRED_PATTERNS);
  return configured.length > 0 ? configured : DEFAULT_AUTH_REQUIRED_PATTERNS;
}

export function isWebRouteAuthRequired(pathname: string): boolean {
  const normalizedPathname = normalizeWebRoutePathname(pathname);

  return getWebRouteAuthRequiredPatterns().some((pattern) =>
    matchesWebRoutePattern(pattern, normalizedPathname),
  );
}
