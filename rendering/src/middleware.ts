import { type NextRequest } from "next/server";
import {
  AppRouterMultisiteMiddleware,
  PersonalizeMiddleware,
  RedirectsMiddleware,
  LocaleMiddleware,
} from "@sitecore-content-sdk/nextjs/middleware";
import { NextResponse } from "next/server";
import sites from ".sitecore/sites.json";
import scConfig from "sitecore.config";
import {
  hasValidBasicAuthCredentials,
  resolveBasicAuthConfig,
} from "./env/basic-auth";
import { routing } from "./i18n/routing";

const ACCEPT_INVITATION_PATH = /^\/[^/]+\/[^/]+\/accept-invitation\/?$/;
const FORGOT_PASSWORD_PATH = /^\/[^/]+\/[^/]+\/forgot-password\/?$/;
const RESET_PASSWORD_PATH = /^\/[^/]+\/[^/]+\/reset-password\/?$/;
const ROOT_ACCEPT_INVITATION_PATH = /^\/accept-invitation\/?$/;
const ROOT_FORGOT_PASSWORD_PATH = /^\/forgot-password\/?$/;
const ROOT_RESET_PASSWORD_PATH = /^\/reset-password\/?$/;
const DEV_ROUTE_PATH = /^\/[^/]+\/[^/]+\/dev(?:\/.*)?$/;
const CANONICAL_THAI_LOCALE = "th-TH";
const PREVIEW_BYPASS_COOKIE = "__prerender_bypass";
const PREVIEW_DATA_COOKIE = "__next_preview_data";
const SITE_PREFIX = "_site_";
const SITE_KEY = "sc_site";
const fallbackSiteName =
  scConfig.defaultSite ||
  sites.find(
    (site) => typeof site.name === "string" && site.name.trim().length > 0,
  )?.name ||
  process.env.NEXT_PUBLIC_DEFAULT_SITE_NAME?.trim() ||
  "MH";
const knownSiteNames = new Set(
  sites
    .map((site) => site.name?.trim())
    .filter((name): name is string => Boolean(name)),
);
const knownSiteNameByLowercase = new Map(
  Array.from(knownSiteNames).map((name) => [name.toLowerCase(), name]),
);
const normalizedFallbackSiteName = fallbackSiteName.toLowerCase();
const siteCookieAttributes = {
  secure: true,
  httpOnly: true,
  sameSite: "none" as const,
};

function normalizeLocaleSegment(value: string | undefined): string | null {
  const normalized = value?.trim().toLowerCase();
  if (!normalized) {
    return null;
  }

  if (normalized === "th" || normalized === "th-th") {
    return CANONICAL_THAI_LOCALE;
  }

  return (
    routing.locales.find((locale) => locale.toLowerCase() === normalized) ??
    null
  );
}

function shouldSkipCustomAuthPath(req: NextRequest): boolean {
  return (
    ACCEPT_INVITATION_PATH.test(req.nextUrl.pathname) ||
    FORGOT_PASSWORD_PATH.test(req.nextUrl.pathname) ||
    RESET_PASSWORD_PATH.test(req.nextUrl.pathname) ||
    DEV_ROUTE_PATH.test(req.nextUrl.pathname)
  );
}

function isRootAuthPath(pathname: string): boolean {
  return (
    ROOT_ACCEPT_INVITATION_PATH.test(pathname) ||
    ROOT_FORGOT_PASSWORD_PATH.test(pathname) ||
    ROOT_RESET_PASSWORD_PATH.test(pathname)
  );
}

/**
 * Redirects legacy reset-password URLs to the Sitecore-managed create-password route.
 * Query string is preserved automatically via cloned nextUrl.
 * @param {NextRequest} req - The incoming middleware request.
 * @returns {NextResponse | null} Redirect response when the legacy route matches, otherwise null.
 */
function redirectLegacyResetPassword(req: NextRequest): NextResponse | null {
  const { pathname } = req.nextUrl;

  if (ROOT_RESET_PASSWORD_PATH.test(pathname)) {
    const redirectUrl = req.nextUrl.clone();
    redirectUrl.pathname = "/create-password";
    return NextResponse.redirect(redirectUrl);
  }

  const localizedMatch = pathname.match(
    /^\/([^/]+)\/([^/]+)\/reset-password\/?$/,
  );
  if (!localizedMatch) {
    return null;
  }

  const [, site, locale] = localizedMatch;
  const redirectUrl = req.nextUrl.clone();
  redirectUrl.pathname = `/${site}/${locale}/create-password`;
  return NextResponse.redirect(redirectUrl);
}

/**
 * Redirects legacy Thai locale segments to the canonical Sitecore-supported th-TH path.
 * @param {NextRequest} req - The incoming middleware request.
 * @returns {NextResponse | null} Redirect response when a legacy Thai locale segment is present.
 */
function redirectLegacyThaiLocale(req: NextRequest): NextResponse | null {
  const redirectUrl = req.nextUrl.clone();
  const segments = redirectUrl.pathname.split("/").filter(Boolean);
  if (segments.length === 0) {
    return null;
  }

  let changed = false;

  const firstLocale = normalizeLocaleSegment(segments[0]);
  if (
    firstLocale === CANONICAL_THAI_LOCALE &&
    segments[0] !== CANONICAL_THAI_LOCALE
  ) {
    segments[0] = CANONICAL_THAI_LOCALE;
    changed = true;
  }

  if (segments.length > 1) {
    const secondLocale = normalizeLocaleSegment(segments[1]);
    if (
      secondLocale === CANONICAL_THAI_LOCALE &&
      segments[1] !== CANONICAL_THAI_LOCALE
    ) {
      segments[1] = CANONICAL_THAI_LOCALE;
      changed = true;
    }
  }

  if (!changed) {
    return null;
  }

  redirectUrl.pathname = `/${segments.join("/")}`;
  return NextResponse.redirect(redirectUrl, { status: 308 });
}

/**
 * Returns the latest effective pathname after middleware rewrites.
 * @param {NextRequest} req - The incoming middleware request.
 * @param {NextResponse} res - The in-flight middleware response.
 * @returns {string} The latest pathname that downstream middleware will receive.
 */
function resolveEffectivePathname(req: NextRequest, res: NextResponse): string {
  return res.headers.get("x-sc-rewrite") ?? req.nextUrl.pathname;
}

/**
 * Determines whether the current request is in Next.js preview mode.
 * @param {NextRequest} req - The incoming middleware request.
 * @returns {boolean} True when preview cookies are present.
 */
function isPreviewRequest(req: NextRequest): boolean {
  return Boolean(
    req.cookies.get(PREVIEW_BYPASS_COOKIE)?.value ||
    req.cookies.get(PREVIEW_DATA_COOKIE)?.value,
  );
}

/**
 * Determines whether Sitecore multisite has already rewritten the request to a site-aware path.
 * @param {string} pathname - The effective pathname to inspect.
 * @returns {boolean} True when the Sitecore site prefix is already present.
 */
function hasSiteRewrite(pathname: string): boolean {
  return pathname.startsWith(`/${SITE_PREFIX}`);
}

function resolveExplicitSiteName(pathname: string): string | null {
  const firstSegment = pathname.split("/").filter(Boolean)[0];
  if (!firstSegment) {
    return null;
  }

  return (
    knownSiteNameByLowercase.get(firstSegment.toLowerCase()) ??
    (firstSegment.toLowerCase() === normalizedFallbackSiteName
      ? fallbackSiteName
      : null)
  );
}

/**
 * Determines whether the effective path already targets an explicit site route.
 * @param {string} pathname - The effective pathname to inspect.
 * @returns {boolean} True when the first path segment already matches a configured site name.
 */
function hasExplicitSiteSegment(pathname: string): boolean {
  return Boolean(resolveExplicitSiteName(pathname));
}

/**
 * Builds a clean app-router path that matches the local route convention: /{site}/{locale}/...
 * @param {string} pathname - The effective pathname after locale middleware.
 * @returns {string} The rewritten pathname that includes the site segment once.
 */
function buildDefaultSitePath(pathname: string): string {
  const normalizedPath = pathname.startsWith("/") ? pathname : `/${pathname}`;
  const firstSegment = normalizedPath.split("/").filter(Boolean)[0];
  if (firstSegment?.toLowerCase() === normalizedFallbackSiteName) {
    return normalizedPath;
  }

  const trimmedPath = normalizedPath === "/" ? "" : normalizedPath;
  return `/${fallbackSiteName}${trimmedPath}`;
}

/**
 * Applies a default-site rewrite when hostname-based site resolution fails in deployed environments.
 * @param {NextRequest} req - The incoming middleware request.
 * @param {NextResponse} res - The in-flight middleware response.
 * @returns {NextResponse} A response rewritten to the default site path.
 */
function applyDefaultSiteRewrite(
  req: NextRequest,
  res: NextResponse,
): NextResponse {
  const effectivePathname = resolveEffectivePathname(req, res);
  const rewritePath = buildDefaultSitePath(effectivePathname);
  const rewriteUrl = req.nextUrl.clone();
  rewriteUrl.pathname = rewritePath;

  const response = NextResponse.rewrite(rewriteUrl, res);
  response.headers.set("x-sc-rewrite", rewritePath);
  response.cookies.set(SITE_KEY, fallbackSiteName, siteCookieAttributes);

  return response;
}

function preserveExplicitSiteRoute(req: NextRequest, res: NextResponse): boolean {
  const effectivePathname = resolveEffectivePathname(req, res);
  const explicitSiteName = resolveExplicitSiteName(effectivePathname);

  if (!explicitSiteName) {
    return false;
  }

  res.headers.set("x-sc-rewrite", effectivePathname);
  res.cookies.set(SITE_KEY, explicitSiteName, siteCookieAttributes);
  return true;
}

/**
 * Determines whether the request should fall back to the configured default Sitecore site.
 * @param {NextRequest} req - The incoming middleware request.
 * @param {NextResponse} res - The in-flight middleware response.
 * @returns {boolean} True when no Sitecore site rewrite has been applied yet.
 */
function shouldApplyDefaultSiteRewrite(
  req: NextRequest,
  res: NextResponse,
): boolean {
  if (isPreviewRequest(req)) {
    return false;
  }

  if (isRootAuthPath(req.nextUrl.pathname)) {
    return false;
  }

  const effectivePathname = resolveEffectivePathname(req, res);
  if (hasSiteRewrite(effectivePathname)) {
    return false;
  }

  return !hasExplicitSiteSegment(effectivePathname);
}

function resolvePreferredLocaleFromCookie(req: NextRequest): string | null {
  return normalizeLocaleSegment(req.cookies.get("NEXT_LOCALE")?.value);
}

/**
 * Builds a standard HTTP 401 response that triggers the browser's Basic Auth prompt.
 * @param {string} realm - The auth realm shown in the browser credential dialog.
 * @returns {NextResponse} A 401 response with the required authentication headers.
 */
function unauthorizedResponse(realm: string): NextResponse {
  return new NextResponse("Authentication required", {
    status: 401,
    headers: {
      "WWW-Authenticate": `Basic realm="${realm}", charset="UTF-8"`,
      "Cache-Control": "no-store",
    },
  });
}

/**
 * Returns a configuration error when the feature is enabled without usable credentials.
 * @returns {NextResponse} A JSON response describing the invalid server configuration.
 */
function malformedConfigResponse(): NextResponse {
  return NextResponse.json(
    {
      status: "fail",
      message:
        "Basic Auth is enabled but BASIC_AUTH_USERNAME or BASIC_AUTH_PASSWORD is missing.",
    },
    { status: 500 },
  );
}

/**
 * Validates the incoming Authorization header against the configured Basic Auth credentials.
 * @param {NextRequest} req - The incoming middleware request.
 * @param {ReturnType<typeof resolveBasicAuthConfig>} config - The normalized Basic Auth configuration.
 * @returns {boolean} True when the request is authorized or the feature is disabled.
 */
function isAuthorizedWithBasicAuth(
  req: NextRequest,
  config: ReturnType<typeof resolveBasicAuthConfig>,
): boolean {
  if (!config.enabled) {
    return true;
  }

  if (!hasValidBasicAuthCredentials(config)) {
    return false;
  }

  const authorization = req.headers.get("authorization");
  if (!authorization?.startsWith("Basic ")) {
    return false;
  }

  try {
    const encoded = authorization.slice("Basic ".length).trim();
    const decoded = atob(encoded);
    const separatorIndex = decoded.indexOf(":");

    if (separatorIndex < 0) {
      return false;
    }

    const username = decoded.slice(0, separatorIndex);
    const password = decoded.slice(separatorIndex + 1);

    return username === config.username && password === config.password;
  } catch {
    return false;
  }
}

/**
 * Determines whether the request carries the channel marker used by the WeChat integration.
 * @param {NextRequest} req - The incoming middleware request.
 * @returns {boolean} True when the request explicitly identifies the WeChat channel.
 */
function hasWeChatChannelHeader(req: NextRequest): boolean {
  return req.headers.get("x-channel")?.trim().toLowerCase() === "wechat";
}

/**
 * Determines whether the request user agent belongs to WeChat or a WeChat mini program web-view.
 * Team-confirmed matcher:
 * - pass when the mini program web-view marker `miniProgram` is present
 * - pass when the WeChat browser marker `MicroMessenger` is present
 * - never pass for WeCom (`wxwork`)
 * @param {NextRequest} req - The incoming middleware request.
 * @returns {boolean} True when the request appears to come from a supported WeChat runtime.
 */
function isWeChatRequest(req: NextRequest): boolean {
  const userAgent = req.headers.get("user-agent")?.toLowerCase();
  if (!userAgent || userAgent.includes("wxwork")) {
    return false;
  }

  return (
    userAgent.includes("miniprogram") || userAgent.includes("micromessenger")
  );
}

/**
 * Determines whether the current request may bypass the Basic Auth gate.
 * @param {NextRequest} req - The incoming middleware request.
 * @param {ReturnType<typeof resolveBasicAuthConfig>} config - The normalized Basic Auth configuration.
 * @returns {boolean} True when an enabled bypass policy matches the current request.
 */
function shouldBypassBasicAuth(
  req: NextRequest,
  config: ReturnType<typeof resolveBasicAuthConfig>,
): boolean {
  return (
    config.bypassWechat && (hasWeChatChannelHeader(req) || isWeChatRequest(req))
  );
}

const locale = new LocaleMiddleware({
  /**
   * List of sites for site resolver to work with
   */
  sites,
  /**
   * List of all supported locales configured in routing.ts
   */
  locales: routing.locales.slice(),
  // This function determines if the middleware should be turned off on per-request basis.
  // Certain paths are ignored by default (e.g. files and Next.js API routes), but you may wish to disable more.
  // This is an important performance consideration since Next.js Edge middleware runs on every request.
  // in multilanguage scenarios, we need locale middleware to always run first to ensure locale is set and used correctly by the rest of the middlewares
  skip: (req) => shouldSkipCustomAuthPath(req),
});

const multisite = new AppRouterMultisiteMiddleware({
  /**
   * List of sites for site resolver to work with
   */
  sites,
  ...scConfig.api.edge,
  ...scConfig.multisite,
  // This function determines if the middleware should be turned off on per-request basis.
  // Certain paths are ignored by default (e.g. files and Next.js API routes), but you may wish to disable more.
  // This is an important performance consideration since Next.js Edge middleware runs on every request.
  skip: (req) => shouldSkipCustomAuthPath(req),
});

const redirects = new RedirectsMiddleware({
  /**
   * List of sites for site resolver to work with
   */
  sites,
  ...scConfig.api.edge,
  ...scConfig.api.local,
  ...scConfig.redirects,
  // This function determines if the middleware should be turned off on per-request basis.
  // Certain paths are ignored by default (e.g. Next.js API routes), but you may wish to disable more.
  // By default it is disabled while in development mode.
  // This is an important performance consideration since Next.js Edge middleware runs on every request.
  skip: (req) => shouldSkipCustomAuthPath(req),
});

const personalize = new PersonalizeMiddleware({
  /**
   * List of sites for site resolver to work with
   */
  sites,
  ...scConfig.api.edge,
  ...scConfig.personalize,
  // This function determines if the middleware should be turned off on per-request basis.
  // Certain paths are ignored by default (e.g. Next.js API routes), but you may wish to disable more.
  // By default it is disabled while in development mode.
  // This is an important performance consideration since Next.js Edge middleware runs on every request.
  skip: (req) => shouldSkipCustomAuthPath(req),
});

export async function middleware(req: NextRequest) {
  // Bypass auth and Sitecore middleware for:
  // - /healthz: Azure Container App probes hit this every 30s; blocking causes container restarts.
  // - /*.txt root files: domain verification files (e.g. Apple Pay, Google, Let's Encrypt).
  const { pathname } = req.nextUrl;
  if (pathname === "/healthz" || /^\/[^/]+\.txt$/.test(pathname)) {
    return NextResponse.next();
  }

  const legacyResetPasswordRedirect = redirectLegacyResetPassword(req);
  if (legacyResetPasswordRedirect) {
    return legacyResetPasswordRedirect;
  }

  const legacyThaiLocaleRedirect = redirectLegacyThaiLocale(req);
  if (legacyThaiLocaleRedirect) {
    return legacyThaiLocaleRedirect;
  }

  const preferredLocale = resolvePreferredLocaleFromCookie(req);
  if (
    preferredLocale &&
    preferredLocale !== routing.defaultLocale &&
    isRootAuthPath(pathname)
  ) {
    const redirectUrl = req.nextUrl.clone();
    redirectUrl.pathname = `/${preferredLocale}${pathname}`;
    return NextResponse.redirect(redirectUrl);
  }

  const basicAuthConfig = resolveBasicAuthConfig();

  if (basicAuthConfig.enabled) {
    if (!hasValidBasicAuthCredentials(basicAuthConfig)) {
      return malformedConfigResponse();
    }

    if (
      !shouldBypassBasicAuth(req, basicAuthConfig) &&
      !isAuthorizedWithBasicAuth(req, basicAuthConfig)
    ) {
      return unauthorizedResponse(basicAuthConfig.realm);
    }
  }

  let response = NextResponse.next();
  response = await locale.handle(req, response);
  const hasExplicitSiteRoute = preserveExplicitSiteRoute(req, response);

  if (!hasExplicitSiteRoute) {
    response = await multisite.handle(req, response);
  }

  if (shouldApplyDefaultSiteRewrite(req, response)) {
    response = applyDefaultSiteRewrite(req, response);
  }

  response = await redirects.handle(req, response);
  response = await personalize.handle(req, response);

  return response;
}

export const config = {
  /*
   * Match all paths except for:
   * 1. API route handlers
   * 2. /_next (Next.js internals)
   * 3. /sitecore/api (Sitecore API routes)
   * 4. /- (Sitecore media)
   * 5. /v1 (same-origin proxy routes for MH user APIs)
   * 6. /healthz (Health check)
   * 7. public static asset directories
   * 8. specific root assets that must remain directly reachable
   */
  matcher: [
    "/((?!api/|v1/|sitemap|robots|_next/|fonts/|images/|assets/|figma/|scripts/|healthz|sitecore/api/|-/|favicon.ico|sc_logo.svg).*)",
  ],
};
