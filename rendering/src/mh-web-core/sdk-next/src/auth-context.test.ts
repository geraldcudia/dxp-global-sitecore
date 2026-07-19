import assert from "node:assert/strict";
import test from "node:test";

import {
  canStaffBookOnBehalf,
  canStaffViewOwnerData,
  resolveMhAuthContextFromJwtPayload,
  resolveMhAuthContextFromSession,
  resolveMhOwnerTierLabel,
} from "./auth-context";

test("maps agent viewer claims to readonly staff context", () => {
  const context = resolveMhAuthContextFromJwtPayload({
    sub: "owner-sub",
    email: "owner@example.com",
    user: {
      id: "agent-123",
      type: "agent",
      username: "Jane Agent",
      role: "WEBSITE_VIEWER",
      agent_token: "agent-token",
    },
    owner: {
      id: "owner-123",
      email: "owner@example.com",
      state: "ACTIVATED",
      client_id: "client-123",
      contract_id: "contract-123",
    },
  });

  assert.equal(context.actorType, "staff");
  assert.equal(context.isImpersonating, true);
  assert.equal(context.userId, "agent-123");
  assert.equal(context.ownerId, "owner-123");
  assert.equal(context.staff?.permission?.key, "BOOKINGS_READ");
  assert.equal(canStaffViewOwnerData(context), true);
  assert.equal(canStaffBookOnBehalf(context), false);
});

test("maps agent booking claims to booking-capable staff context", () => {
  const context = resolveMhAuthContextFromJwtPayload({
    sub: "owner-sub",
    email: "owner@example.com",
    user: {
      id: "agent-123",
      type: "agent",
      role: "WEBSITE_BOOKING",
      agent_token: "agent-token",
    },
    owner: {
      id: "owner-123",
      email: "owner@example.com",
      state: "ACTIVATED",
    },
  });

  assert.equal(context.actorType, "staff");
  assert.equal(context.staff?.permission?.key, "BOOKINGS_CREATE");
  assert.equal(canStaffViewOwnerData(context), true);
  assert.equal(canStaffBookOnBehalf(context), true);
});

test("maps agent skip-BTA waive role to waive-penalty booking capability", () => {
  const context = resolveMhAuthContextFromJwtPayload({
    sub: "owner-sub",
    user: {
      id: "agent-123",
      type: "agent",
      role: "WEBSITE_BOOKING_ALLOW_SKIP_BTA_WAIVE_PENALTY",
      agent_token: "agent-token",
    },
    owner: {
      id: "owner-123",
      state: "ACTIVATED",
    },
  });

  assert.equal(context.actorType, "staff");
  assert.equal(context.staff?.permission?.key, "WAIVE_PENALTIES");
  assert.equal(
    context.staff?.permission?.permissions?.bookingSkipBtaWaivePenaltyAllow,
    true,
  );
  assert.equal(canStaffBookOnBehalf(context), true);
});

test("maps owner tier claims into auth context", () => {
  const context = resolveMhAuthContextFromJwtPayload({
    sub: "owner-sub",
    user: {
      id: "owner-123",
      type: "owner",
    },
    owner: {
      id: "owner-123",
      state: "ACTIVATED",
      tier: {
        id: "tier-jade",
        code: "ELITE_JADE",
        name: "Elite Jade",
      },
    },
  });

  assert.equal(context.actorType, "owner");
  assert.equal(context.ownerTier?.id, "tier-jade");
  assert.equal(context.ownerTier?.code, "ELITE_JADE");
  assert.equal(context.ownerTier?.name, "Elite Jade");
});

test("normalizes existing session owner tier into auth context", () => {
  const context = resolveMhAuthContextFromSession({
    authContext: {
      actorType: "owner",
      isAuthenticated: true,
      ownerState: "ACTIVATED",
      ownerTier: "elite-ruby",
    },
  });

  assert.equal(context.actorType, "owner");
  assert.equal(context.ownerTier?.code, "elite-ruby");
});

test("resolves owner tier display label from normalized tier fields", () => {
  assert.equal(
    resolveMhOwnerTierLabel({
      id: "tier-jade",
      code: "ELITE_JADE",
      name: "Elite Jade",
    }),
    "Elite Jade",
  );
  assert.equal(resolveMhOwnerTierLabel({ code: "ELITE_RUBY" }), "ELITE_RUBY");
  assert.equal(
    resolveMhOwnerTierLabel({ id: "tier-diamond" }),
    "tier-diamond",
  );
});
