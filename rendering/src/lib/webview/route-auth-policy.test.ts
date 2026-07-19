import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  isWebRouteAuthRequired,
  matchesWebRoutePattern,
  normalizeWebRoutePathname,
} from "./route-auth-policy";

describe("route auth policy", () => {
  it("normalizes site and locale route prefixes", () => {
    assert.equal(
      normalizeWebRoutePathname("/MH/en/dashboard/points"),
      "/dashboard/points",
    );
    assert.equal(
      normalizeWebRoutePathname("/en/dashboard/points"),
      "/dashboard/points",
    );
  });

  it("matches trailing double-star route patterns", () => {
    assert.equal(matchesWebRoutePattern("/dashboard/**", "/dashboard"), true);
    assert.equal(
      matchesWebRoutePattern("/dashboard/**", "/dashboard/points"),
      true,
    );
  });

  it("matches internal double-star route patterns without invalid regex", () => {
    assert.equal(
      matchesWebRoutePattern("/booking/**/guest", "/booking/abc/guest"),
      true,
    );
    assert.equal(
      matchesWebRoutePattern(
        "/booking/**/guest/**",
        "/booking/abc/def/guest/summary",
      ),
      true,
    );
  });

  it("keeps booking and dashboard routes auth-required", () => {
    assert.equal(isWebRouteAuthRequired("/booking/abc/guest/summary"), true);
    assert.equal(isWebRouteAuthRequired("/dashboard/points"), true);
  });

  it("does not treat legacy booking2 routes as production auth contracts", () => {
    assert.equal(isWebRouteAuthRequired("/booking2"), false);
    assert.equal(isWebRouteAuthRequired("/booking2/Collaborative"), false);
  });

  it("keeps public detail pages public at route level", () => {
    assert.equal(isWebRouteAuthRequired("/experience-detail-page"), false);
    assert.equal(isWebRouteAuthRequired("/property-details-page"), false);
  });

  it("keeps point conversion landing, detail, and history auth-required", () => {
    assert.equal(isWebRouteAuthRequired("/points-conversion"), true);
    assert.equal(isWebRouteAuthRequired("/points-conversion/detail"), true);
    assert.equal(isWebRouteAuthRequired("/points-conversion/history"), true);
    assert.equal(isWebRouteAuthRequired("/point-conversion/detail"), true);
  });

  it("keeps point redemption landing, detail, payment, and history auth-required", () => {
    assert.equal(isWebRouteAuthRequired("/pointredemptionlandingpage"), true);
    assert.equal(isWebRouteAuthRequired("/pointredemptionofferdetail"), true);
    assert.equal(isWebRouteAuthRequired("/pointredemptionpaymentstep1"), true);
    assert.equal(isWebRouteAuthRequired("/points-redemption/history"), true);
  });
});
