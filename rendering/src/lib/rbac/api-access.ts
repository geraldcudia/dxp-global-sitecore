import { resolveMhAuthContextFromSession } from "@mhadm/sdk-next";

import { resolveWebAccessDecision } from "./access-matrix";
import {
  resolveFeatureAccessDecision,
  type FeatureAccessAction,
  type FeatureAccessDecision,
} from "./feature-access";

export type ApiAccessDecision = {
  allowed: boolean;
  status: number;
  code: "UNAUTHORIZED" | "FORBIDDEN" | "OK";
  message: string;
};

function normalizeDabPath(path: string[]): string {
  return `/${path.join("/")}`.replace(/\/+/gu, "/").toLowerCase();
}

function isPointConversionSubmitPath(pathname: string): boolean {
  return /^\/v1\/point-conversion\/partners\/[^/]+\/?$/u.test(pathname);
}

function isBookingMutationPath(pathname: string): boolean {
  return (
    pathname.startsWith("/v1/bookings") ||
    pathname.startsWith("/mock/bookings") ||
    pathname.startsWith("/mock/booking")
  );
}

function resolveDabFeatureAction(input: {
  method: "GET" | "POST";
  pathname: string;
}): FeatureAccessAction | null {
  if (input.method !== "POST") {
    return null;
  }

  if (isPointConversionSubmitPath(input.pathname)) {
    return "point-conversion-submit";
  }

  if (isBookingMutationPath(input.pathname)) {
    return "booking-submit";
  }

  return null;
}

function featureDecisionToApiDecision(
  decision: FeatureAccessDecision,
): ApiAccessDecision {
  return {
    allowed: decision.allowed,
    status: decision.status,
    code: decision.code,
    message: decision.message,
  };
}

export function resolveDabApiAccessDecision(input: {
  method: "GET" | "POST";
  path: string[];
  session: unknown;
}): ApiAccessDecision {
  const pathname = normalizeDabPath(input.path);
  const authContext = resolveMhAuthContextFromSession(input.session);
  const featureAction = resolveDabFeatureAction({
    method: input.method,
    pathname,
  });

  if (featureAction) {
    const featureDecision = resolveFeatureAccessDecision({
      action: featureAction,
      authContext,
    });

    if (!featureDecision.allowed) {
      return featureDecisionToApiDecision(featureDecision);
    }
  }

  if (!authContext.isAuthenticated) {
    return {
      allowed: true,
      status: 200,
      code: "OK",
      message: "No local RBAC decision required for anonymous DAB request.",
    };
  }

  const pageLikeDecision = resolveWebAccessDecision({
    pathname,
    authContext,
  });

  if (!pageLikeDecision.allowed && pageLikeDecision.requiresAuth) {
    return {
      allowed: false,
      status: pageLikeDecision.reason === "anonymous" ? 401 : 403,
      code:
        pageLikeDecision.reason === "anonymous" ? "UNAUTHORIZED" : "FORBIDDEN",
      message: "This resource is not available for the current user role.",
    };
  }

  return {
    allowed: true,
    status: 200,
    code: "OK",
    message: "Allowed.",
  };
}
