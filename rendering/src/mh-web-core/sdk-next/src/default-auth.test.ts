import assert from "node:assert/strict";
import test from "node:test";

import { createMhAuthRouteHandlers } from "./default-auth";

const ENV_KEYS = [
  "AUTH_SECRET",
  "AUTH_TRUST_HOST",
  "AUTH_URL",
  "NEXTAUTH_URL",
  "COGNITO_CLIENT_ID",
  "COGNITO_CLIENT_SECRET",
  "COGNITO_ISSUER",
] as const;

function snapshotEnv(): Partial<Record<(typeof ENV_KEYS)[number], string>> {
  return Object.fromEntries(
    ENV_KEYS.map((key) => [key, process.env[key]]),
  ) as Partial<Record<(typeof ENV_KEYS)[number], string>>;
}

function restoreEnv(
  snapshot: Partial<Record<(typeof ENV_KEYS)[number], string>>,
) {
  for (const key of ENV_KEYS) {
    const value = snapshot[key];
    if (typeof value === "string") {
      process.env[key] = value;
    } else {
      delete process.env[key];
    }
  }
}

test("auth route handlers use the request host when AUTH_URL is fixed elsewhere", async () => {
  const envSnapshot = snapshotEnv();

  process.env.AUTH_SECRET = "test-auth-secret-test-auth-secret";
  process.env.AUTH_URL = "https://mh-dev.nprd.anantaravacationclub.com";
  process.env.NEXTAUTH_URL = "https://mh-dev.nprd.anantaravacationclub.com";
  delete process.env.AUTH_TRUST_HOST;
  process.env.COGNITO_CLIENT_ID = "test-client-id";
  process.env.COGNITO_CLIENT_SECRET = "test-client-secret";
  process.env.COGNITO_ISSUER =
    "https://cognito-idp.ap-southeast-1.amazonaws.com/test";

  try {
    const handlers = createMhAuthRouteHandlers();
    const response = await handlers.GET(
      new Request(
        "https://mh-processing-cn-dev.nprd.anantaravacationclub.com/api/auth/providers",
        {
          headers: {
            host: "mh-processing-cn-dev.nprd.anantaravacationclub.com",
            "x-forwarded-proto": "https",
          },
        },
      ) as never,
    );

    assert.equal(response.status, 200);
    const providers = (await response.json()) as {
      "social-tokens": {
        signinUrl: string;
        callbackUrl: string;
      };
    };

    assert.equal(
      providers["social-tokens"].signinUrl,
      "https://mh-processing-cn-dev.nprd.anantaravacationclub.com/api/auth/signin/social-tokens",
    );
    assert.equal(
      providers["social-tokens"].callbackUrl,
      "https://mh-processing-cn-dev.nprd.anantaravacationclub.com/api/auth/callback/social-tokens",
    );
  } finally {
    restoreEnv(envSnapshot);
  }
});

test("auth route handlers prefer forwarded host when Azure request URL is internal", async () => {
  const envSnapshot = snapshotEnv();

  process.env.AUTH_SECRET = "test-auth-secret-test-auth-secret";
  process.env.AUTH_URL = "https://mh-dev.nprd.anantaravacationclub.com";
  process.env.NEXTAUTH_URL = "https://mh-dev.nprd.anantaravacationclub.com";
  delete process.env.AUTH_TRUST_HOST;
  process.env.COGNITO_CLIENT_ID = "test-client-id";
  process.env.COGNITO_CLIENT_SECRET = "test-client-secret";
  process.env.COGNITO_ISSUER =
    "https://cognito-idp.ap-southeast-1.amazonaws.com/test";

  try {
    const handlers = createMhAuthRouteHandlers();
    const response = await handlers.GET(
      new Request("https://0.0.0.0:8080/api/auth/providers", {
        headers: {
          host: "0.0.0.0:8080",
          "x-forwarded-host":
            "mh-processing-cn-dev.nprd.anantaravacationclub.com",
          "x-forwarded-proto": "https",
        },
      }) as never,
    );

    assert.equal(response.status, 200);
    const providers = (await response.json()) as {
      "social-tokens": {
        signinUrl: string;
        callbackUrl: string;
      };
    };

    assert.equal(
      providers["social-tokens"].signinUrl,
      "https://mh-processing-cn-dev.nprd.anantaravacationclub.com/api/auth/signin/social-tokens",
    );
    assert.equal(
      providers["social-tokens"].callbackUrl,
      "https://mh-processing-cn-dev.nprd.anantaravacationclub.com/api/auth/callback/social-tokens",
    );
  } finally {
    restoreEnv(envSnapshot);
  }
});

test("auth route handlers fall back to AUTH_URL when all request hosts are internal", async () => {
  const envSnapshot = snapshotEnv();

  process.env.AUTH_SECRET = "test-auth-secret-test-auth-secret";
  process.env.AUTH_URL = "https://mh-dev.nprd.anantaravacationclub.com";
  process.env.NEXTAUTH_URL = "https://mh-dev.nprd.anantaravacationclub.com";
  delete process.env.AUTH_TRUST_HOST;
  process.env.COGNITO_CLIENT_ID = "test-client-id";
  process.env.COGNITO_CLIENT_SECRET = "test-client-secret";
  process.env.COGNITO_ISSUER =
    "https://cognito-idp.ap-southeast-1.amazonaws.com/test";

  try {
    const handlers = createMhAuthRouteHandlers();
    const response = await handlers.GET(
      new Request("https://0.0.0.0:8080/api/auth/providers", {
        headers: {
          host: "0.0.0.0:8080",
          "x-forwarded-proto": "https",
        },
      }) as never,
    );

    assert.equal(response.status, 200);
    const providers = (await response.json()) as {
      credentials: {
        signinUrl: string;
        callbackUrl: string;
      };
    };

    assert.equal(
      providers.credentials.signinUrl,
      "https://mh-dev.nprd.anantaravacationclub.com/api/auth/signin/credentials",
    );
    assert.equal(
      providers.credentials.callbackUrl,
      "https://mh-dev.nprd.anantaravacationclub.com/api/auth/callback/credentials",
    );
  } finally {
    restoreEnv(envSnapshot);
  }
});
