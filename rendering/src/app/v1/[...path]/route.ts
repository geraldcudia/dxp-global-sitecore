import { NextResponse } from "next/server";
import { auth, resolveMhAuthContextFromSession } from "@mhadm/sdk-next";

import { resolveFeatureAccessDecision } from "src/lib/rbac/feature-access";

const FORWARDED_HEADERS = [
  "content-type",
  "cache-control",
  "etag",
  "last-modified",
];

function resolveUserApiBaseUrl(): string | null {
  const value = process.env.MH_USER_API_BASE_URL?.trim();
  return value ? value.replace(/\/$/, "") : null;
}

function asBearerToken(value: unknown): string | null {
  if (typeof value !== "string") {
    return null;
  }

  const trimmed = value.trim();
  return trimmed.length > 0 ? `Bearer ${trimmed}` : null;
}

function resolveSessionAuthorization(session: unknown): string | null {
  if (!session || typeof session !== "object") {
    return null;
  }

  const rootAccessToken =
    "accessToken" in session ? asBearerToken(session.accessToken) : null;
  if (rootAccessToken) {
    return rootAccessToken;
  }

  const user =
    "user" in session && session.user && typeof session.user === "object"
      ? session.user
      : null;

  return user && "accessToken" in user ? asBearerToken(user.accessToken) : null;
}

function isWishlistMutation(method: string, path: string[]): boolean {
  return (
    method !== "GET" &&
    method !== "HEAD" &&
    path[0]?.trim().toLowerCase() === "wishlists"
  );
}

async function proxyRequest(
  request: Request,
  path: string[],
): Promise<NextResponse> {
  const baseUrl = resolveUserApiBaseUrl();

  if (!baseUrl) {
    return NextResponse.json(
      {
        status: "fail",
        message: "Missing MH_USER_API_BASE_URL",
      },
      { status: 500 },
    );
  }

  const requestUrl = new URL(request.url);
  const upstreamUrl = `${baseUrl}/v1/${path.join("/")}${requestUrl.search}`;
  const requestHeaders = new Headers(request.headers);
  const session = await auth();
  const sessionAuthorization = resolveSessionAuthorization(session);

  if (isWishlistMutation(request.method, path)) {
    const accessDecision = resolveFeatureAccessDecision({
      action: "wishlist-toggle",
      authContext: resolveMhAuthContextFromSession(session),
    });

    if (!accessDecision.allowed) {
      return NextResponse.json(
        {
          status: "fail",
          code: accessDecision.code,
          message: accessDecision.message,
        },
        { status: accessDecision.status },
      );
    }
  }

  requestHeaders.delete("host");
  requestHeaders.delete("connection");

  if (!requestHeaders.get("authorization") && sessionAuthorization) {
    requestHeaders.set("authorization", sessionAuthorization);
  }

  try {
    const upstreamResponse = await fetch(upstreamUrl, {
      method: request.method,
      headers: requestHeaders,
      body:
        request.method === "GET" || request.method === "HEAD"
          ? undefined
          : await request.arrayBuffer(),
      cache: "no-store",
    });

    const headers = new Headers();
    for (const headerName of FORWARDED_HEADERS) {
      const headerValue = upstreamResponse.headers.get(headerName);
      if (headerValue) {
        headers.set(headerName, headerValue);
      }
    }

    if (upstreamResponse.status === 204 || upstreamResponse.status === 304) {
      return new NextResponse(null, {
        status: upstreamResponse.status,
        headers,
      });
    }

    const body = await upstreamResponse.arrayBuffer();
    return new NextResponse(body, {
      status: upstreamResponse.status,
      headers,
    });
  } catch (error) {
    const message =
      error instanceof Error && error.message.trim().length > 0
        ? error.message
        : "Unexpected error while proxying /v1 request";

    return NextResponse.json(
      {
        status: "fail",
        message,
      },
      { status: 500 },
    );
  }
}

export async function GET(
  request: Request,
  context: { params: Promise<{ path: string[] }> },
) {
  const { path } = await context.params;
  return proxyRequest(request, path);
}

export async function POST(
  request: Request,
  context: { params: Promise<{ path: string[] }> },
) {
  const { path } = await context.params;
  return proxyRequest(request, path);
}

export async function PUT(
  request: Request,
  context: { params: Promise<{ path: string[] }> },
) {
  const { path } = await context.params;
  return proxyRequest(request, path);
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ path: string[] }> },
) {
  const { path } = await context.params;
  return proxyRequest(request, path);
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ path: string[] }> },
) {
  const { path } = await context.params;
  return proxyRequest(request, path);
}
