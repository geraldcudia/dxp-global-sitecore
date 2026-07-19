function getBffBaseUrl(): string {
  if (typeof window !== "undefined") {
    return "";
  }

  const port = process.env.PORT?.trim() || "3000";
  return `http://127.0.0.1:${port}`;
}

export const BFF_BASE_URL = getBffBaseUrl();
