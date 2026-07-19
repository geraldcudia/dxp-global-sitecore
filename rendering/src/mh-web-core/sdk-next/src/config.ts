import type { NextAuthConfig } from "next-auth";
import Cognito from "next-auth/providers/cognito";

import {
  resolveMhAuthContextFromSession,
  resolveMhAuthContextFromToken,
  resolveMhOwnerTierLabel,
} from "./auth-context";
import { MhApiError, refreshAuthToken } from "./invitation-api";
import { createPasswordCredentialsProvider } from "./password-provider";
import {
  createSocialTokenCredentialsProvider,
  SOCIAL_TOKENS_PROVIDER_ID,
} from "./social-token-provider";

export type MhAuthEnv = {
  COGNITO_CLIENT_ID: string;
  COGNITO_CLIENT_SECRET: string;
  COGNITO_ISSUER: string;
};

export type CreateMhAuthOptions = {
  env?: Partial<MhAuthEnv>;
  config?: Omit<NextAuthConfig, "providers">;
  providers?: NextAuthConfig["providers"];
};

const DEFAULT_SIGN_IN_PAGE = "/login";
const DEFAULT_ERROR_PAGE = "/error";
const REFRESH_BUFFER_SECONDS = 5 * 60;
const CREDENTIALS_PROVIDER_ID = "credentials";

type UserWithOptionalId = {
  id?: unknown;
  accessToken?: unknown;
  idToken?: unknown;
  refreshToken?: unknown;
  expiresAt?: unknown;
};

type TokenWithOptionalValues = {
  id?: unknown;
  sub?: unknown;
  accessToken?: unknown;
  idToken?: unknown;
  refreshToken?: unknown;
  expiresAt?: unknown;
  authContext?: unknown;
  provider?: unknown;
  error?: unknown;
};

function readStringProperty(source: unknown, key: string): string | undefined {
  if (source == null || typeof source !== "object") {
    return undefined;
  }

  const value = (source as Record<string, unknown>)[key];
  if (typeof value === "string" && value.length > 0) {
    return value;
  }

  return undefined;
}

function readNumberProperty(source: unknown, key: string): number | undefined {
  if (source == null || typeof source !== "object") {
    return undefined;
  }

  const value = (source as Record<string, unknown>)[key];
  return typeof value === "number" && Number.isFinite(value)
    ? value
    : undefined;
}

export function findMissingMhAuthEnvKeys(
  source: NodeJS.ProcessEnv = process.env,
  overrides?: Partial<MhAuthEnv>
): Array<keyof MhAuthEnv> {
  const keys: Array<keyof MhAuthEnv> = [
    "COGNITO_CLIENT_ID",
    "COGNITO_CLIENT_SECRET",
    "COGNITO_ISSUER",
  ];

  return keys.filter((key) => {
    const overrideValue = overrides?.[key];
    if (typeof overrideValue === "string" && overrideValue.length > 0) {
      return false;
    }
    const envValue = source[key];
    return !(typeof envValue === "string" && envValue.length > 0);
  });
}

function readRequiredEnv(
  source: NodeJS.ProcessEnv,
  key: keyof MhAuthEnv
): string {
  const value = source[key];
  if (!value) {
    throw new Error(
      `[@mhadm/sdk-next] Missing required environment variable: ${key}`
    );
  }
  return value;
}

function resolveUserIdFromUnknownUser(user: unknown): string | undefined {
  if (user == null || typeof user !== "object") {
    return undefined;
  }

  const rawId = (user as UserWithOptionalId).id;
  if (typeof rawId === "string" && rawId.length > 0) {
    return rawId;
  }
  if (typeof rawId === "number" && Number.isFinite(rawId)) {
    return String(rawId);
  }
  return undefined;
}

function resolveUserIdFromUnknownToken(token: unknown): string | undefined {
  if (token == null || typeof token !== "object") {
    return undefined;
  }

  const { id, sub } = token as TokenWithOptionalValues;
  if (typeof id === "string" && id.length > 0) {
    return id;
  }
  if (typeof sub === "string" && sub.length > 0) {
    return sub;
  }
  return undefined;
}

function resolveMhAccessToken(
  user: unknown,
  token: unknown
): string | undefined {
  return (
    readStringProperty(user, "accessToken") ??
    readStringProperty(token, "accessToken")
  );
}

function resolveMhRefreshToken(
  user: unknown,
  token: unknown
): string | undefined {
  return (
    readStringProperty(user, "refreshToken") ??
    readStringProperty(token, "refreshToken")
  );
}

function resolveMhIdToken(
  user: unknown,
  token: unknown
): string | undefined {
  return (
    readStringProperty(user, "idToken") ??
    readStringProperty(token, "idToken")
  );
}

function resolveMhExpiresAt(
  user: unknown,
  token: unknown
): number | undefined {
  return (
    readNumberProperty(user, "expiresAt") ??
    readNumberProperty(token, "expiresAt")
  );
}

function resolveMhAuthError(token: unknown): "RefreshAccessTokenError" | null {
  if (token == null || typeof token !== "object") {
    return null;
  }

  return (token as TokenWithOptionalValues).error === "RefreshAccessTokenError"
    ? "RefreshAccessTokenError"
    : null;
}

function shouldRefreshAccessToken(expiresAt?: number): boolean {
  if (typeof expiresAt !== "number") {
    return false;
  }

  const nowInSeconds = Math.floor(Date.now() / 1000);
  return nowInSeconds >= expiresAt - REFRESH_BUFFER_SECONDS;
}

function withoutErrorToken(token: unknown): Record<string, unknown> {
  if (token == null || typeof token !== "object") {
    return {};
  }

  const rest = { ...(token as Record<string, unknown>) };
  delete rest.error;
  return rest;
}

async function tryRefreshCredentialsToken(input: {
  refreshToken: string;
  hostToken: unknown;
}): Promise<{
  hostToken: Record<string, unknown>;
  error?: "RefreshAccessTokenError";
}> {
  try {
    const refreshed = await refreshAuthToken(input.refreshToken);
    return {
      hostToken: {
        ...withoutErrorToken(input.hostToken),
        accessToken: refreshed.data.accessToken,
        idToken: refreshed.data.idToken,
        refreshToken: refreshed.data.refreshToken || input.refreshToken,
        expiresAt:
          Math.floor(Date.now() / 1000) + Math.max(0, refreshed.data.expiresIn),
        authContext: resolveMhAuthContextFromToken(refreshed.data.idToken),
      },
      error: undefined as undefined | "RefreshAccessTokenError",
    };
  } catch (error) {
    if (error instanceof MhApiError) {
      console.error(
        "[@mhadm/sdk-next] Failed to refresh credentials token",
        error.status,
        error.body
      );
    } else {
      console.error(
        "[@mhadm/sdk-next] Failed to refresh credentials token",
        error
      );
    }

    return {
      hostToken: withoutErrorToken(input.hostToken),
      error: "RefreshAccessTokenError" as const,
    };
  }
}

export function resolveMhAuthEnv(
  source: NodeJS.ProcessEnv = process.env,
  overrides?: Partial<MhAuthEnv>
): MhAuthEnv {
  return {
    COGNITO_CLIENT_ID:
      overrides?.COGNITO_CLIENT_ID ??
      readRequiredEnv(source, "COGNITO_CLIENT_ID"),
    COGNITO_CLIENT_SECRET:
      overrides?.COGNITO_CLIENT_SECRET ??
      readRequiredEnv(source, "COGNITO_CLIENT_SECRET"),
    COGNITO_ISSUER:
      overrides?.COGNITO_ISSUER ?? readRequiredEnv(source, "COGNITO_ISSUER"),
  };
}

export function buildDefaultProviders(
  env: MhAuthEnv
): NonNullable<NextAuthConfig["providers"]> {
  return [
    createPasswordCredentialsProvider(),
    createSocialTokenCredentialsProvider(),
    Cognito({
      clientId: env.COGNITO_CLIENT_ID,
      clientSecret: env.COGNITO_CLIENT_SECRET,
      issuer: env.COGNITO_ISSUER,
      checks: ["pkce", "state", "nonce"],
      authorization: {
        params: {
          scope: "openid email profile",
          prompt: "login",
        },
      },
      profile(profile) {
        return {
          id: profile.sub,
          email: profile.email,
          name: profile.name || profile.email || profile["cognito:username"],
          image: profile.picture || null,
          emailVerified: profile.email_verified,
        };
      },
    }),
    Cognito({
      id: "cognito-google",
      clientId: env.COGNITO_CLIENT_ID,
      clientSecret: env.COGNITO_CLIENT_SECRET,
      issuer: env.COGNITO_ISSUER,
      checks: ["pkce", "state", "nonce"],
      authorization: {
        params: {
          scope: "openid email profile",
          prompt: "login",
          identity_provider: "Google",
        },
      },
      profile(profile) {
        return {
          id: profile.sub,
          email: profile.email,
          name: profile.name || profile.email || profile["cognito:username"],
          image: profile.picture || null,
          emailVerified: profile.email_verified,
        };
      },
    }),
  ];
}

export function createMhAuthConfig(
  options: CreateMhAuthOptions = {}
): NextAuthConfig {
  const env = resolveMhAuthEnv(process.env, options.env);
  const hostCallbacks = options.config?.callbacks;
  const resolvedSecret =
    options.config?.secret ??
    process.env.AUTH_SECRET ??
    process.env.NEXTAUTH_SECRET;
  const resolvedTrustHost =
    options.config?.trustHost ?? process.env.AUTH_TRUST_HOST === "true";
  const resolvedCallbacks: NonNullable<NextAuthConfig["callbacks"]> = {
    ...hostCallbacks,
    async jwt(params) {
      let hostToken = (
        hostCallbacks?.jwt ? await hostCallbacks.jwt(params) : params.token
      ) as Record<string, unknown>;

      const provider =
        params.account?.provider ?? readStringProperty(hostToken, "provider");

      if (
        provider === CREDENTIALS_PROVIDER_ID ||
        provider === SOCIAL_TOKENS_PROVIDER_ID
      ) {
        const refreshToken = resolveMhRefreshToken(params.user, hostToken);
        const expiresAt = resolveMhExpiresAt(params.user, hostToken);

        if (refreshToken && shouldRefreshAccessToken(expiresAt)) {
          const refreshed = await tryRefreshCredentialsToken({
            refreshToken,
            hostToken,
          });
          hostToken = refreshed.error
            ? { ...refreshed.hostToken, error: refreshed.error }
            : refreshed.hostToken;
        }
      }

      const resolvedUserId =
        resolveUserIdFromUnknownUser(params.user) ??
        resolveUserIdFromUnknownToken(hostToken);
      const accessToken = resolveMhAccessToken(params.user, hostToken);
      const idToken = resolveMhIdToken(params.user, hostToken);
      const refreshToken = resolveMhRefreshToken(params.user, hostToken);
      const expiresAt = resolveMhExpiresAt(params.user, hostToken);
      const authError = resolveMhAuthError(hostToken);
      const authContext = idToken
        ? resolveMhAuthContextFromToken(idToken)
        : resolveMhAuthContextFromSession(hostToken);

      return {
        ...(hostToken as Record<string, unknown>),
        ...(resolvedUserId ? { id: resolvedUserId } : {}),
        ...(accessToken ? { accessToken } : {}),
        ...(idToken ? { idToken } : {}),
        ...(refreshToken ? { refreshToken } : {}),
        ...(typeof expiresAt === "number" ? { expiresAt } : {}),
        ...(authContext.isAuthenticated ? { authContext } : {}),
        ...(provider ? { provider } : {}),
        ...(authError ? { error: authError } : {}),
      };
    },
    async session(params) {
      const nextSession = hostCallbacks?.session
        ? await hostCallbacks.session(params)
        : params.session;

      const resolvedUserId = resolveUserIdFromUnknownToken(params.token);
      const accessToken = resolveMhAccessToken(undefined, params.token);
      const idToken = resolveMhIdToken(undefined, params.token);
      const refreshToken = resolveMhRefreshToken(undefined, params.token);
      const expiresAt = resolveMhExpiresAt(undefined, params.token);
      const authContext = resolveMhAuthContextFromSession(params.token);
      const ownerTierLabel = resolveMhOwnerTierLabel(authContext.ownerTier);

      if (!nextSession?.user) {
        return nextSession;
      }

      return {
        ...nextSession,
        ...(accessToken ? { accessToken } : {}),
        ...(idToken ? { idToken } : {}),
        ...(refreshToken ? { refreshToken } : {}),
        ...(typeof expiresAt === "number" ? { expiresAt } : {}),
        ...(authContext.isAuthenticated ? { authContext } : {}),
        user: {
          ...nextSession.user,
          ...(resolvedUserId ? { id: resolvedUserId } : {}),
          ...(authContext.ownerTier
            ? { ownerTier: authContext.ownerTier }
            : {}),
          ...(ownerTierLabel ? { role: ownerTierLabel } : {}),
        },
      };
    },
  };
  const defaultConfig: NextAuthConfig = {
    providers: options.providers ?? buildDefaultProviders(env),
    session: {
      strategy: "jwt",
      maxAge: 30 * 24 * 60 * 60,
    },
    pages: {
      signIn: DEFAULT_SIGN_IN_PAGE,
      error: DEFAULT_ERROR_PAGE,
    },
    secret: resolvedSecret,
    trustHost: resolvedTrustHost,
    callbacks: resolvedCallbacks,
  };

  return {
    ...defaultConfig,
    ...options.config,
    secret: resolvedSecret,
    trustHost: resolvedTrustHost,
    session: {
      ...defaultConfig.session,
      ...options.config?.session,
    },
    pages: {
      ...defaultConfig.pages,
      ...options.config?.pages,
    },
    callbacks: resolvedCallbacks,
    events: {
      ...defaultConfig.events,
      ...options.config?.events,
    },
    logger: {
      ...defaultConfig.logger,
      ...options.config?.logger,
    },
    providers: options.providers ?? defaultConfig.providers,
  };
}
