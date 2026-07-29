import { type NextRequest, NextResponse } from "next/server";
import { auth } from "@mhadm/sdk-next";
import { resolveContentBaseUrl } from "src/lib/env/bff";

export const dynamic = "force-dynamic";

function resolveSessionAuthorization(session: unknown): string | null {
  if (!session || typeof session !== "object") return null;

  const root =
    "accessToken" in session && typeof session.accessToken === "string"
      ? session.accessToken.trim()
      : "";
  if (root.length > 0) return `Bearer ${root}`;

  const user =
    "user" in session && session.user && typeof session.user === "object"
      ? session.user
      : null;
  const token =
    user && "accessToken" in user && typeof user.accessToken === "string"
      ? user.accessToken.trim()
      : "";

  return token.length > 0 ? `Bearer ${token}` : null;
}

async function proxyContentRequest(
  request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> },
  method: "GET" | "POST",
): Promise<NextResponse> {
  const bffBase = resolveContentBaseUrl();
  const { path } = await params;

  if (!bffBase) {
    return NextResponse.json(
      { status: "fail", message: "BFF base URL is not configured." },
      { status: 502 },
    );
  }

  // Next.js API routes catch all [...path] params as an array.
  // We reconstruct the path to build the upstream URL: /content/[...path]
  const upstream = `${bffBase}/${path.join("/")}${request.nextUrl.search}`;

  const session = await auth();
  const authorization =
    request.headers.get("authorization") ??
    resolveSessionAuthorization(session);
  const acceptLanguage =
    request.headers.get("accept-language") ??
    request.nextUrl.searchParams.get("acceptLanguage") ??
    "en";

  const resolvedLanguage = request.headers.get("x-language") ?? "en";
  try {
    const requestBody = method === "POST" ? await request.text() : undefined;

    const upstreamResponse = await fetch(upstream, {
      method,
      cache: "no-store",
      headers: {
        accept: "application/json",
        "accept-language": acceptLanguage,
        "x-language": resolvedLanguage,
        "x-channel": request.headers.get("x-channel") ?? "web",
        ...(request.headers.get("x-currency")
          ? { "x-currency": request.headers.get("x-currency")! }
          : {}),
        ...(method === "POST" ? { "content-type": "application/json" } : {}),
        ...(authorization ? { authorization } : {}),
      },
      ...(requestBody ? { body: requestBody } : {}),
    });

    const body = await upstreamResponse.text();
    return new NextResponse(body, {
      status: upstreamResponse.status,
      headers: {
        "content-type":
          upstreamResponse.headers.get("content-type") ?? "application/json",
      },
    });
  } catch (error) {
    const message =
      error instanceof Error && error.message.trim().length > 0
        ? error.message
        : `Upstream request failed for content proxy: ${path.join("/")}`;

    return NextResponse.json({ status: "fail", message }, { status: 502 });
  }
}

/**
 * GET /api/content/[...path]
 *
 * Secure server-side proxy for BFF content service endpoints.
 * Keeps external endpoints private and attaches session authorization.
 */
export async function GET(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> },
): Promise<NextResponse> {
  return proxyContentRequest(request, context, "GET");
}

/**
 * POST /api/content/[...path]
 *
 * Secure server-side proxy for BFF content service endpoints.
 */
export async function POST(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> },
): Promise<NextResponse> {
  return proxyContentRequest(request, context, "POST");
}
