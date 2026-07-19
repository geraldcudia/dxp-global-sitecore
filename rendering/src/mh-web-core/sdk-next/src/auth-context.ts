export type MhActorType = "anonymous" | "owner" | "staff" | "guest";

export type MhOwnerState = "ACTIVATED" | "PREACTIVATED" | "UNKNOWN";

export type MhStaffPermissionKey =
  | "BOOKINGS_CREATE"
  | "BOOKINGS_READ"
  | "BOOKINGS_UPDATE"
  | "BOOKING_CANCEL"
  | "EXCHANGE_PERFORM"
  | "OWNERS_BOOKING_READ"
  | "PARTNERS_BOOKING_READ"
  | "SKIP_PAYMENT_CHECK"
  | "SKIP_CASH_PAYMENTS"
  | "WAIVE_PENALTIES";

type MhAgentRole =
  | "WEBSITE_VIEWER"
  | "WEBSITE_BOOKING"
  | "WEBSITE_BOOKING_ALLOW_SKIP_BTA"
  | "WEBSITE_BOOKING_ALLOW_SKIP_BTA_WAIVE_PENALTY";

export type MhStaffBookingPermissions = {
  viewer?: boolean;
  booking?: boolean;
  bookingSkipBtaAllow?: boolean;
  bookingSkipBtaWaivePenaltyAllow?: boolean;
};

export type MhStaffPermission = {
  key?: MhStaffPermissionKey;
  label?: string;
  permissions?: MhStaffBookingPermissions;
};

export type MhOwnerTier = {
  id?: string;
  code?: string;
  name?: string;
};

export type MhAuthContext = {
  actorType: MhActorType;
  isAuthenticated: boolean;
  isImpersonating: boolean;
  userId?: string;
  username?: string;
  ownerId?: string;
  ownerEmail?: string;
  ownerState: MhOwnerState;
  ownerStatus?: string;
  ownerTier?: MhOwnerTier;
  clientId?: string;
  contractId?: string;
  staff?: {
    id?: string;
    username?: string;
    permission?: MhStaffPermission;
  };
};

type JwtPayload = {
  sub?: unknown;
  email?: unknown;
  user?: {
    id?: unknown;
    type?: unknown;
    username?: unknown;
    role?: unknown;
    agent_token?: unknown;
    permission?: unknown;
  };
  owner?: {
    id?: unknown;
    email?: unknown;
    state?: unknown;
    status?: unknown;
    tier?: unknown;
    client_id?: unknown;
    contract_id?: unknown;
  };
  tier?: unknown;
};

export const ANONYMOUS_AUTH_CONTEXT: MhAuthContext = {
  actorType: "anonymous",
  isAuthenticated: false,
  isImpersonating: false,
  ownerState: "UNKNOWN",
};

const STAFF_PERMISSION_KEYS: ReadonlySet<string> = new Set([
  "BOOKINGS_CREATE",
  "BOOKINGS_READ",
  "BOOKINGS_UPDATE",
  "BOOKING_CANCEL",
  "EXCHANGE_PERFORM",
  "OWNERS_BOOKING_READ",
  "PARTNERS_BOOKING_READ",
  "SKIP_PAYMENT_CHECK",
  "SKIP_CASH_PAYMENTS",
  "WAIVE_PENALTIES",
]);

const STAFF_BOOKING_ACTION_PERMISSION_KEYS: ReadonlySet<MhStaffPermissionKey> =
  new Set([
    "BOOKINGS_CREATE",
    "BOOKINGS_UPDATE",
    "SKIP_PAYMENT_CHECK",
    "SKIP_CASH_PAYMENTS",
    "WAIVE_PENALTIES",
  ]);

const STAFF_VIEW_OWNER_DATA_PERMISSION_KEYS: ReadonlySet<MhStaffPermissionKey> =
  new Set([
    "BOOKINGS_CREATE",
    "BOOKINGS_READ",
    "BOOKINGS_UPDATE",
    "BOOKING_CANCEL",
    "EXCHANGE_PERFORM",
    "OWNERS_BOOKING_READ",
    "PARTNERS_BOOKING_READ",
    "SKIP_PAYMENT_CHECK",
    "SKIP_CASH_PAYMENTS",
    "WAIVE_PENALTIES",
  ]);

function asRecord(value: unknown): Record<string, unknown> | null {
  return value && typeof value === "object"
    ? (value as Record<string, unknown>)
    : null;
}

function asNonEmptyString(value: unknown): string | undefined {
  if (typeof value !== "string") {
    return undefined;
  }

  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

function normalizeOwnerState(value: unknown): MhOwnerState {
  const normalized = asNonEmptyString(value)?.toUpperCase();
  if (normalized === "ACTIVATED" || normalized === "PREACTIVATED") {
    return normalized;
  }

  return "UNKNOWN";
}

function normalizeOwnerTier(value: unknown): MhOwnerTier | undefined {
  const directCode = asNonEmptyString(value);
  if (directCode) {
    return { code: directCode };
  }

  const record = asRecord(value);
  if (!record) {
    return undefined;
  }

  const id = asNonEmptyString(record.id);
  const code = asNonEmptyString(record.code);
  const name = asNonEmptyString(record.name);

  if (!id && !code && !name) {
    return undefined;
  }

  return {
    ...(id ? { id } : {}),
    ...(code ? { code } : {}),
    ...(name ? { name } : {}),
  };
}

export function resolveMhOwnerTierLabel(
  ownerTier: MhOwnerTier | null | undefined,
): string | undefined {
  return ownerTier?.name ?? ownerTier?.code ?? ownerTier?.id;
}

function normalizeStaffPermissionKey(
  value: unknown,
): MhStaffPermissionKey | undefined {
  const normalized = asNonEmptyString(value)?.toUpperCase();
  return normalized && STAFF_PERMISSION_KEYS.has(normalized)
    ? (normalized as MhStaffPermissionKey)
    : undefined;
}

function normalizeAgentRole(value: unknown): MhAgentRole | undefined {
  const normalized = asNonEmptyString(value)?.toUpperCase();
  switch (normalized) {
    case "WEBSITE_VIEWER":
    case "WEBSITE_BOOKING":
    case "WEBSITE_BOOKING_ALLOW_SKIP_BTA":
    case "WEBSITE_BOOKING_ALLOW_SKIP_BTA_WAIVE_PENALTY":
      return normalized;
    default:
      return undefined;
  }
}

function mapAgentRoleToStaffPermissionKey(
  role: MhAgentRole | undefined,
): MhStaffPermissionKey | undefined {
  switch (role) {
    case "WEBSITE_VIEWER":
      return "BOOKINGS_READ";
    case "WEBSITE_BOOKING":
      return "BOOKINGS_CREATE";
    case "WEBSITE_BOOKING_ALLOW_SKIP_BTA":
      return "SKIP_PAYMENT_CHECK";
    case "WEBSITE_BOOKING_ALLOW_SKIP_BTA_WAIVE_PENALTY":
      return "WAIVE_PENALTIES";
    default:
      return undefined;
  }
}

function deriveStaffBookingPermissions(
  key: MhStaffPermissionKey | undefined,
): MhStaffBookingPermissions {
  if (!key) return {};

  return {
    ...(STAFF_VIEW_OWNER_DATA_PERMISSION_KEYS.has(key) ? { viewer: true } : {}),
    ...(STAFF_BOOKING_ACTION_PERMISSION_KEYS.has(key) ? { booking: true } : {}),
    ...(key === "SKIP_PAYMENT_CHECK" ? { bookingSkipBtaAllow: true } : {}),
    ...(key === "WAIVE_PENALTIES"
      ? { bookingSkipBtaWaivePenaltyAllow: true }
      : {}),
  };
}

function readExplicitStaffBookingPermissions(
  value: unknown,
): MhStaffBookingPermissions {
  const record = asRecord(value);
  if (!record) return {};

  return {
    ...(typeof record.viewer === "boolean" ? { viewer: record.viewer } : {}),
    ...(typeof record.booking === "boolean" ? { booking: record.booking } : {}),
    ...(typeof record.bookingSkipBtaAllow === "boolean"
      ? { bookingSkipBtaAllow: record.bookingSkipBtaAllow }
      : {}),
    ...(typeof record.bookingSkipBtaWaivePenaltyAllow === "boolean"
      ? {
          bookingSkipBtaWaivePenaltyAllow:
            record.bookingSkipBtaWaivePenaltyAllow,
        }
      : {}),
  };
}

function mergeStaffBookingPermissions(
  derived: MhStaffBookingPermissions,
  explicit: MhStaffBookingPermissions,
): MhStaffBookingPermissions | undefined {
  const merged: MhStaffBookingPermissions = {
    ...(derived.viewer || typeof explicit.viewer === "boolean"
      ? { viewer: Boolean(derived.viewer || explicit.viewer) }
      : {}),
    ...(derived.booking || typeof explicit.booking === "boolean"
      ? { booking: Boolean(derived.booking || explicit.booking) }
      : {}),
    ...(derived.bookingSkipBtaAllow ||
    typeof explicit.bookingSkipBtaAllow === "boolean"
      ? {
          bookingSkipBtaAllow: Boolean(
            derived.bookingSkipBtaAllow || explicit.bookingSkipBtaAllow,
          ),
        }
      : {}),
    ...(derived.bookingSkipBtaWaivePenaltyAllow ||
    typeof explicit.bookingSkipBtaWaivePenaltyAllow === "boolean"
      ? {
          bookingSkipBtaWaivePenaltyAllow: Boolean(
            derived.bookingSkipBtaWaivePenaltyAllow ||
            explicit.bookingSkipBtaWaivePenaltyAllow,
          ),
        }
      : {}),
  };

  return Object.keys(merged).length > 0 ? merged : undefined;
}

function decodeJwtPayload(token: string): JwtPayload | null {
  const payload = token.split(".")[1];
  if (!payload) {
    return null;
  }

  const normalized = payload.replace(/-/g, "+").replace(/_/g, "/");
  const padded = normalized.padEnd(
    normalized.length + ((4 - (normalized.length % 4)) % 4),
    "=",
  );

  try {
    const parsed = JSON.parse(atob(padded)) as unknown;
    return asRecord(parsed) ? (parsed as JwtPayload) : null;
  } catch {
    return null;
  }
}

function readSessionString(session: unknown, key: string): string | undefined {
  const sessionRecord = asRecord(session);
  return sessionRecord ? asNonEmptyString(sessionRecord[key]) : undefined;
}

function readTokenStringFromSession(session: unknown): string | undefined {
  const rootIdToken = readSessionString(session, "idToken");
  if (rootIdToken) return rootIdToken;

  const rootAccessToken = readSessionString(session, "accessToken");
  if (rootAccessToken) return rootAccessToken;

  const sessionRecord = asRecord(session);
  const user = asRecord(sessionRecord?.user);
  return asNonEmptyString(user?.idToken) ?? asNonEmptyString(user?.accessToken);
}

function normalizeStaffPermission(
  value: unknown,
  fallbackKey?: MhStaffPermissionKey,
  fallbackLabel?: string,
): MhStaffPermission | undefined {
  const directKey = normalizeStaffPermissionKey(value);
  const record = asRecord(value);
  if (!record && !directKey && !fallbackKey) return undefined;

  const key =
    directKey ?? normalizeStaffPermissionKey(record?.key) ?? fallbackKey;
  const label = asNonEmptyString(record?.label) ?? fallbackLabel;
  const permissions = mergeStaffBookingPermissions(
    deriveStaffBookingPermissions(key),
    readExplicitStaffBookingPermissions(record?.permissions),
  );

  return {
    ...(key ? { key } : {}),
    ...(label ? { label } : {}),
    ...(permissions ? { permissions } : {}),
  };
}

export function resolveMhAuthContextFromJwtPayload(
  payload: JwtPayload | null,
): MhAuthContext {
  if (!payload) return ANONYMOUS_AUTH_CONTEXT;

  const actorType =
    asNonEmptyString(payload.user?.type)?.toLowerCase() ?? "owner";
  const normalizedActorType: MhActorType =
    actorType === "agent"
      ? "staff"
      : actorType === "staff" || actorType === "guest" || actorType === "owner"
        ? actorType
        : "owner";
  const ownerId = asNonEmptyString(payload.owner?.id);
  const userId =
    asNonEmptyString(payload.user?.id) ??
    ownerId ??
    asNonEmptyString(payload.sub);
  const ownerEmail =
    asNonEmptyString(payload.owner?.email) ?? asNonEmptyString(payload.email);
  const ownerState = normalizeOwnerState(payload.owner?.state);
  const username = asNonEmptyString(payload.user?.username);
  const ownerStatus = asNonEmptyString(payload.owner?.status);
  const ownerTier = normalizeOwnerTier(payload.owner?.tier ?? payload.tier);
  const clientId = asNonEmptyString(payload.owner?.client_id);
  const contractId = asNonEmptyString(payload.owner?.contract_id);
  const agentRole = normalizeAgentRole(payload.user?.role);
  const staffPermission = normalizeStaffPermission(
    payload.user?.permission,
    mapAgentRoleToStaffPermissionKey(agentRole),
    agentRole,
  );

  return {
    actorType: normalizedActorType,
    isAuthenticated: Boolean(userId || ownerId || ownerEmail),
    isImpersonating: normalizedActorType === "staff",
    ...(userId ? { userId } : {}),
    ...(username ? { username } : {}),
    ...(ownerId ? { ownerId } : {}),
    ...(ownerEmail ? { ownerEmail } : {}),
    ownerState,
    ...(ownerStatus ? { ownerStatus } : {}),
    ...(ownerTier ? { ownerTier } : {}),
    ...(clientId ? { clientId } : {}),
    ...(contractId ? { contractId } : {}),
    ...(normalizedActorType === "staff"
      ? {
          staff: {
            ...(asNonEmptyString(payload.user?.id)
              ? { id: asNonEmptyString(payload.user?.id) }
              : {}),
            ...(username ? { username } : {}),
            ...(staffPermission ? { permission: staffPermission } : {}),
          },
        }
      : {}),
  };
}

export function resolveMhAuthContextFromToken(
  token: string | undefined | null,
): MhAuthContext {
  const trimmed = asNonEmptyString(token);
  return trimmed
    ? resolveMhAuthContextFromJwtPayload(decodeJwtPayload(trimmed))
    : ANONYMOUS_AUTH_CONTEXT;
}

export function resolveMhAuthContextFromSession(
  session: unknown,
): MhAuthContext {
  const sessionRecord = asRecord(session);
  const existing = asRecord(sessionRecord?.authContext);
  if (existing) {
    const ownerTier = normalizeOwnerTier(existing.ownerTier);
    const normalizedExisting = { ...existing };
    delete normalizedExisting.ownerTier;

    return {
      ...ANONYMOUS_AUTH_CONTEXT,
      ...(normalizedExisting as MhAuthContext),
      isAuthenticated: Boolean(existing.isAuthenticated),
      isImpersonating: Boolean(existing.isImpersonating),
      actorType:
        existing.actorType === "owner" ||
        existing.actorType === "staff" ||
        existing.actorType === "guest"
          ? existing.actorType
          : "anonymous",
      ownerState: normalizeOwnerState(existing.ownerState),
      ...(ownerTier ? { ownerTier } : {}),
    };
  }

  return resolveMhAuthContextFromToken(readTokenStringFromSession(session));
}

export function canStaffBookOnBehalf(
  authContext: MhAuthContext | null | undefined,
): boolean {
  if (!authContext || authContext.actorType !== "staff") return false;

  const permissions = authContext.staff?.permission?.permissions;
  return Boolean(
    permissions?.booking ||
    permissions?.bookingSkipBtaAllow ||
    permissions?.bookingSkipBtaWaivePenaltyAllow,
  );
}

export function canStaffViewOwnerData(
  authContext: MhAuthContext | null | undefined,
): boolean {
  if (!authContext || authContext.actorType !== "staff") return false;

  return Boolean(
    authContext.staff?.permission?.permissions?.viewer ||
    canStaffBookOnBehalf(authContext),
  );
}

export function isActivatedOwnerContext(
  authContext: MhAuthContext | null | undefined,
): boolean {
  return Boolean(
    authContext?.isAuthenticated && authContext.ownerState === "ACTIVATED",
  );
}
