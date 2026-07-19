import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  isLoginPagePath,
  normalizeLoginCallbackUrl,
  resolveAuthenticatedLoginRedirect,
} from "./login-redirect-policy";

describe("login redirect policy", () => {
  it("detects only the Sitecore login page route", () => {
    assert.equal(isLoginPagePath(["login"]), true);
    assert.equal(isLoginPagePath(["login", "social-callback"]), false);
    assert.equal(isLoginPagePath(["forgot-password"]), false);
  });

  it("allows internal page callback URLs", () => {
    assert.equal(
      normalizeLoginCallbackUrl("/dashboard/points?tab=history#latest"),
      "/dashboard/points?tab=history#latest",
    );
  });

  it("rejects external and protocol-relative callback URLs", () => {
    assert.equal(normalizeLoginCallbackUrl("https://example.com/dashboard"), null);
    assert.equal(normalizeLoginCallbackUrl("//example.com/dashboard"), null);
  });

  it("rejects auth-entry callback URLs to avoid redirect loops", () => {
    assert.equal(normalizeLoginCallbackUrl("/login"), null);
    assert.equal(normalizeLoginCallbackUrl("/MH/en/login"), null);
    assert.equal(normalizeLoginCallbackUrl("/forgot-password"), null);
  });

  it("rejects internal non-page callback URLs", () => {
    assert.equal(normalizeLoginCallbackUrl("/api/auth/signout"), null);
    assert.equal(normalizeLoginCallbackUrl("/_next/static/app.js"), null);
  });

  it("falls back to the localized dashboard", () => {
    assert.equal(
      resolveAuthenticatedLoginRedirect({
        callbackUrl: "/login",
        site: "MH",
        locale: "en",
      }),
      "/MH/en/",
    );
  });
});
