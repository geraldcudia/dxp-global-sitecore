type AuthDebugInfo = {
  AUTH_SECRET: boolean;
  NEXTAUTH_SECRET: boolean;
  AUTH_TRUST_HOST?: string;
  NEXTAUTH_URL?: string;
  AUTH_URL?: string;
  COGNITO_CLIENT_ID: boolean;
  COGNITO_CLIENT_SECRET: boolean;
  COGNITO_ISSUER: boolean;
  NODE_ENV?: string;
};

export function getAuthDebugInfo(): AuthDebugInfo {
  return {
    AUTH_SECRET: Boolean(process.env.AUTH_SECRET),
    NEXTAUTH_SECRET: Boolean(process.env.NEXTAUTH_SECRET),
    AUTH_TRUST_HOST: process.env.AUTH_TRUST_HOST,
    NEXTAUTH_URL: process.env.NEXTAUTH_URL,
    AUTH_URL: process.env.AUTH_URL,
    COGNITO_CLIENT_ID: Boolean(process.env.COGNITO_CLIENT_ID),
    COGNITO_CLIENT_SECRET: Boolean(process.env.COGNITO_CLIENT_SECRET),
    COGNITO_ISSUER: Boolean(process.env.COGNITO_ISSUER),
    NODE_ENV: process.env.NODE_ENV,
  };
}

function isDebugAllowed() {
  return (
    process.env.NODE_ENV !== "production" || process.env.AUTH_DEBUG === "true"
  );
}

export function createAuthDebugResponse(): Response {
  if (!isDebugAllowed()) {
    return new Response("Not Found", { status: 404 });
  }

  return new Response(
    JSON.stringify({ ok: true, env: getAuthDebugInfo() }, null, 2),
    {
      status: 200,
      headers: {
        "content-type": "application/json",
      },
    }
  );
}

export async function GET() {
  return createAuthDebugResponse();
}
