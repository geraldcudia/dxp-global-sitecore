import {
  isWebRouteAuthRequired,
  normalizeWebRoutePathname,
} from "./route-auth-policy";

const DEFAULT_ALLOWED_HOSTS = [
  "anantaravacationclub.com",
  "www.anantaravacationclub.com",
  "anantaravacationclub.com.cn",
  "www.anantaravacationclub.com.cn",
  "minorvacationclub.com",
  "www.minorvacationclub.com",
  "mhmembers.com",
  "www.mhmembers.com",
  "mh-dev.nprd.anantaravacationclub.com",
  "mh-processing-cn-dev.nprd.anantaravacationclub.com",
  "mh-processing-cn-dev-nprd.anantaravacationclub.com.cn",
];

const DEFAULT_AUTH_RESOLVE_API_KEY_HEADER = "x-api-key";

type ResolveInput = {
  targetUrl: string;
  requestUrl: URL;
};

type ResolveResult = {
  href: string;
  pathname: string;
  normalizedPathname: string;
  requiresAuth: boolean;
};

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

function normalizeHeaderValue(value: string | null): string | null {
  return asNonEmptyString(value);
}

function getAllowedHosts(requestUrl: URL): Set<string> {
  const hosts = new Set(DEFAULT_ALLOWED_HOSTS.map((host) => host.toLowerCase()));
  hosts.add(requestUrl.hostname.toLowerCase());

  const appUrl = asNonEmptyString(process.env.NEXT_PUBLIC_APP_URL);
  if (appUrl) {
    try {
      hosts.add(new URL(appUrl).hostname.toLowerCase());
    } catch {
      // Ignore invalid app URL configuration.
    }
  }

  for (const host of splitCsv(process.env.MH_WEBVIEW_AUTH_RESOLVE_ALLOWED_HOSTS)) {
    hosts.add(host.toLowerCase());
  }

  return hosts;
}

function resolveTargetUrl(input: ResolveInput): URL | null {
  const trimmed = asNonEmptyString(input.targetUrl);
  if (!trimmed || trimmed.startsWith("//")) {
    return null;
  }

  try {
    return new URL(trimmed, input.requestUrl.origin);
  } catch {
    return null;
  }
}

export function hasValidWebviewAuthResolveApiKey(headers: Headers): boolean {
  const configuredKey = asNonEmptyString(process.env.MH_WEBVIEW_AUTH_RESOLVE_API_KEY);
  if (!configuredKey) {
    return false;
  }

  const headerName =
    asNonEmptyString(process.env.MH_WEBVIEW_AUTH_RESOLVE_API_KEY_HEADER) ??
    DEFAULT_AUTH_RESOLVE_API_KEY_HEADER;
  const providedKey = normalizeHeaderValue(headers.get(headerName));

  return providedKey === configuredKey;
}

export function resolveWebviewAuthRequirement(input: ResolveInput): ResolveResult | null {
  const parsedUrl = resolveTargetUrl(input);
  if (!parsedUrl) {
    return null;
  }

  const allowedHosts = getAllowedHosts(input.requestUrl);
  if (!allowedHosts.has(parsedUrl.hostname.toLowerCase())) {
    return null;
  }

  const normalizedPathname = normalizeWebRoutePathname(parsedUrl.pathname);

  return {
    href: `${parsedUrl.pathname}${parsedUrl.search}${parsedUrl.hash}`,
    pathname: parsedUrl.pathname,
    normalizedPathname,
    requiresAuth: isWebRouteAuthRequired(normalizedPathname),
  };
}
