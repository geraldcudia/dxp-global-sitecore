import { NextResponse } from "next/server";

type ClientLogPayload = {
  source?: unknown;
  channel?: unknown;
  userAgent?: unknown;
  pageUrl?: unknown;
  message?: unknown;
  stack?: unknown;
  details?: unknown;
  timestamp?: unknown;
};

const MAX_BODY_BYTES = 32_000;
const MAX_FIELD_LENGTH = 1_200;
const SENSITIVE_KEY_PATTERN =
  /token|password|secret|authorization|auth|cookie|session|email|code/i;
const SENSITIVE_INLINE_PATTERN =
  /\b(token|access_token|refresh_token|authCode|auth_code|invitationToken|password|secret|authorization|auth|cookie|session|email|code)\b\s*[:=]\s*[^,\s;)}\]]+/gi;

function asString(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value : fallback;
}

function truncate(value: string): string {
  return value.length > MAX_FIELD_LENGTH
    ? `${value.slice(0, MAX_FIELD_LENGTH)}...`
    : value;
}

function sanitizeValue(value: unknown, depth = 0): unknown {
  if (depth > 3) {
    return "[max-depth]";
  }

  if (typeof value === "string") {
    return truncate(
      value
        .replace(SENSITIVE_INLINE_PATTERN, "$1=[redacted]")
        .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, "[redacted-email]")
    );
  }

  if (
    value === null ||
    typeof value === "number" ||
    typeof value === "boolean" ||
    typeof value === "undefined"
  ) {
    return value;
  }

  if (Array.isArray(value)) {
    return value.slice(0, 8).map((item) => sanitizeValue(item, depth + 1));
  }

  if (typeof value === "object") {
    const output: Record<string, unknown> = {};
    for (const [key, nestedValue] of Object.entries(value).slice(0, 20)) {
      output[key] = SENSITIVE_KEY_PATTERN.test(key)
        ? "[redacted]"
        : sanitizeValue(nestedValue, depth + 1);
    }
    return output;
  }

  return truncate(String(value));
}

function firstHeaderValue(value: string | null): string | undefined {
  return value?.split(",")[0]?.trim() || undefined;
}

export async function POST(request: Request): Promise<NextResponse> {
  const contentLength = Number(request.headers.get("content-length") ?? "0");
  if (contentLength > MAX_BODY_BYTES) {
    return NextResponse.json({ ok: false }, { status: 413 });
  }

  let payload: ClientLogPayload;
  try {
    const body = await request.text();
    if (body.length > MAX_BODY_BYTES) {
      return NextResponse.json({ ok: false }, { status: 413 });
    }
    payload = JSON.parse(body) as ClientLogPayload;
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const requestUserAgent = request.headers.get("user-agent") ?? undefined;
  const logEntry = {
    event: "mh_client_error",
    source: truncate(asString(payload.source, "client")),
    channel: truncate(asString(payload.channel, "unknown")),
    userAgent: truncate(asString(payload.userAgent, requestUserAgent ?? "")),
    requestUserAgent: requestUserAgent ? truncate(requestUserAgent) : undefined,
    pageUrl: truncate(asString(payload.pageUrl)),
    message: truncate(asString(payload.message, "Unknown client error")),
    stack: payload.stack ? truncate(asString(payload.stack)) : undefined,
    details: sanitizeValue(payload.details),
    timestamp: truncate(asString(payload.timestamp, new Date().toISOString())),
    host: request.headers.get("host") ?? undefined,
    forwardedHost: firstHeaderValue(request.headers.get("x-forwarded-host")),
  };

  console.error(JSON.stringify(logEntry));

  return NextResponse.json({ ok: true });
}
