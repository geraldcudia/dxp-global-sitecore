import { NextResponse } from "next/server";

import { resolveBffBaseUrl } from "src/lib/env/bff";

const FORWARDED_HEADERS = [
  "cache-control",
  "content-length",
  "content-type",
  "etag",
  "last-modified",
];

/**
 * Proxies root-relative BFF media paths through the app origin so client code
 * does not need a public BFF base URL.
 */
export async function GET(request: Request) {
  const requestUrl = new URL(request.url);
  const rawPath = requestUrl.searchParams.get("path")?.trim() ?? "";
  const bffBaseUrl = resolveBffBaseUrl();

  if (!bffBaseUrl) {
    return NextResponse.json(
      {
        status: "fail",
        message:
          "Missing BFF base URL. Configure MH_BFF_BASE_URL_RUNTIME or MH_BFF_BASE_URL_BUILD. Legacy fallbacks: BFF_API_PROXY_TARGET, MH_BFF_BASE_URL.",
      },
      { status: 500 },
    );
  }

  if (!rawPath.startsWith("/")) {
    return NextResponse.json(
      {
        status: "fail",
        message: "path must be a root-relative BFF asset path",
      },
      { status: 400 },
    );
  }

  const upstreamUrl = `${bffBaseUrl}${rawPath}`;

  try {
    const upstreamResponse = await fetch(upstreamUrl, {
      cache: "no-store",
      headers: {
        accept: request.headers.get("accept") ?? "*/*",
      },
    });

    const headers = new Headers();
    for (const headerName of FORWARDED_HEADERS) {
      const headerValue = upstreamResponse.headers.get(headerName);
      if (headerValue) {
        headers.set(headerName, headerValue);
      }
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
        : "Unexpected error while proxying BFF media";

    return NextResponse.json(
      {
        status: "fail",
        message,
      },
      { status: 500 },
    );
  }
}
