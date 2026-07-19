import Credentials from "next-auth/providers/credentials";

import { parseDurationToSeconds } from "./duration";

type JwtPayload = {
  sub?: unknown;
  email?: unknown;
  name?: unknown;
};

type MhSocialCredentialsUser = {
  id: string;
  email: string;
  name: string;
  accessToken: string;
  idToken: string;
  refreshToken: string;
  expiresAt: number;
};

function asNonEmptyString(value: unknown): string | null {
  if (typeof value !== "string") {
    return null;
  }

  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function asPositiveInteger(value: unknown): number | null {
  return parseDurationToSeconds(value);
}

function decodeJwtPayload(token: string): JwtPayload | null {
  const parts = token.split(".");
  if (parts.length < 2) {
    return null;
  }

  const payloadPart = parts[1];
  const normalized = payloadPart.replace(/-/g, "+").replace(/_/g, "/");
  const padded = normalized.padEnd(
    normalized.length + ((4 - (normalized.length % 4)) % 4),
    "=",
  );

  try {
    const decoded = atob(padded);
    const parsed = JSON.parse(decoded) as unknown;
    if (parsed && typeof parsed === "object") {
      return parsed as JwtPayload;
    }
    return null;
  } catch {
    return null;
  }
}

export const SOCIAL_TOKENS_PROVIDER_ID = "social-tokens";

export function createSocialTokenCredentialsProvider() {
  return Credentials({
    id: SOCIAL_TOKENS_PROVIDER_ID,
    name: "Social Token Callback",
    credentials: {
      accessToken: { label: "Access Token", type: "text" },
      idToken: { label: "ID Token", type: "text" },
      refreshToken: { label: "Refresh Token", type: "text" },
      expiresIn: { label: "Expires In", type: "text" },
    },
    async authorize(credentials) {
      const accessToken = asNonEmptyString(credentials?.accessToken);
      const idToken = asNonEmptyString(credentials?.idToken);
      const refreshToken = asNonEmptyString(credentials?.refreshToken);
      const expiresIn = asPositiveInteger(credentials?.expiresIn);

      if (!accessToken || !idToken || !refreshToken || !expiresIn) {
        return null;
      }

      const payload = decodeJwtPayload(idToken);
      const email = asNonEmptyString(payload?.email) ?? "social-user@mh.local";
      const id = asNonEmptyString(payload?.sub) ?? email;
      const name = asNonEmptyString(payload?.name) ?? email;

      const user: MhSocialCredentialsUser = {
        id,
        email,
        name,
        accessToken,
        idToken,
        refreshToken,
        expiresAt: Math.floor(Date.now() / 1000) + expiresIn,
      };

      return user;
    },
  });
}
