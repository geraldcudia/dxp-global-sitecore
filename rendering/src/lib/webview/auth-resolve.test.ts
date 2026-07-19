import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { resolveWebviewAuthRequirement } from "./auth-resolve";

describe("webview auth resolve", () => {
  it("trusts the CN acceleration dev host for cross-host WCMP auth resolution", () => {
    const result = resolveWebviewAuthRequirement({
      requestUrl: new URL("https://mh-dev.nprd.anantaravacationclub.com/api/webview/auth-resolve"),
      targetUrl:
        "https://mh-processing-cn-dev.nprd.anantaravacationclub.com/bookings/BK-2025-12345",
    });

    assert.ok(result);
    assert.equal(result.pathname, "/bookings/BK-2025-12345");
    assert.equal(result.normalizedPathname, "/bookings/BK-2025-12345");
    assert.equal(result.requiresAuth, true);
  });

  it("trusts the CN .com.cn processing dev host for auth resolution", () => {
    const result = resolveWebviewAuthRequirement({
      requestUrl: new URL(
        "https://mh-api-dev-nprd.anantaravacationclub.com.cn/api/webview/auth-resolve",
      ),
      targetUrl:
        "https://mh-processing-cn-dev-nprd.anantaravacationclub.com.cn",
    });

    assert.ok(result);
    assert.equal(result.pathname, "/");
    assert.equal(result.normalizedPathname, "/");
    assert.equal(result.requiresAuth, false);
  });
});
