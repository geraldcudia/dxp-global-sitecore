import {
  ANONYMOUS_AUTH_CONTEXT,
  canStaffBookOnBehalf,
  canStaffViewOwnerData,
  type MhAuthContext,
} from "@mhadm/sdk-next";

import {
  isFeatureActionAllowed,
  type FeatureAccessAction,
} from "./feature-access";
import {
  isWebRouteAuthRequired,
  matchesWebRoutePattern,
  normalizeWebRoutePathname,
} from "src/lib/webview/route-auth-policy";

export type WebAccessMode = "full" | "readonly" | "blocked";

export type WebAccessDecision = {
  allowed: boolean;
  requiresAuth: boolean;
  mode: WebAccessMode;
  reason:
    | "public"
    | "anonymous"
    | "owner"
    | "staff-full"
    | "staff-readonly"
    | "guest"
    | "blocked";
  matchedRuleId?: string;
};

type AccessRule = {
  id: string;
  patterns: string[];
  requiresAuth: boolean;
  staffMode: "permission" | WebAccessMode;
  guestMode: WebAccessMode;
};

const ACCESS_RULES: AccessRule[] = [
  {
    id: "collaborative-guest",
    patterns: [
      "/booking/**/guest",
      "/booking/**/guest/**",
    ],
    requiresAuth: true,
    staffMode: "permission",
    guestMode: "full",
  },
  {
    id: "booking",
    patterns: ["/booking/**", "/bookings/**"],
    requiresAuth: true,
    staffMode: "permission",
    guestMode: "blocked",
  },
  {
    id: "dashboard-transactional",
    patterns: [
      "/dashboard/booking/**",
      "/dashboard/bookings/**",
      "/dashboard/points/**",
      "/dashboard/financials/**",
      "/dashboard/financial/**",
      "/dashboard/documents/**",
      "/dashboard/document/**",
      "/dashboard/referrals/**",
      "/dashboard/referral/**",
      "/point-conversion/history",
      "/point-redemption/**",
      "/pointredemption/**",
      "/pointredemptionofferdetail",
      "/pointredemptionlandingpage",
      "/pointredemptionpaymentstep1",
      "/points-conversion/history",
      "/points-redemption/**",
    ],
    requiresAuth: true,
    staffMode: "readonly",
    guestMode: "blocked",
  },
  {
    id: "dashboard-owner-view",
    patterns: [
      "/dashboard",
      "/dashboard/overview/**",
      "/dashboard/inbox/**",
      "/dashboard/wishlist/**",
      "/dashboard/settings/**",
      "/dashboard/setting/**",
      "/my-profile/**",
      "/membership/benefits/**",
      "/wishlist/**",
    ],
    requiresAuth: true,
    staffMode: "readonly",
    guestMode: "blocked",
  },
  {
    id: "owner-personalized",
    patterns: [
      "/home---personalized",
      "/personalisation-quiz-result/**",
      "/personalized-quiz-result/**",
      "/quiz/**",
    ],
    requiresAuth: true,
    staffMode: "readonly",
    guestMode: "blocked",
  },
  {
    id: "point-conversion-entry",
    patterns: ["/point-conversion/**", "/points-conversion/**"],
    requiresAuth: true,
    staffMode: "permission",
    guestMode: "blocked",
  },
];

function findAccessRule(pathname: string): AccessRule | null {
  const normalizedPathname = normalizeWebRoutePathname(pathname);

  return (
    ACCESS_RULES.find((rule) =>
      rule.patterns.some((pattern) =>
        matchesWebRoutePattern(pattern, normalizedPathname),
      ),
    ) ?? null
  );
}

function resolveStaffMode(
  rule: AccessRule,
  authContext: MhAuthContext,
): WebAccessMode {
  if (rule.staffMode !== "permission") return rule.staffMode;
  if (canStaffBookOnBehalf(authContext)) return "full";
  return canStaffViewOwnerData(authContext) ? "readonly" : "blocked";
}

export function resolveWebAccessDecision(input: {
  pathname: string;
  authContext?: MhAuthContext | null;
}): WebAccessDecision {
  const authContext = input.authContext ?? ANONYMOUS_AUTH_CONTEXT;
  const rule = findAccessRule(input.pathname);
  const requiresAuth =
    rule?.requiresAuth ?? isWebRouteAuthRequired(input.pathname);

  if (!requiresAuth) {
    return {
      allowed: true,
      requiresAuth: false,
      mode: "full",
      reason: "public",
      ...(rule ? { matchedRuleId: rule.id } : {}),
    };
  }

  if (!authContext.isAuthenticated) {
    return {
      allowed: false,
      requiresAuth: true,
      mode: "blocked",
      reason: "anonymous",
      ...(rule ? { matchedRuleId: rule.id } : {}),
    };
  }

  if (!rule) {
    return {
      allowed: true,
      requiresAuth: true,
      mode: "full",
      reason: "owner",
    };
  }

  if (authContext.actorType === "owner") {
    return {
      allowed: true,
      requiresAuth: true,
      mode: "full",
      reason: "owner",
      matchedRuleId: rule.id,
    };
  }

  if (authContext.actorType === "guest") {
    return {
      allowed: rule.guestMode !== "blocked",
      requiresAuth: true,
      mode: rule.guestMode,
      reason: rule.guestMode === "blocked" ? "blocked" : "guest",
      matchedRuleId: rule.id,
    };
  }

  if (authContext.actorType === "staff") {
    const mode = resolveStaffMode(rule, authContext);
    return {
      allowed: mode !== "blocked",
      requiresAuth: true,
      mode,
      reason:
        mode === "full"
          ? "staff-full"
          : mode === "readonly"
            ? "staff-readonly"
            : "blocked",
      matchedRuleId: rule.id,
    };
  }

  return {
    allowed: false,
    requiresAuth: true,
    mode: "blocked",
    reason: "blocked",
    matchedRuleId: rule.id,
  };
}

export function isWebActionAllowed(input: {
  action: FeatureAccessAction;
  authContext?: MhAuthContext | null;
}): boolean {
  return isFeatureActionAllowed(input);
}
