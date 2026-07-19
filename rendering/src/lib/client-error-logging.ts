"use client";

import { useEffect, useRef } from "react";

type ClientErrorSource = "window-error" | "unhandled-rejection" | "console-error";

type ClientChannel =
  | "web"
  | "mobile_browser"
  | "app_webview"
  | "wechat_browser"
  | "wechat_miniprogram_webview";

type ClientErrorPayload = {
  source: ClientErrorSource;
  channel: ClientChannel;
  userAgent: string;
  pageUrl: string;
  message: string;
  stack?: string;
  details?: unknown;
  timestamp: string;
};

declare global {
  interface Window {
    __mhClientErrorReporterInstalled?: boolean;
    __mhOriginalConsoleError?: typeof console.error;
  }
}

const MAX_STRING_LENGTH = 900;
const MAX_EVENTS_PER_MINUTE = 12;
const DUPLICATE_WINDOW_MS = 2_000;
const CLIENT_LOG_ENDPOINT = "/api/client-log";

const SENSITIVE_KEY_PATTERN =
  /token|password|secret|authorization|auth|cookie|session|email|code/i;
const SENSITIVE_INLINE_PATTERN =
  /\b(token|access_token|refresh_token|authCode|auth_code|invitationToken|password|secret|authorization|auth|cookie|session|email|code)\b\s*[:=]\s*[^,\s;)}\]]+/gi;
const SENSITIVE_QUERY_PATTERN =
  /([?&](?:token|access_token|refresh_token|authCode|auth_code|code|invitationToken|password|email)=)[^&#]*/gi;

function truncate(value: string, maxLength = MAX_STRING_LENGTH): string {
  return value.length > maxLength ? `${value.slice(0, maxLength)}...` : value;
}

function redactString(value: string): string {
  return truncate(
    value
      .replace(SENSITIVE_QUERY_PATTERN, "$1[redacted]")
      .replace(SENSITIVE_INLINE_PATTERN, "$1=[redacted]")
      .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, "[redacted-email]")
  );
}

function sanitizeUrl(value: string): string {
  try {
    const url = new URL(value);
    for (const key of Array.from(url.searchParams.keys())) {
      if (SENSITIVE_KEY_PATTERN.test(key)) {
        url.searchParams.set(key, "[redacted]");
      }
    }
    return truncate(url.toString(), 1_200);
  } catch {
    return redactString(value);
  }
}

function sanitizeValue(value: unknown, depth = 0): unknown {
  if (depth > 3) {
    return "[max-depth]";
  }

  if (value instanceof Error) {
    return {
      name: value.name,
      message: redactString(value.message),
      stack: value.stack ? redactString(value.stack) : undefined,
    };
  }

  if (typeof value === "string") {
    return redactString(value);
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

  return redactString(String(value));
}

function getErrorMessage(value: unknown): string {
  if (value instanceof Error) {
    return redactString(value.message || value.name);
  }

  if (typeof value === "string") {
    return redactString(value);
  }

  try {
    return redactString(JSON.stringify(sanitizeValue(value)));
  } catch {
    return "Unknown client error";
  }
}

function getErrorStack(value: unknown): string | undefined {
  if (value instanceof Error && value.stack) {
    return redactString(value.stack);
  }
  return undefined;
}

function detectChannel(userAgent: string): ClientChannel {
  const ua = userAgent.toLowerCase();
  const isMobile = /android|iphone|ipad|ipod|mobile/.test(ua);

  if (ua.includes("micromessenger") && ua.includes("miniprogram")) {
    return "wechat_miniprogram_webview";
  }

  if (ua.includes("micromessenger")) {
    return "wechat_browser";
  }

  const isAndroidWebView = /\bwv\b|; wv\)/.test(ua);
  const isIosWebView =
    /iphone|ipad|ipod/.test(ua) &&
    /applewebkit/.test(ua) &&
    !/safari/.test(ua);

  if (isAndroidWebView || isIosWebView) {
    return "app_webview";
  }

  return isMobile ? "mobile_browser" : "web";
}

function sendClientError(payload: ClientErrorPayload): void {
  const body = JSON.stringify(payload);

  if (navigator.sendBeacon) {
    const blob = new Blob([body], { type: "application/json" });
    if (navigator.sendBeacon(CLIENT_LOG_ENDPOINT, blob)) {
      return;
    }
  }

  void fetch(CLIENT_LOG_ENDPOINT, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body,
    keepalive: true,
  }).catch(() => {
    // Avoid recursively logging logging failures.
  });
}

export function ClientErrorReporter(): null {
  const eventTimestampsRef = useRef<number[]>([]);
  const recentFingerprintsRef = useRef<Map<string, number>>(new Map());

  useEffect(() => {
    if (typeof window === "undefined" || window.__mhClientErrorReporterInstalled) {
      return;
    }

    window.__mhClientErrorReporterInstalled = true;

    const shouldReport = (payload: ClientErrorPayload): boolean => {
      const now = Date.now();
      eventTimestampsRef.current = eventTimestampsRef.current.filter(
        (timestamp) => now - timestamp < 60_000
      );

      if (eventTimestampsRef.current.length >= MAX_EVENTS_PER_MINUTE) {
        return false;
      }

      const fingerprint = `${payload.source}:${payload.message}:${payload.pageUrl}`;
      const lastSeen = recentFingerprintsRef.current.get(fingerprint);
      if (lastSeen && now - lastSeen < DUPLICATE_WINDOW_MS) {
        return false;
      }

      recentFingerprintsRef.current.set(fingerprint, now);
      eventTimestampsRef.current.push(now);
      return true;
    };

    const buildPayload = (
      source: ClientErrorSource,
      error: unknown,
      details?: unknown
    ): ClientErrorPayload => {
      const userAgent = navigator.userAgent || "";
      return {
        source,
        channel: detectChannel(userAgent),
        userAgent: truncate(userAgent, 1_000),
        pageUrl: sanitizeUrl(window.location.href),
        message: getErrorMessage(error),
        stack: getErrorStack(error),
        details: sanitizeValue(details),
        timestamp: new Date().toISOString(),
      };
    };

    const report = (
      source: ClientErrorSource,
      error: unknown,
      details?: unknown
    ): void => {
      const payload = buildPayload(source, error, details);
      if (shouldReport(payload)) {
        sendClientError(payload);
      }
    };

    const handleWindowError = (event: ErrorEvent): void => {
      report("window-error", event.error ?? event.message, {
        filename: event.filename,
        lineno: event.lineno,
        colno: event.colno,
      });
    };

    const handleUnhandledRejection = (event: PromiseRejectionEvent): void => {
      report("unhandled-rejection", event.reason);
    };

    window.addEventListener("error", handleWindowError);
    window.addEventListener("unhandledrejection", handleUnhandledRejection);

    const originalConsoleError = window.__mhOriginalConsoleError ?? console.error;
    window.__mhOriginalConsoleError = originalConsoleError;

    console.error = (...args: unknown[]) => {
      originalConsoleError(...args);
      report("console-error", args[0] ?? "console.error", { args });
    };

    return () => {
      window.removeEventListener("error", handleWindowError);
      window.removeEventListener("unhandledrejection", handleUnhandledRejection);
      console.error = originalConsoleError;
      window.__mhClientErrorReporterInstalled = false;
    };
  }, []);

  return null;
}
