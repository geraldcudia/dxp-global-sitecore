import Credentials from "next-auth/providers/credentials";
import { CredentialsSignin } from "next-auth";

import {
  MhApiError,
  type MhApiSuccessResponse,
  type PasswordTokenData,
  resolveMhUserApiBaseUrl,
  signInWithPassword,
} from "./invitation-api";

type JwtPayload = {
  sub?: unknown;
  email?: unknown;
  name?: unknown;
};

type MhCredentialsUser = {
  id: string;
  email: string;
  name: string;
  accessToken: string;
  idToken: string;
  refreshToken: string;
  expiresAt: number;
};

type ApiErrorPayload = {
  code?: unknown;
  message?: unknown;
  errors?: Array<{
    status?: unknown;
    code?: unknown;
    detail?: unknown;
    title?: unknown;
  }>;
};

type MhCredentialsErrorCode =
  | "email-not-found"
  | "password-incorrect"
  | "sign-in-error"
  | "activation-failed";

class MhCredentialsSigninError extends CredentialsSignin {
  constructor(code: MhCredentialsErrorCode) {
    super();
    this.code = code;
  }
}

function asNonEmptyString(value: unknown): string | null {
  if (typeof value !== "string") {
    return null;
  }

  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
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
    "="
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

function collectApiErrorMessages(error: MhApiError): string[] {
  const messages: string[] = [];

  if (typeof error.message === "string" && error.message.length > 0) {
    messages.push(error.message.toLowerCase());
  }

  if (!error.body || typeof error.body !== "object") {
    return messages;
  }

  const typedBody = error.body as ApiErrorPayload;

  if (typeof typedBody.message === "string" && typedBody.message.length > 0) {
    messages.push(typedBody.message.toLowerCase());
  }

  if (!Array.isArray(typedBody.errors)) {
    return messages;
  }

  for (const apiError of typedBody.errors) {
    if (typeof apiError?.detail === "string" && apiError.detail.length > 0) {
      messages.push(apiError.detail.toLowerCase());
    }
    if (typeof apiError?.title === "string" && apiError.title.length > 0) {
      messages.push(apiError.title.toLowerCase());
    }
  }

  return messages;
}

function collectApiErrorCodes(error: MhApiError): string[] {
  const codes: string[] = [];

  if (!error.body || typeof error.body !== "object") {
    return codes;
  }

  const typedBody = error.body as ApiErrorPayload;

  const rootCode = asNonEmptyString(typedBody.code);
  if (rootCode) {
    codes.push(rootCode.toLowerCase());
  }

  if (!Array.isArray(typedBody.errors)) {
    return codes;
  }

  for (const apiError of typedBody.errors) {
    const itemCode = asNonEmptyString(apiError?.code);
    if (itemCode) {
      codes.push(itemCode.toLowerCase());
    }
  }

  return codes;
}

function isRetryableSignInError(error: MhApiError): boolean {
  if (error.status === 502 || error.status === 503 || error.status === 504) {
    return true;
  }

  return collectApiErrorCodes(error).some((code) =>
    ["upstream_error", "internal_error", "service_unavailable"].includes(code)
  );
}

async function sleep(ms: number): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, ms));
}

async function signInWithPasswordRetry(input: {
  email: string;
  password: string;
  baseUrl: string;
  invitationToken?: string;
}): Promise<MhApiSuccessResponse<PasswordTokenData>> {
  const maxAttempts = 6;

  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      return await signInWithPassword(input.email, input.password, {
        baseUrl: input.baseUrl,
        invitationToken: input.invitationToken,
      });
    } catch (error) {
      if (
        error instanceof MhApiError &&
        isRetryableSignInError(error) &&
        attempt < maxAttempts
      ) {
        await sleep(1200);
        continue;
      }

      throw error;
    }
  }

  throw new Error("Unexpected sign-in retry exhaustion");
}

function resolveSignInErrorCode(error: MhApiError): MhCredentialsErrorCode {
  const messages = collectApiErrorMessages(error);
  const codes = collectApiErrorCodes(error);

  const messageBlob = messages.join(" ");
  const codeBlob = codes.join(" ");

  const isEmailNotFound =
    codeBlob.includes("account_not_found") ||
    codeBlob.includes("user_not_found") ||
    codeBlob.includes("email_not_found") ||
    codeBlob.includes("no_account") ||
    messageBlob.includes("no account is associated") ||
    messageBlob.includes("account not found") ||
    messageBlob.includes("email not found") ||
    messageBlob.includes("user not found");
  if (isEmailNotFound) {
    return "email-not-found";
  }

  const isIncorrectPassword =
    codeBlob.includes("password_incorrect") ||
    codeBlob.includes("invalid_password") ||
    codeBlob.includes("wrong_password") ||
    messageBlob.includes("password entered is incorrect") ||
    messageBlob.includes("incorrect password") ||
    messageBlob.includes("invalid password") ||
    messageBlob.includes("wrong password") ||
    messageBlob.includes("invalid credentials");
  if (isIncorrectPassword) {
    return "password-incorrect";
  }

  return "sign-in-error";
}

function mapTokenDataToUser(input: {
  requestedEmail: string;
  tokens: PasswordTokenData;
}): MhCredentialsUser {
  const payload = decodeJwtPayload(input.tokens.idToken);
  const userId = asNonEmptyString(payload?.sub) ?? input.requestedEmail;
  const email = asNonEmptyString(payload?.email) ?? input.requestedEmail;
  const name = asNonEmptyString(payload?.name) ?? email;

  return {
    id: userId,
    email,
    name,
    accessToken: input.tokens.accessToken,
    idToken: input.tokens.idToken,
    refreshToken: input.tokens.refreshToken,
    expiresAt: Math.floor(Date.now() / 1000) + input.tokens.expiresIn,
  };
}

export function createPasswordCredentialsProvider() {
  return Credentials({
    id: "credentials",
    name: "Email and Password",
    credentials: {
      email: { label: "Email", type: "email" },
      password: { label: "Password", type: "password" },
      invitationToken: { label: "Invitation Token", type: "text" },
    },
    async authorize(credentials) {
      const email = asNonEmptyString(credentials?.email);
      const password = asNonEmptyString(credentials?.password);
      const invitationToken = asNonEmptyString(credentials?.invitationToken);

      if (!email || !password) {
        return null;
      }

      const baseUrl = resolveMhUserApiBaseUrl();

      let signinResponse: MhApiSuccessResponse<PasswordTokenData>;
      try {
        signinResponse = await signInWithPasswordRetry({
          email,
          password,
          baseUrl,
          invitationToken: invitationToken ?? undefined,
        });
      } catch (error) {
        if (error instanceof MhApiError) {
          throw new MhCredentialsSigninError(resolveSignInErrorCode(error));
        }
        throw error;
      }

      return mapTokenDataToUser({
        requestedEmail: email,
        tokens: signinResponse.data,
      });
    },
  });
}
