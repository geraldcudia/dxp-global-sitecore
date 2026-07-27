import { BFF_BASE_URL } from "./config";

export const customInstance = async <T>(
  url: string,
  options?: RequestInit
): Promise<T> => {
  let targetUrl = url;
  if (
    url.startsWith("/content/") ||
    url.startsWith("/v1/properties") ||
    url.startsWith("/v1/destination-search") ||
    url.startsWith("/v1/search/") ||
    url.startsWith("/v1/home/") ||
    url.startsWith("/v1/layout/") ||
    url.startsWith("/v1/price-calendar") ||
    url.startsWith("/v1/static-resources")
  ) {
    if (url.startsWith("/content/")) {
      targetUrl = `/api${url}`;
    } else {
      targetUrl = `/api/content${url}`;
    }
  } else if (url.startsWith("/v1/reservations") || url.startsWith("/v1/reference")) {
    targetUrl = `/api/reservations${url}`;
  } else if (url.startsWith("/v1/gha/")) {
    targetUrl = `/api/member${url}`;
  } else if (url.startsWith("/v1/payment/") || url.startsWith("/v1/juspay-demo/")) {
    targetUrl = `/api/payment${url}`;
  }

  const base = BFF_BASE_URL.replace(/\/$/, "");
  const fullUrl = base
    ? `${base}${targetUrl.startsWith("/") ? targetUrl : `/${targetUrl}`}`
    : targetUrl;

  const res = await fetch(fullUrl, {
    ...options,
    headers: {
      accept: "application/json",
      ...options?.headers,
    },
  });

  const body = await res.text();
  if (!res.ok) {
    const err = new Error(
      `Request failed: ${res.status} ${res.statusText}`
    ) as Error & {
      status?: number;
      body?: string;
    };
    err.status = res.status;
    err.body = body;
    throw err;
  }

  const data = body ? JSON.parse(body) : null;
  return { data, status: res.status, headers: res.headers } as T;
};
