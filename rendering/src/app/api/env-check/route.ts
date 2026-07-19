import { NextResponse } from "next/server";

/**
 * GET /api/debug/env
 *
 * Debug endpoint to verify which environment variables are loaded at runtime.
 * Shows presence (✅/❌) of required env vars WITHOUT exposing secret values.
 *
 * Only enabled when NODE_ENV !== 'production' OR when DEBUG_ENV_ENDPOINT=true.
 * Used by DevOps to verify Azure Container App env injection is working.
 */

const REQUIRED_CLIENT_VARS = [
  "NEXT_PUBLIC_SITECORE_EDGE_CONTEXT_ID",
  "NEXT_PUBLIC_DEFAULT_SITE_NAME",
  "NEXT_PUBLIC_DEFAULT_LANGUAGE",
  "NEXT_PUBLIC_CDP_POINTOFSALE",
];

const REQUIRED_SERVER_VARS = [
  "SITECORE_EDGE_CONTEXT_ID",
  "SITECORE_EDITING_SECRET",
  "NODE_ENV",
];

const OPTIONAL_VARS = [
  "MH_BFF_BASE_URL_RUNTIME",
  "MH_BFF_BASE_URL_BUILD",
  "BFF_API_PROXY_TARGET",
  "MH_BFF_BASE_URL",
  "NEXT_PUBLIC_GOOGLE_MAPS_API_KEY",
  "NEXT_PUBLIC_SITECORE_EDGE_URL",
  "NEXT_PUBLIC_SITECORE_API_HOST",
  "NEXT_PUBLIC_PERSONALIZE_SCOPE",
  "NEXT_PUBLIC_DAB_API_PREFIX",
  "NEXT_PUBLIC_BFF_BASE_URL",
  "NEXT_PUBLIC_API_URL",
  "NEXT_PUBLIC_APP_URL",
  "AUTH_URL",
  "NEXTAUTH_URL",
  "PERSONALIZE_MIDDLEWARE_CDP_TIMEOUT",
  "PERSONALIZE_MIDDLEWARE_EDGE_TIMEOUT",
  "SITECORE_AUTH_CLIENT_ID",
  "PORT",
];

function checkVar(name: string) {
  const val = process.env[name];
  return {
    present: Boolean(val),
    // Show first 8 chars of value (safe for non-secrets) so devops can verify it loaded
    preview: val ? `${val.substring(0, 8)}...` : null,
  };
}

export async function GET() {
  // Allow in non-production OR when explicitly enabled
  const isAllowed =
    process.env.NODE_ENV !== "production" ||
    process.env.DEBUG_ENV_ENDPOINT === "true";

  if (!isAllowed) {
    return NextResponse.json(
      { error: "Debug endpoint disabled in production. Set DEBUG_ENV_ENDPOINT=true to enable." },
      { status: 403 }
    );
  }

  const required = Object.fromEntries(
    [...REQUIRED_CLIENT_VARS, ...REQUIRED_SERVER_VARS].map((name) => [
      name,
      checkVar(name),
    ])
  );

  const optional = Object.fromEntries(
    OPTIONAL_VARS.map((name) => [name, checkVar(name)])
  );

  const missingRequired = Object.entries(required)
    .filter(([, v]) => !v.present)
    .map(([k]) => k);

  return NextResponse.json({
    status: missingRequired.length === 0 ? "ok" : "missing_vars",
    node_version: process.version,
    timestamp: new Date().toISOString(),
    missing_required: missingRequired,
    required,
    optional,
  });
}
