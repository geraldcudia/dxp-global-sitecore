import { parseDurationToSeconds } from "./duration";

export type InvitationRole = "OWNER" | "PARTNER" | "NOMINEE";

export type MhApiMeta = {
  requestId?: string;
  correlationId?: string;
  [key: string]: unknown;
};

export type MhApiErrorItem = {
  status?: string;
  code?: string;
  title?: string;
  detail?: string;
  source?: {
    pointer?: string;
    [key: string]: unknown;
  };
  meta?: Record<string, unknown>;
};

export type MhApiSuccessResponse<TData> = {
  status: "success";
  data: TData;
  meta?: MhApiMeta;
};

export type MhApiStatusResponse = {
  status: "success";
  data?: Record<string, unknown>;
  meta?: MhApiMeta;
};

export type MhApiFailResponse = {
  status: string;
  message?: string;
  code?: string;
  errors?: MhApiErrorItem[];
  meta?: MhApiMeta;
};

export class MhApiError extends Error {
  status: number;
  body: unknown;

  constructor(message: string, status: number, body: unknown) {
    super(message);
    this.name = "MhApiError";
    this.status = status;
    this.body = body;
  }
}

export type ExternalInvitationRequest = {
  firstName: string;
  lastName: string;
  ownerId: string;
  email: string;
  role: InvitationRole;
  tier: {
    id: string;
    code: string;
  };
  language: string;
  country: string;
  clientId: string;
  contractId: string;
  expiresIn?: string;
};

export type ExternalInvitationData = {
  invitationLink: string;
  expiresIn: string;
};

export type InvitationRequestData = Record<string, never>;

export type ValidateInvitationData = {
  email: string;
};

export type PasswordTokenData = {
  tokenType: string;
  expiresIn: number;
  accessToken: string;
  idToken: string;
  refreshToken: string;
};

export type SocialAuthMethod =
  | "google"
  | "facebook"
  | "linkedin"
  | "apple"
  | "yahoo"
  | "yahoojapan"
  | "wechat"
  | "weibo";

export type SocialCallbackTokenData = {
  expiresIn: number;
  accessToken: string;
  idToken: string;
  refreshToken: string;
  tokenType?: string;
};

export type AuthExchangeData = PasswordTokenData;

export type ImpersonationRequest = {
  email: string;
  ownerEmail?: string;
  staffUsername: string;
  staffUserId: string;
  agentUserId?: string;
  agentRole?: string;
  agentToken?: string;
  agentUsername?: string;
  staffPermission?: string;
};

export type ImpersonationTokenData = {
  code: string;
  redirectUrl: string;
  tokenType?: string;
  expiresIn?: number;
  accessToken?: string;
  idToken?: string;
  refreshToken?: string;
};

export type LogoutData = Record<string, never>;

type ApiRequestOptions = {
  baseUrl?: string;
  headers?: HeadersInit;
};

const DEFAULT_USER_API_BASE_URL = "http://localhost:3000";

function readEnv(name: string): string | undefined {
  if (typeof process === "undefined") {
    return undefined;
  }

  const value = process.env?.[name];
  return typeof value === "string" && value.length > 0 ? value : undefined;
}

function normalizeBaseUrl(baseUrl: string): string {
  return baseUrl.replace(/\/+$/, "");
}

function joinUrl(baseUrl: string, pathnameWithQuery: string): string {
  const normalizedBaseUrl = normalizeBaseUrl(baseUrl);
  if (pathnameWithQuery.startsWith("/")) {
    return `${normalizedBaseUrl}${pathnameWithQuery}`;
  }
  return `${normalizedBaseUrl}/${pathnameWithQuery}`;
}

export function resolveMhUserApiBaseUrl(overrides?: {
  baseUrl?: string;
}): string {
  const resolved =
    overrides?.baseUrl ??
    readEnv("MH_USER_API_BASE_URL") ??
    DEFAULT_USER_API_BASE_URL;

  return normalizeBaseUrl(resolved);
}

function extractApiErrorMessage(
  fallbackMessage: string,
  parsedBody: unknown,
): string {
  if (parsedBody == null || typeof parsedBody !== "object") {
    return fallbackMessage;
  }

  const candidate = parsedBody as {
    message?: unknown;
    errors?: unknown;
  };

  if (Array.isArray(candidate.errors) && candidate.errors.length > 0) {
    const firstError = candidate.errors[0];
    if (firstError && typeof firstError === "object") {
      const detail = (firstError as { detail?: unknown }).detail;
      if (typeof detail === "string" && detail.length > 0) {
        return detail;
      }

      const title = (firstError as { title?: unknown }).title;
      if (typeof title === "string" && title.length > 0) {
        return title;
      }
    }
  }

  if (typeof candidate.message === "string" && candidate.message.length > 0) {
    return candidate.message;
  }

  return fallbackMessage;
}

async function parseJsonResponse(response: Response): Promise<unknown> {
  const text = await response.text();

  if (!text) {
    return null;
  }

  try {
    return JSON.parse(text) as unknown;
  } catch {
    return text;
  }
}

async function postJson<TResponse>(
  pathnameWithQuery: string,
  body: unknown,
  options: ApiRequestOptions = {},
): Promise<TResponse> {
  const response = await fetch(
    joinUrl(
      resolveMhUserApiBaseUrl({ baseUrl: options.baseUrl }),
      pathnameWithQuery,
    ),
    {
      method: "POST",
      headers: {
        "content-type": "application/json",
        accept: "application/json",
        ...options.headers,
      },
      body: JSON.stringify(body),
    },
  );

  const parsedBody = await parseJsonResponse(response);

  if (!response.ok) {
    const fallbackMessage = `Request failed with status ${response.status}`;
    const message = extractApiErrorMessage(fallbackMessage, parsedBody);

    throw new MhApiError(message, response.status, parsedBody);
  }

  return parsedBody as TResponse;
}

async function getJson<TResponse>(
  pathnameWithQuery: string,
  options: ApiRequestOptions = {},
): Promise<TResponse> {
  const response = await fetch(
    joinUrl(
      resolveMhUserApiBaseUrl({ baseUrl: options.baseUrl }),
      pathnameWithQuery,
    ),
    {
      method: "GET",
      headers: {
        accept: "application/json",
        ...options.headers,
      },
    },
  );

  const parsedBody = await parseJsonResponse(response);

  if (!response.ok) {
    const fallbackMessage = `Request failed with status ${response.status}`;
    const message = extractApiErrorMessage(fallbackMessage, parsedBody);

    throw new MhApiError(message, response.status, parsedBody);
  }

  return parsedBody as TResponse;
}

async function deleteJson<TResponse>(
  pathnameWithQuery: string,
  options: ApiRequestOptions = {},
): Promise<TResponse> {
  const response = await fetch(
    joinUrl(
      resolveMhUserApiBaseUrl({ baseUrl: options.baseUrl }),
      pathnameWithQuery,
    ),
    {
      method: "DELETE",
      headers: {
        accept: "application/json",
        ...options.headers,
      },
    },
  );

  const parsedBody = await parseJsonResponse(response);

  if (!response.ok) {
    const fallbackMessage = `Request failed with status ${response.status}`;
    const message = extractApiErrorMessage(fallbackMessage, parsedBody);

    throw new MhApiError(message, response.status, parsedBody);
  }

  return parsedBody as TResponse;
}

export function generateRandomOwnerId(): string {
  const min = 100000;
  const max = 999999;
  return String(Math.floor(Math.random() * (max - min + 1)) + min);
}

export function extractInvitationTokenFromLink(
  invitationLink: string,
): string | null {
  const queryIndex = invitationLink.indexOf("?");
  if (queryIndex < 0) {
    return null;
  }

  const queryString = invitationLink.slice(queryIndex + 1);
  const pairs = queryString.split("&");

  for (const pair of pairs) {
    const [rawKey, ...rest] = pair.split("=");
    if (rawKey !== "token") {
      continue;
    }

    const rawValue = rest.join("=");
    if (!rawValue) {
      return null;
    }

    try {
      return decodeURIComponent(rawValue);
    } catch {
      return rawValue;
    }
  }

  return null;
}

function normalizeInvitationToken(token: string): string {
  return token.trim().replace(/ /g, "+");
}

function normalizeRedirectUri(redirectUri: string): string {
  return redirectUri.trim();
}

function normalizeSocialMethod(method: string): SocialAuthMethod {
  return method.trim().toLowerCase() as SocialAuthMethod;
}

function normalizeExpiresInDuration(
  expiresIn: string | undefined,
): string | undefined {
  if (typeof expiresIn !== "string") {
    return undefined;
  }

  const trimmed = expiresIn.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

export async function requestExternalInvitation(
  input: ExternalInvitationRequest,
  options: ApiRequestOptions & {
    apiKey?: string;
  },
): Promise<MhApiSuccessResponse<ExternalInvitationData>> {
  const expiresIn = normalizeExpiresInDuration(input.expiresIn);

  return postJson<MhApiSuccessResponse<ExternalInvitationData>>(
    "/v1/external/invitations",
    {
      data: {
        firstName: input.firstName,
        lastName: input.lastName,
        email: input.email,
        role: input.role,
        tier: input.tier,
        language: input.language,
        country: input.country,
        ownerId: input.ownerId,
        clientId: input.clientId,
        contractId: input.contractId,
        ...(expiresIn ? { expiresIn } : {}),
      },
    },
    {
      baseUrl: options.baseUrl,
      headers: {
        ...options.headers,
        ...(options.apiKey ? { "x-api-key": options.apiKey } : {}),
      },
    },
  );
}

export async function deleteExternalInvitationTestUser(
  email: string,
  options: ApiRequestOptions & {
    apiKey?: string;
  },
): Promise<unknown> {
  const normalizedEmail = email.trim();
  const encodedEmail = encodeURIComponent(normalizedEmail);

  return deleteJson<unknown>(
    `/v1/external/invitations/test-user/${encodedEmail}`,
    {
      baseUrl: options.baseUrl,
      headers: {
        ...options.headers,
        ...(options.apiKey ? { "x-api-key": options.apiKey } : {}),
      },
    },
  );
}

export async function validateInvitationToken(
  token: string,
  options: ApiRequestOptions = {},
): Promise<MhApiSuccessResponse<ValidateInvitationData>> {
  return postJson<MhApiSuccessResponse<ValidateInvitationData>>(
    "/v1/invitations/validate",
    {
      data: {
        token: normalizeInvitationToken(token),
      },
    },
    options,
  );
}

export async function requestInvitation(
  email: string,
  options: ApiRequestOptions = {},
): Promise<MhApiStatusResponse> {
  const normalizedEmail = email.trim();

  return postJson<MhApiStatusResponse>(
    "/v1/invitations/request",
    {
      data: {
        email: normalizedEmail,
      },
    },
    options,
  );
}

export async function requestImpersonationTokens(
  input: ImpersonationRequest,
  options: ApiRequestOptions & {
    apiKey?: string;
    authorization?: string;
  } = {},
): Promise<MhApiSuccessResponse<ImpersonationTokenData>> {
  const normalizedEmail = input.email.trim();
  const normalizedOwnerEmail = (input.ownerEmail ?? input.email).trim();
  const normalizedStaffUsername = input.staffUsername.trim();
  const normalizedStaffUserId = input.staffUserId.trim();
  const normalizedAgentUserId = (input.agentUserId ?? input.staffUserId).trim();
  const normalizedAgentUsername = (
    input.agentUsername ?? input.staffUsername
  ).trim();
  const normalizedAgentRole = input.agentRole?.trim();
  const normalizedAgentToken = input.agentToken?.trim();
  const normalizedStaffPermission =
    input.staffPermission?.trim() || "BOOKINGS_READ";

  return postJson<MhApiSuccessResponse<ImpersonationTokenData>>(
    "/v1/external/auth/impersonate",
    {
      data: {
        email: normalizedEmail,
        ownerEmail: normalizedOwnerEmail,
        staffUsername: normalizedStaffUsername,
        staffUserId: normalizedStaffUserId,
        agentUserId: normalizedAgentUserId,
        ...(normalizedAgentRole ? { agentRole: normalizedAgentRole } : {}),
        ...(normalizedAgentToken ? { agentToken: normalizedAgentToken } : {}),
        ...(normalizedAgentUsername
          ? { agentUsername: normalizedAgentUsername }
          : {}),
        staffPermission: normalizedStaffPermission,
      },
    },
    {
      baseUrl: options.baseUrl,
      headers: {
        ...options.headers,
        ...(options.apiKey ? { "x-api-key": options.apiKey } : {}),
        ...(options.authorization
          ? { authorization: options.authorization }
          : {}),
      },
    },
  );
}

/**
 * Exchanges a short-lived sign-in code for the token set used by the MH session flow.
 * @param {string} code - One-time code returned by the upstream impersonation/auth flow.
 * @param {ApiRequestOptions} options - Optional API overrides such as base URL or headers.
 * @returns {Promise<MhApiSuccessResponse<AuthExchangeData>>} The exchanged token payload.
 */
export async function exchangeAuthCode(
  code: string,
  options: ApiRequestOptions = {},
): Promise<MhApiSuccessResponse<AuthExchangeData>> {
  return postJson<MhApiSuccessResponse<AuthExchangeData>>(
    "/v1/auth/exchange",
    {
      data: {
        code: code.trim(),
      },
    },
    options,
  );
}

export async function requestPasswordReset(
  email: string,
  options: ApiRequestOptions = {},
): Promise<MhApiStatusResponse> {
  const normalizedEmail = email.trim();

  return postJson<MhApiStatusResponse>(
    "/v1/password-reset/request",
    {
      data: {
        email: normalizedEmail,
      },
    },
    options,
  );
}

export async function validatePasswordResetToken(
  token: string,
  options: ApiRequestOptions = {},
): Promise<MhApiStatusResponse> {
  return postJson<MhApiStatusResponse>(
    "/v1/password-reset/validate",
    {
      data: {
        token: normalizeInvitationToken(token),
      },
    },
    options,
  );
}

export async function confirmPasswordReset(
  token: string,
  password: string,
  options: ApiRequestOptions = {},
): Promise<MhApiStatusResponse> {
  return postJson<MhApiStatusResponse>(
    "/v1/password-reset/confirm",
    {
      data: {
        token: normalizeInvitationToken(token),
        password,
      },
    },
    options,
  );
}

export async function acceptInvitationWithPassword(
  email: string,
  password: string,
  invitationToken: string,
  options: ApiRequestOptions = {},
): Promise<MhApiSuccessResponse<PasswordTokenData>> {
  const normalizedEmail = email.trim();
  const normalizedToken = normalizeInvitationToken(invitationToken);
  const query = new URLSearchParams({ method: "password" }).toString();

  return postJson<MhApiSuccessResponse<PasswordTokenData>>(
    `/v1/signin?${query}`,
    {
      data: {
        credentials: {
          email: normalizedEmail,
          password,
        },
        invitationToken: normalizedToken,
      },
    },
    options,
  );
}

export async function signInWithPassword(
  email: string,
  password: string,
  options: ApiRequestOptions & {
    invitationToken?: string;
  } = {},
): Promise<MhApiSuccessResponse<PasswordTokenData>> {
  const apiRequestOptions: ApiRequestOptions = {
    baseUrl: options.baseUrl,
    headers: options.headers,
  };
  const normalizedEmail = email.trim();
  const normalizedInvitationToken = options.invitationToken
    ? normalizeInvitationToken(options.invitationToken)
    : undefined;
  const query = new URLSearchParams({ method: "password" }).toString();

  return postJson<MhApiSuccessResponse<PasswordTokenData>>(
    `/v1/signin?${query}`,
    {
      data: {
        credentials: {
          email: normalizedEmail,
          password,
        },
        ...(normalizedInvitationToken
          ? { invitationToken: normalizedInvitationToken }
          : {}),
      },
    },
    apiRequestOptions,
  );
}

export function buildSocialSignInStartUrl(
  method: SocialAuthMethod,
  redirectUri: string,
  options: {
    baseUrl?: string;
  } = {},
): string {
  const query = new URLSearchParams({
    method: normalizeSocialMethod(method),
    redirectUri: normalizeRedirectUri(redirectUri),
  }).toString();

  return joinUrl(
    resolveMhUserApiBaseUrl({ baseUrl: options.baseUrl }),
    `/v1/signin?${query}`,
  );
}

export function buildSocialInvitationAcceptStartUrl(
  method: SocialAuthMethod,
  invitationToken: string,
  redirectUri: string,
  options: {
    baseUrl?: string;
  } = {},
): string {
  const query = new URLSearchParams({
    method: normalizeSocialMethod(method),
    invitationToken: normalizeInvitationToken(invitationToken),
    redirectUri: normalizeRedirectUri(redirectUri),
  }).toString();

  return joinUrl(
    resolveMhUserApiBaseUrl({ baseUrl: options.baseUrl }),
    `/v1/signin?${query}`,
  );
}

function readStringFromSearchParams(
  params: URLSearchParams,
  key: string,
): string | undefined {
  const value = params.get(key);
  if (typeof value !== "string") {
    return undefined;
  }

  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

export function parseSocialCallbackTokenData(
  params: URLSearchParams,
): SocialCallbackTokenData | null {
  const accessToken = readStringFromSearchParams(params, "accessToken");
  const idToken = readStringFromSearchParams(params, "idToken");
  const refreshToken = readStringFromSearchParams(params, "refreshToken");
  const expiresIn = parseDurationToSeconds(
    readStringFromSearchParams(params, "expiresIn"),
  );

  if (!accessToken || !idToken || !refreshToken || !expiresIn) {
    return null;
  }

  const tokenType = readStringFromSearchParams(params, "tokenType");

  return {
    accessToken,
    idToken,
    refreshToken,
    expiresIn,
    ...(tokenType ? { tokenType } : {}),
  };
}

export async function refreshAuthToken(
  refreshToken: string,
  options: ApiRequestOptions = {},
): Promise<MhApiSuccessResponse<PasswordTokenData>> {
  return postJson<MhApiSuccessResponse<PasswordTokenData>>(
    "/v1/auth/refresh",
    {
      data: {
        refreshToken,
      },
    },
    options,
  );
}

export async function fetchAuthenticatedProfile(
  options: ApiRequestOptions & {
    accessToken: string;
    userId?: string;
  },
): Promise<unknown> {
  return getJson<unknown>("/v1/profile", {
    baseUrl: options.baseUrl,
    headers: {
      ...options.headers,
      authorization: `Bearer ${options.accessToken}`,
      ...(options.userId ? { "x-user-id": options.userId } : {}),
    },
  });
}

export async function logoutWithRefreshToken(
  refreshToken: string,
  options: ApiRequestOptions & {
    accessToken?: string;
  } = {},
): Promise<MhApiSuccessResponse<LogoutData>> {
  return postJson<MhApiSuccessResponse<LogoutData>>(
    "/v1/auth/logout",
    {
      data: {
        refreshToken,
      },
    },
    {
      ...options,
      headers: {
        ...options.headers,
        ...(options.accessToken
          ? { authorization: `Bearer ${options.accessToken}` }
          : {}),
      },
    },
  );
}
