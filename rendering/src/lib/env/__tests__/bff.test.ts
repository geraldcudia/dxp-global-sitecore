import assert from "node:assert/strict";
import test from "node:test";

import { resolveBffBaseUrl, resolveDabApiPrefix } from "../bff";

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
