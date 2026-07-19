import { BFF_BASE_URL } from "./config";

export const customInstance = async <T>(
  url: string,
  options?: RequestInit
): Promise<T> => {
  let targetUrl = url;
  if (url.startsWith("/content/") || url.startsWith("/reservations/")) {
    targetUrl = `/api${url}`;
  }
  if (url.startsWith("/reservations/")) {
    targetUrl = `/api${url}`;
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
