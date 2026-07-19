import { NextResponse } from "next/server";

import {
  hasValidWebviewAuthResolveApiKey,
  resolveWebviewAuthRequirement,
} from "src/lib/webview/auth-resolve";

export const dynamic = "force-dynamic";

type ErrorBody = {
  status: "fail";
  message: string;
  meta: ResponseMeta;
};

type ResponseMeta = {
  requestId: string;
  correlationId: string;
};

type AuthResolveData = {
  requiresAuth: boolean;
  debug?: {
    url: string;
    path: string;
    normalizedPath: string;
  };
};

type SuccessBody = {
  status: "success";
  data: AuthResolveData;
  meta: ResponseMeta;
};

const MAX_LOG_FIELD_LENGTH = 2_000;
const SENSITIVE_HEADER_NAMES = new Set([
  "authorization",
  "cookie",
  "proxy-authorization",
  "set-cookie",
  "x-api-key",
]);
const SENSITIVE_QUERY_PARAM_PATTERN =
  /token|password|secret|authorization|auth|cookie|session|email|code|key/i;

function asNonEmptyString(value: string | null): string | null {
  if (typeof value !== "string") {
    return null;
  }

  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function resolveRequestMeta(headers: Headers): ResponseMeta {
  const requestId =
    asNonEmptyString(headers.get("x-request-id")) ?? crypto.randomUUID();
  const correlationId =
    asNonEmptyString(headers.get("x-correlation-id")) ?? requestId;

  return {
    requestId,
    correlationId,
  };
}

function truncateLogValue(value: string): string {
  return value.length > MAX_LOG_FIELD_LENGTH
    ? `${value.slice(0, MAX_LOG_FIELD_LENGTH)}...`
    : value;
}

function redactUrl(value: string): string {
  try {
    const parsed = new URL(value);
    for (const key of parsed.searchParams.keys()) {
      if (SENSITIVE_QUERY_PARAM_PATTERN.test(key)) {
        parsed.searchParams.set(key, "[redacted]");
      }
    }
    return truncateLogValue(parsed.toString());
  } catch {
    try {
      const parsed = new URL(value, "https://mh.invalid");
      for (const key of parsed.searchParams.keys()) {
        if (SENSITIVE_QUERY_PARAM_PATTERN.test(key)) {
          parsed.searchParams.set(key, "[redacted]");
        }
      }
      return truncateLogValue(
        `${parsed.pathname}${parsed.search}${parsed.hash}`,
      );
    } catch {
      return truncateLogValue(value);
    }
  }
}

function sanitizeHeaders(headers: Headers): Record<string, string> {
  const configuredApiKeyHeader = asNonEmptyString(
    process.env.MH_WEBVIEW_AUTH_RESOLVE_API_KEY_HEADER ?? null,
  );
  const sensitiveHeaders = new Set(SENSITIVE_HEADER_NAMES);
  if (configuredApiKeyHeader) {
    sensitiveHeaders.add(configuredApiKeyHeader.toLowerCase());
  }

  const sanitized: Record<string, string> = {};
  headers.forEach((value, key) => {
    const normalizedKey = key.toLowerCase();
    sanitized[normalizedKey] = sensitiveHeaders.has(normalizedKey)
      ? "[redacted]"
      : truncateLogValue(value);
  });

  return sanitized;
}

function logAuthResolveRequest(
  request: Request,
  meta: ResponseMeta,
  status: number,
  body: ErrorBody | SuccessBody,
  targetUrl: string | null,
): void {
  const requestUrl = new URL(request.url);
  const logEntry = {
    event: "mh_webview_auth_resolve",
    request: {
      method: request.method,
      url: redactUrl(request.url),
      path: requestUrl.pathname,
      targetUrl: targetUrl ? redactUrl(targetUrl) : null,
      headers: sanitizeHeaders(request.headers),
    },
    response: {
      status,
      body,
    },
    meta,
    timestamp: new Date().toISOString(),
  };

  console.info(JSON.stringify(logEntry));
}

function responseOptions(status: number, meta: ResponseMeta) {
  return {
    status,
    headers: {
      "x-request-id": meta.requestId,
      "x-correlation-id": meta.correlationId,
    },
  };
}

function errorResponse(
  request: Request,
  message: string,
  status: number,
  meta: ResponseMeta,
  targetUrl: string | null = null,
): NextResponse<ErrorBody> {
  const body: ErrorBody = {
    status: "fail",
    message,
    meta,
  };

  logAuthResolveRequest(request, meta, status, body, targetUrl);

  return NextResponse.json(body, responseOptions(status, meta));
}

export async function GET(request: Request) {
  const meta = resolveRequestMeta(request.headers);

  if (!hasValidWebviewAuthResolveApiKey(request.headers)) {
    return errorResponse(request, "Unauthorized", 401, meta);
  }

  const requestUrl = new URL(request.url);
  const targetUrl =
    requestUrl.searchParams.get("url") ?? requestUrl.searchParams.get("path");
  const includeDebug = requestUrl.searchParams.get("debug") === "true";

  if (!targetUrl) {
    return errorResponse(
      request,
      "url query parameter is required",
      400,
      meta,
      targetUrl,
    );
  }

  const result = resolveWebviewAuthRequirement({
    targetUrl,
    requestUrl,
  });

  if (!result) {
    return errorResponse(
      request,
      "Unsupported or untrusted WebView URL",
      400,
      meta,
      targetUrl,
    );
  }

  if (includeDebug) {
    const body: SuccessBody = {
      status: "success",
      data: {
        requiresAuth: result.requiresAuth,
        debug: {
          url: result.href,
          path: result.pathname,
          normalizedPath: result.normalizedPathname,
        },
      },
      meta,
    };

    logAuthResolveRequest(request, meta, 200, body, targetUrl);

    return NextResponse.json<SuccessBody>(body, responseOptions(200, meta));
  }

  const body: SuccessBody = {
    status: "success",
    data: {
      requiresAuth: result.requiresAuth,
    },
    meta,
  };

  logAuthResolveRequest(request, meta, 200, body, targetUrl);

  return NextResponse.json<SuccessBody>(body, responseOptions(200, meta));
}
