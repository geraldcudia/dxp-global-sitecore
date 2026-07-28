import { BFF_BASE_URL } from "./config";

// 1. Create a generic core fetcher that takes an API prefix
const coreFetch = async <T>(
  apiPrefix: string,
  url: string,
  options?: RequestInit,
): Promise<T> => {
  // apiPrefix will be something like "/api/content"
  // url will be something like "/v1/properties"

  // Clean up URL formatting
  const formattedUrl = url.startsWith("/") ? url : `/${url}`;
  const targetUrl = `${apiPrefix}${formattedUrl}`;

  const base = BFF_BASE_URL.replace(/\/$/, "");
  const fullUrl = base ? `${base}${targetUrl}` : targetUrl;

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
      `Request failed: ${res.status} ${res.statusText}`,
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

// 2. Export named instances for Orval to consume
export const contentInstance = <T>(url: string, options?: RequestInit) =>
  coreFetch<T>(
    url.startsWith("/content/") ? "/api" : "/api/content",
    url,
    options,
  );

export const reservationInstance = <T>(url: string, options?: RequestInit) =>
  coreFetch<T>("/api/reservations", url, options);

export const memberInstance = <T>(url: string, options?: RequestInit) =>
  coreFetch<T>("/api/member", url, options);

export const paymentInstance = <T>(url: string, options?: RequestInit) =>
  coreFetch<T>("/api/payment", url, options);
