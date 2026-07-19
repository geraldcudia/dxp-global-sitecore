import {
  ANONYMOUS_AUTH_CONTEXT,
  canStaffBookOnBehalf,
  type MhAuthContext,
} from "@mhadm/sdk-next";

export type FeatureAccessAction =
  | "booking-submit"
  | "point-conversion-submit"
  | "point-redemption-submit"
  | "wishlist-toggle";

export type FeatureAccessCode = "OK" | "UNAUTHORIZED" | "FORBIDDEN";

export type FeatureAccessReason =
  | "anonymous"
  | "owner"
  | "staff-permitted"
  | "staff-readonly"
  | "guest"
  | "blocked";

export type FeatureAccessDecision = {
  action: FeatureAccessAction;
  allowed: boolean;
  status: 200 | 401 | 403;
  code: FeatureAccessCode;
  reason: FeatureAccessReason;
  message: string;
};

export type FeatureAccessPolicy = {
  label: string;
  allowOwner: boolean;
  allowStaffBookingPermission: boolean;
};

const FEATURE_ACCESS_POLICIES: Record<
  FeatureAccessAction,
  FeatureAccessPolicy
> = {
  "booking-submit": {
    label: "Booking actions",
    allowOwner: true,
    allowStaffBookingPermission: true,
  },
  "point-conversion-submit": {
    label: "Point conversion",
    allowOwner: true,
    allowStaffBookingPermission: true,
  },
  "point-redemption-submit": {
    label: "Point redemption",
    allowOwner: true,
    allowStaffBookingPermission: false,
  },
  "wishlist-toggle": {
    label: "Wishlist actions",
    allowOwner: true,
    allowStaffBookingPermission: false,
  },
};

function blockedDecision(input: {
  action: FeatureAccessAction;
  status: 401 | 403;
  code: Exclude<FeatureAccessCode, "OK">;
  reason: FeatureAccessReason;
  message: string;
}): FeatureAccessDecision {
  return {
    action: input.action,
    allowed: false,
    status: input.status,
    code: input.code,
    reason: input.reason,
    message: input.message,
  };
}

function allowedDecision(input: {
  action: FeatureAccessAction;
  reason: Extract<FeatureAccessReason, "owner" | "staff-permitted">;
}): FeatureAccessDecision {
  return {
    action: input.action,
    allowed: true,
    status: 200,
    code: "OK",
    reason: input.reason,
    message: "Allowed.",
  };
}

export function resolveFeatureAccessDecision(input: {
  action: FeatureAccessAction;
  authContext?: MhAuthContext | null;
}): FeatureAccessDecision {
  const authContext = input.authContext ?? ANONYMOUS_AUTH_CONTEXT;
  const policy = FEATURE_ACCESS_POLICIES[input.action];

  if (!authContext.isAuthenticated) {
    return blockedDecision({
      action: input.action,
      status: 401,
      code: "UNAUTHORIZED",
      reason: "anonymous",
      message: `${policy.label} require sign-in.`,
    });
  }

  if (authContext.actorType === "staff") {
    return policy.allowStaffBookingPermission &&
      canStaffBookOnBehalf(authContext)
      ? allowedDecision({
          action: input.action,
          reason: "staff-permitted",
        })
      : blockedDecision({
          action: input.action,
          status: 403,
          code: "FORBIDDEN",
          reason: "staff-readonly",
          message: policy.allowStaffBookingPermission
            ? `${policy.label} require staff booking permission.`
            : `${policy.label} are read-only for staff users.`,
        });
  }

  if (authContext.actorType === "guest") {
    return blockedDecision({
      action: input.action,
      status: 403,
      code: "FORBIDDEN",
      reason: "guest",
      message: `${policy.label} are not available for guest users.`,
    });
  }

  if (
    policy.allowOwner &&
    authContext.actorType === "owner" &&
    authContext.isAuthenticated
  ) {
    return allowedDecision({
      action: input.action,
      reason: "owner",
    });
  }

  return blockedDecision({
    action: input.action,
    status: 403,
    code: "FORBIDDEN",
    reason: "blocked",
    message: `${policy.label} are not available for the current user role.`,
  });
}

export function isFeatureActionAllowed(input: {
  action: FeatureAccessAction;
  authContext?: MhAuthContext | null;
}): boolean {
  return resolveFeatureAccessDecision(input).allowed;
}

export function getFeatureAccessPolicy(
  action: FeatureAccessAction,
): FeatureAccessPolicy {
  return FEATURE_ACCESS_POLICIES[action];
}
