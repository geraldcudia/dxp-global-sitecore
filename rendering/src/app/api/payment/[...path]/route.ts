import { type NextRequest, NextResponse } from "next/server";
import { resolvePaymentBaseUrl } from "src/lib/env/bff";

async function proxyRequest(
  request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> },
  method: string,
) {
  const bffTarget = resolvePaymentBaseUrl();
  const { path: pathSegments } = await params;
  const upstream = `${bffTarget}/${pathSegments.join("/")}${request.nextUrl.search}`;

  try {
    const forwardedAuthorization = request.headers.get("authorization");
    const idempotencyKey =
      request.headers.get("idempotency-key") ||
      request.headers.get("Idempotency-Key");
    const hasBody = ["POST", "PUT", "PATCH", "DELETE"].includes(method);
    const requestBody = hasBody ? await request.text() : undefined;

    const resolvedLanguage = request.headers.get("x-language") ?? "en";
    const headers: Record<string, string> = {
      accept: "application/json",
      "x-language": resolvedLanguage,
      ...(request.headers.get("x-channel")
        ? { "x-channel": request.headers.get("x-channel")! }
        : {}),
      ...(request.headers.get("accept-language")
        ? { "accept-language": request.headers.get("accept-language")! }
        : {}),
      ...(request.headers.get("x-currency")
        ? { "x-currency": request.headers.get("x-currency")! }
        : {}),
      ...(request.headers.get("content-type")
        ? { "content-type": request.headers.get("content-type")! }
        : {}),
      ...(idempotencyKey ? { "Idempotency-Key": idempotencyKey } : {}),
      ...(forwardedAuthorization
        ? { authorization: forwardedAuthorization }
        : {}),
    };

    const response = await fetch(upstream, {
      method,
      headers,
      ...(requestBody ? { body: requestBody } : {}),
    });

    const contentType = response.headers.get("content-type") || "";
    if (contentType.includes("application/json")) {
      const data = await response.json();
      return NextResponse.json(data, { status: response.status });
    } else {
      const text = await response.text();
      return new NextResponse(text, {
        status: response.status,
        statusText: response.statusText,
      });
    }
  } catch (error) {
    console.error(`Proxy failed for ${method} ${upstream}:`, error);
    return NextResponse.json(
      { error: "Upstream request failed" },
      { status: 502 },
    );
  }
}

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> },
) {
  return proxyRequest(request, context, "GET");
}

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> },
) {
  return proxyRequest(request, context, "POST");
}

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> },
) {
  return proxyRequest(request, context, "PATCH");
}

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> },
) {
  return proxyRequest(request, context, "PUT");
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> },
) {
  return proxyRequest(request, context, "DELETE");
}
