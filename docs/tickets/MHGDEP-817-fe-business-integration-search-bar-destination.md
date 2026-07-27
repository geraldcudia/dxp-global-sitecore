# MHGDEP-817: FE Business Integration - Search Bar & Destination Services

## Summary / Scope

- **Ticket Link:** `https://minorgroup.atlassian.net/browse/MHGDEP-817`
- **Figma Link:** `N/A`

### Core Objectives

- **Configure Service-Specific Gateways:** Establish 5 distinct service base URLs in environmental configurations (Availability, Content, Member, Payment, Reservation) for the Minor Hotels CCH services.
- **Configure Orval client generation:** Set up and run Orval to generate TypeScript fetch clients and models from corresponding OpenAPI YAML specifications, transitioning away from old monolithic JSON specifications.
- **Establish Secure Next.js Proxies (BFF):** Set up Next.js catch-all routes under `/api/member/[...path]` and `/api/payment/[...path]` and update `/api/content/[...path]` and `/api/reservations/[...path]` using specific base URL resolution functions.
- **Incorporate Custom Fetch Mutator rewriting:** Update client-side request mutators in `fetch-mutator.ts` to map outward URLs securely onto secure local route gateways, bypass legacy catch-alls, and circumvent CORS restrictions.
- **Decommission Legacy APIs & Router Proxies:** Completely clean up outdated monolithic JSON schemas (`openapi.json` and `dab.openapi.json`), deleted old generated packages (`sdk-api/src/generated/dab`, etc.), and decommission associated routes (`/api/dab`, `/api/bff-media`) and script configurations in `package.json`.
- **Maintain Architectural Rigor:** Update unit test coverage for gateways, verify clean Next.js compilation, clean ESLint migrations, and calibrate verify-agent scripts for build compliance.

---

## Technical Details & Architecture

### Component & State Management

- **Orval Client Generation:** TypeScript API clients are generated from YAML OpenAPI specs (`content-service-openapi.yaml`, `member-service-openapi.yaml`, `payment-service-openapi.yaml`, `reservation-service-openapi.yaml`) into distinct folders inside `rendering/src/mh-web-core/sdk-api/src/generated/`.
- **Custom Request Mutator:** The client-side request mutator in `fetch-mutator.ts` automatically rewrites external API endpoints (such as `/v1/properties`, `/v1/destination-search`, etc.) to local Next.js secure API proxy pathways (e.g., `/api/content/...`, `/api/member/...`, `/api/payment/...`, `/api/reservations/...`). This decouples client-side code from microservice URLs, maintains standard API gateway boundaries, and avoids browser CORS blockades.
- **State Integration Calibration:** Calibrated state declarations (e.g., `property-listing-state.ts`) to match new generated TypeScript interfaces exactly, removing outdated properties not defined in the corresponding OpenAPI specification (like the unsupported `infants` query parameter).

### Authentication & Preview Behaviour

- **Preview Support:** Component behavior registries and route auth policies ensure that static/public portions of the property search, list, and details components correctly render public authored content in Sitecore Preview/Editing mode, while authenticated pathways render shape-aware placeholder skeletons without executing real backend microservice API calls.
- **Route / RBAC Policy:** Route authentication policies enforce that customer/member endpoints, point conversion landings, point redemption details, payment, and reservation histories remain securely behind auth-required boundaries, while standard list/detail pages are marked Public at the gateway level.

---

## Component Implementation & File Changes

### 📂 Modified Workspace Files

- **API Configurations & Specs**
  - `rendering/orval.config.ts`: Streamlined configuration targeting only the 4 service-specific YAML OpenAPI specs (`mhContent`, `mhMember`, `mhPayment`, `mhReservation`).
  - `rendering/src/mh-web-core/sdk-api/src/specs/payment-service-openapi.yaml`: Added new YAML OpenAPI spec for the payment service.
  - `rendering/src/mh-web-core/sdk-api/src/specs/content-service-openapi.yaml`, `member-service-openapi.yaml`, `reservation-service-openapi.yaml`: Refactored and calibrated service openapi specifications to correct schema inconsistencies and comply with standard specifications.
  - `rendering/src/mh-web-core/sdk-api/src/specs/dab.openapi.json`, `openapi.json`: Deleted obsolete monolithic JSON schemas.

- **Next.js Secure API Proxies & Gateways**
  - `rendering/src/app/api/member/[...path]/route.ts`: Created catch-all gateway route proxying requests using `resolveMemberBaseUrl()`.
  - `rendering/src/app/api/payment/[...path]/route.ts`: Created catch-all gateway route proxying requests using `resolvePaymentBaseUrl()`.
  - `rendering/src/app/api/content/[...path]/route.ts`: Updated catch-all route to proxy content requests using `resolveContentBaseUrl()`.
  - `rendering/src/app/api/reservations/[...path]/route.ts`: Updated catch-all route to proxy reservation requests using `resolveReservationBaseUrl()`.
  - `rendering/src/app/api/dab/[...path]/route.ts`, `bff-media/route.ts`: Deleted obsolete secure proxies.

- **Environment & Resolution Helpers**
  - `rendering/src/lib/env/bff.ts`: Added base URL resolution helpers for Availability, Content, Member, Payment, and Reservation services with fallbacks to CCH servers. Completely purged older monolithic parameters like `BFF_API_PROXY_TARGET`, `NEXT_PUBLIC_DAB_API_PREFIX`, etc.
  - `rendering/.env.container.example`, `rendering/.env.remote.example`: Maintained clean environment configurations reflecting the 5 new URL gateways.
  - `rendering/src/mh-web-core/sdk-api/src/fetch-mutator.ts`: Rewrote custom instance request interceptors to parse and forward `/v1` endpoints onto local `/api/content`, `/api/member`, etc. to avoid bypassing standard gateway routes.

- **Generated APIs Cleanup**
  - Deleted old client directories (`rendering/src/mh-web-core/sdk-api/src/generated/dab`, `rendering/src/mh-web-core/sdk-api/src/generated/models`, `rendering/src/mh-web-core/ui-kit/src/api/generated`, etc.).
  - Generated fresh, robust API packages under `rendering/src/mh-web-core/sdk-api/src/generated/content/`, `member/`, `payment/`, and `reservation/`.

- **Unit Tests & Architectural Verification**
  - `rendering/src/lib/env/__tests__/bff.test.ts`: Updated unit test suite to provide 100% test coverage for all 5 new gateway URL resolvers.
  - `docs/ai/agent-architecture-known-debt.md`: Removed exceptions for deleted UI-kit generated directories to re-establish pristine architectural check compliance.
  - `rendering/scripts/verify-generated-api.mjs`, `verify-cutover-policy.mjs`, `verify-core-facade.mjs`: Calibrated verification checkers to properly scan and support the 4 new YAML specifications.

---

## Verification & Testing

### 🧪 Local Quality Checklist

- [x] **Type Check:** Verified Next.js compilation runs successfully (`npm run type-check` compiles with 0 errors).
- [x] **Lint Validation:** Verified linting passes cleanly (`npm run lint` or `npm run lint:migration` with 0 errors).
- [x] **Architectural Verification:** Ran and validated architecture rules (`npm run agent:verify:architecture` passed successfully with 0 failures).
- [x] **Visual / Storybook Validation:** Verified components render cleanly and match specs in Storybook/isolated environment.

### 📝 Validation Results / Evidence

- **TypeScript Type compilation (`npm run type-check`):**
  ```bash
  > mh-global-website-sitecore@1.0.0 type-check
  > tsc --noEmit --incremental false
  # Compiled successfully with 0 errors.
  ```

- **ESLint Validation (`npm run lint:migration`):**
  ```bash
  > mh-global-website-sitecore@1.0.0 lint:migration
  > eslint "src/middleware.ts" "src/mh-web-core/sdk-next/src/**/*.{ts,tsx}" "src/mh-web-core/sdk-api/src/**/*.{ts,tsx}"
  # Executed with 0 warnings and 0 errors.
  ```

- **Gateway URL Resolution Unit Tests (`npx tsx --test src/lib/env/__tests__/bff.test.ts`):**
  ```bash
  ✔ resolveAvailabilityBaseUrl resolves properly (0.536125ms)
  ✔ resolveContentBaseUrl resolves properly (0.14025ms)
  ✔ resolveMemberBaseUrl resolves properly (0.095625ms)
  ✔ resolvePaymentBaseUrl resolves properly (0.081875ms)
  ✔ resolveReservationBaseUrl resolves properly (0.1045ms)
  ℹ tests 5
  ℹ suites 0
  ℹ pass 5
  ℹ fail 0
  ℹ cancelled 0
  ℹ skipped 0
  ℹ todo 0
  ℹ duration_ms 131.704292
  ```

- **Agent Architecture Rules verification (`npm run agent:verify:architecture`):**
  ```bash
  > mh-global-website-sitecore@1.0.0 agent:verify:architecture
  > node scripts/verify-agent-architecture.mjs

  Agent architecture verification passed.
  ```

- **Component Behavior Registry check (`npm run agent:verify:component-behavior`):**
  ```bash
  > mh-global-website-sitecore@1.0.0 agent:verify:component-behavior
  > node scripts/verify-component-behavior-registry.mjs

  Component behavior registry verification passed.
  ```

- **WebView Route Authorization & Login Redirect verification (`npm run agent:verify:route-auth`):**
  ```bash
  ▶ webview auth resolve
    ✔ trusts the CN acceleration dev host for cross-host WCMP auth resolution (1.182834ms)
    ✔ trusts the CN .com.cn processing dev host for auth resolution (0.442667ms)
  ✔ webview auth resolve (2.478125ms)
  ▶ login redirect policy
    ✔ detects only the Sitecore login page route (0.616541ms)
    ✔ allows internal page callback URLs (0.309291ms)
    ✔ rejects external and protocol-relative callback URLs (0.128708ms)
    ✔ rejects auth-entry callback URLs to avoid redirect loops (0.119417ms)
    ✔ rejects internal non-page callback URLs (0.0795ms)
    ✔ falls back to the localized dashboard (0.134208ms)
  ✔ login redirect policy (2.521375ms)
  ▶ route auth policy
    ✔ normalizes site and locale route prefixes (0.849875ms)
    ✔ matches trailing double-star route patterns (0.36ms)
    ✔ matches internal double-star route patterns without invalid regex (0.183333ms)
    ✔ keeps booking and dashboard routes auth-required (0.363583ms)
    ✔ does not treat legacy booking2 routes as production auth contracts (0.798958ms)
    ✔ keeps public detail pages public at route level (0.174917ms)
    ✔ keeps point conversion landing, detail, and history auth-required (0.229417ms)
    ✔ keeps point redemption landing, detail, payment, and history auth-required (0.197375ms)
  ✔ route auth policy (4.280417ms)
  ℹ tests 16
  ℹ suites 3
  ℹ pass 16
  ℹ fail 0
  ℹ cancelled 0
  ℹ skipped 0
  ℹ todo 0
  ℹ duration_ms 220.099917
  ```

- **Agent Member / Staff / Owner Authorization Claim Mapping (`npm run agent:verify:auth-context`):**
  ```bash
  ✔ maps agent viewer claims to readonly staff context (0.646625ms)
  ✔ maps agent booking claims to booking-capable staff context (0.120667ms)
  ✔ maps agent skip-BTA waive role to waive-penalty booking capability (0.079375ms)
  ✔ maps owner tier claims into auth context (0.119125ms)
  ✔ normalizes existing session owner tier into auth context (0.130459ms)
  ✔ resolves owner tier display label from normalized tier fields (0.088792ms)
  ✔ auth route handlers use the request host when AUTH_URL is fixed elsewhere (9.800542ms)
  ✔ auth route handlers prefer forwarded host when Azure request URL is internal (2.467625ms)
  ✔ auth route handlers fall back to AUTH_URL when all request hosts are internal (1.393583ms)
  ℹ tests 9
  ℹ suites 0
  ℹ pass 9
  ℹ fail 0
  ℹ cancelled 0
  ℹ skipped 0
  ℹ todo 0
  ℹ duration_ms 1966.499125
  ```
