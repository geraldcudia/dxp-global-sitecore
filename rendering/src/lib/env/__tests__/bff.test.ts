import assert from "node:assert/strict";
import test from "node:test";

import {
  resolveBffBaseUrl,
  resolveDabApiPrefix,
  resolveAvailabilityBaseUrl,
  resolveContentBaseUrl,
  resolveMemberBaseUrl,
  resolvePaymentBaseUrl,
  resolveReservationBaseUrl,
  DEFAULT_AVAILABILITY_BASE_URL,
  DEFAULT_CONTENT_BASE_URL,
  DEFAULT_MEMBER_BASE_URL,
  DEFAULT_PAYMENT_BASE_URL,
  DEFAULT_RESERVATION_BASE_URL,
} from "../bff";

function env(values: Record<string, string | undefined>): NodeJS.ProcessEnv {
  return {
    NODE_ENV: "test",
    ...values,
  };
}

test("resolveBffBaseUrl uses the highest-priority valid URL", () => {
  assert.equal(
    resolveBffBaseUrl(
      env({
        MH_BFF_BASE_URL_RUNTIME: "https://runtime.example.com/",
        MH_BFF_BASE_URL_BUILD: "https://build.example.com",
      }),
    ),
    "https://runtime.example.com",
  );
});

test("resolveBffBaseUrl skips invalid placeholders and falls back", () => {
  assert.equal(
    resolveBffBaseUrl(
      env({
        MH_BFF_BASE_URL_RUNTIME: "mh-bff-base-url-runtime",
        BFF_API_PROXY_TARGET: "https://proxy.example.com",
      }),
    ),
    "https://proxy.example.com",
  );
});

test("resolveBffBaseUrl falls back to the default when no valid URL is configured", () => {
  assert.equal(
    resolveBffBaseUrl(
      env({
        MH_BFF_BASE_URL_RUNTIME: "mh-bff-base-url-runtime",
        MH_BFF_BASE_URL_BUILD: "",
        BFF_API_PROXY_TARGET: "not a url",
        MH_BFF_BASE_URL: "ftp://example.com",
      }),
    ),
    "https://mh-service.vercel.app",
  );
});

test("resolveDabApiPrefix normalizes prefixes", () => {
  assert.equal(
    resolveDabApiPrefix(
      env({
        NEXT_PUBLIC_DAB_API_PREFIX: "dab/",
      }),
    ),
    "/dab",
  );
});

test("resolveAvailabilityBaseUrl resolves properly", () => {
  assert.equal(
    resolveAvailabilityBaseUrl(
      env({ MH_AVAILABILITY_API_URL: "https://avail.custom.com/" }),
    ),
    "https://avail.custom.com",
  );
  assert.equal(resolveAvailabilityBaseUrl(env({})), DEFAULT_AVAILABILITY_BASE_URL);
});

test("resolveContentBaseUrl resolves properly", () => {
  assert.equal(
    resolveContentBaseUrl(
      env({ MH_CONTENT_API_URL: "https://content.custom.com/" }),
    ),
    "https://content.custom.com",
  );
  assert.equal(resolveContentBaseUrl(env({})), DEFAULT_CONTENT_BASE_URL);
});

test("resolveMemberBaseUrl resolves properly", () => {
  assert.equal(
    resolveMemberBaseUrl(
      env({ MH_MEMBER_API_URL: "https://member.custom.com/" }),
    ),
    "https://member.custom.com",
  );
  assert.equal(resolveMemberBaseUrl(env({})), DEFAULT_MEMBER_BASE_URL);
});

test("resolvePaymentBaseUrl resolves properly", () => {
  assert.equal(
    resolvePaymentBaseUrl(
      env({ MH_PAYMENT_API_URL: "https://payment.custom.com/" }),
    ),
    "https://payment.custom.com",
  );
  assert.equal(resolvePaymentBaseUrl(env({})), DEFAULT_PAYMENT_BASE_URL);
});

test("resolveReservationBaseUrl resolves properly", () => {
  assert.equal(
    resolveReservationBaseUrl(
      env({ MH_RESERVATION_API_URL: "https://res.custom.com/" }),
    ),
    "https://res.custom.com",
  );
  assert.equal(resolveReservationBaseUrl(env({})), DEFAULT_RESERVATION_BASE_URL);
});
