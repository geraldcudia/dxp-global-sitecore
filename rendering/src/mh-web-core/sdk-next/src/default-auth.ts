import { Auth } from "@auth/core";
import type { NextAuthResult } from "next-auth";

import { createMhAuthConfig, findMissingMhAuthEnvKeys } from "./config";
import { createMhAuth } from "./server";

let cachedAuthResult: NextAuthResult | null = null;
let cachedRouteConfig: ReturnType<typeof createMhAuthConfig> | null = null;

const MISSING_ENV_STATUS = 500;
const AUTH_BASE_PATH = "/api/auth";
const INTERNAL_AUTH_HOSTNAMES = new Set([
  "0.0.0.0",
  "127.0.0.1",
  "localhost",
  "::1",
]);

function createMissingEnvError(missingKeys: string[]): Error {
  const firstMissingKey = missingKeys[0] ?? "COGNITO_CLIENT_ID";
  return new Error(
    `[@mhadm/sdk-next] Missing required environment variable: ${firstMissingKey}`,
  );
}

function createMissingEnvResponse(missingKeys: string[]): Response {
  return new Response(
    JSON.stringify(
      {
        ok: false,
        error: "Configuration",
        message:
          "Auth environment is not configured. Set COGNITO_CLIENT_ID, COGNITO_CLIENT_SECRET, and COGNITO_ISSUER.",
        missing: missingKeys,
      },
      null,
      2,
    ),
    {
      status: MISSING_ENV_STATUS,
      headers: {
        "content-type": "application/json",
      },
    },
  );
}

function createMissingEnvAuthResult(missingKeys: string[]): NextAuthResult {
  const missingEnvError = createMissingEnvError(missingKeys);
  const missingEnvResponse = createMissingEnvResponse(missingKeys);

  return {
    auth: (async () => null) as NextAuthResult["auth"],
    handlers: {
      GET: (async () =>
        missingEnvResponse) as NextAuthResult["handlers"]["GET"],
      POST: (async () =>
        missingEnvResponse) as NextAuthResult["handlers"]["POST"],
    },
    signIn: (async () => {
      throw missingEnvError;
    }) as NextAuthResult["signIn"],
    signOut: (async () => {
      throw missingEnvError;
    }) as NextAuthResult["signOut"],
    unstable_update: (async () => {
      throw missingEnvError;
    }) as NextAuthResult["unstable_update"],
  };
}

function getDefaultAuth(): NextAuthResult {
  if (cachedAuthResult) return cachedAuthResult;

  if (typeof window !== "undefined") {
    throw new Error(
      "[@mhadm/sdk-next] default auth is server-only. Import from a server route or server component.",
    );
  }

  const missingKeys = findMissingMhAuthEnvKeys(process.env);
  if (missingKeys.length > 0) {
    cachedAuthResult = createMissingEnvAuthResult(missingKeys);
    return cachedAuthResult;
  }

  cachedAuthResult = createMhAuth();
  return cachedAuthResult;
}

function getRouteAuthConfig(): ReturnType<typeof createMhAuthConfig> {
  if (cachedRouteConfig) return cachedRouteConfig;

  cachedRouteConfig = createMhAuthConfig({
    config: {
      basePath: AUTH_BASE_PATH,
      trustHost: true,
    },
  });
  return cachedRouteConfig;
}

function firstHeaderValue(value: string | null): string | null {
  const first = value?.split(",")[0]?.trim();
  return first && first.length > 0 ? first : null;
}

function normalizeProtocol(value: string | null, fallback: string): string {
  const protocol = firstHeaderValue(value)?.replace(/:$/, "").toLowerCase();
  return protocol === "http" || protocol === "https"
    ? protocol
    : fallback.replace(/:$/, "") || "https";
}

function resolvePublicOriginFromHost(
  host: string | null,
  protocol: string,
): string | null {
  const normalizedHost = firstHeaderValue(host)?.replace(/^https?:\/\//i, "");
  if (!normalizedHost) return null;

  try {
    const url = new URL(`${protocol}://${normalizedHost}`);
    if (INTERNAL_AUTH_HOSTNAMES.has(url.hostname)) {
      return null;
    }
    return url.origin;
  } catch {
    return null;
  }
}

function resolvePublicOriginFromUrl(value: string | undefined): string | null {
  if (!value) return null;

  try {
    const url = new URL(value);
    if (INTERNAL_AUTH_HOSTNAMES.has(url.hostname)) {
      return null;
    }
    return url.origin;
  } catch {
    return null;
  }
}

function normalizeAuthRouteRequest(request: Request): Request {
  const currentUrl = new URL(request.url);
  const protocol = normalizeProtocol(
    request.headers.get("x-forwarded-proto"),
    currentUrl.protocol,
  );

  const publicOrigin =
    resolvePublicOriginFromHost(
      request.headers.get("x-forwarded-host"),
      protocol,
    ) ??
    resolvePublicOriginFromHost(request.headers.get("host"), protocol) ??
    resolvePublicOriginFromUrl(process.env.AUTH_URL) ??
    resolvePublicOriginFromUrl(process.env.NEXTAUTH_URL);

  if (!publicOrigin || publicOrigin === currentUrl.origin) {
    return request;
  }

  return new Request(
    `${publicOrigin}${currentUrl.pathname}${currentUrl.search}`,
    request,
  );
}

export function createMhAuthRouteHandlers(): NextAuthResult["handlers"] {
  return {
    GET: (async (request: Request) => {
      const missingKeys = findMissingMhAuthEnvKeys(process.env);
      if (missingKeys.length > 0) {
        return createMissingEnvResponse(missingKeys);
      }

      return Auth(normalizeAuthRouteRequest(request), getRouteAuthConfig());
    }) as NextAuthResult["handlers"]["GET"],
    POST: (async (request: Request) => {
      const missingKeys = findMissingMhAuthEnvKeys(process.env);
      if (missingKeys.length > 0) {
        return createMissingEnvResponse(missingKeys);
      }

      return Auth(normalizeAuthRouteRequest(request), getRouteAuthConfig());
    }) as NextAuthResult["handlers"]["POST"],
  };
}

export const auth = ((...args: unknown[]) =>
  (getDefaultAuth().auth as (...callArgs: unknown[]) => unknown)(
    ...args,
  )) as NextAuthResult["auth"];
export const handlers: NextAuthResult["handlers"] =
  createMhAuthRouteHandlers();
export const signIn = ((...args: unknown[]) =>
  (getDefaultAuth().signIn as (...callArgs: unknown[]) => unknown)(
    ...args,
  )) as NextAuthResult["signIn"];
export const signOut = ((...args: unknown[]) =>
  (getDefaultAuth().signOut as (...callArgs: unknown[]) => unknown)(
    ...args,
  )) as NextAuthResult["signOut"];
