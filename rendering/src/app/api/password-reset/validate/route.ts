import { MhApiError, validatePasswordResetToken } from "@mhadm/core/server";
import { NextResponse } from "next/server";

type RequestPayload = {
  token?: string;
};

function asNonEmptyString(value: unknown): string | null {
  if (typeof value !== "string") {
    return null;
  }

  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

export async function POST(request: Request) {
  let payload: RequestPayload;

  try {
    payload = (await request.json()) as RequestPayload;
  } catch {
    return NextResponse.json(
      {
        status: "fail",
        message: "Invalid JSON payload",
      },
      { status: 400 },
    );
  }

  const token = asNonEmptyString(payload.token);
  if (!token) {
    return NextResponse.json(
      {
        status: "fail",
        message: "token is required",
      },
      { status: 400 },
    );
  }

  try {
    const response = await validatePasswordResetToken(token, {
      baseUrl: asNonEmptyString(process.env.MH_USER_API_BASE_URL) ?? undefined,
    });

    return NextResponse.json(response, { status: 200 });
  } catch (error) {
    if (error instanceof MhApiError) {
      return NextResponse.json(error.body, { status: error.status });
    }

    return NextResponse.json(
      {
        status: "fail",
        message: "Unexpected error while validating password reset token",
      },
      { status: 500 },
    );
  }
}
