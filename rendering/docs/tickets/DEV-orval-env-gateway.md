# DEV-orval-env-gateway: Configure Orval & Environment Variables for API Gateway Services

This ticket tracks the configuration of 5 service-specific API base URLs in the environment files and the integration/generation of TypeScript fetch clients using Orval for content, member, reservation, and payment services.

## Implementation Details

1. **Environment Variables Configuration:**
   - Added specific environmental variables for the 5 CCH services to `rendering/.env.local`, `rendering/.env.remote.example`, and `rendering/.env.container.example`:
     - `MH_AVAILABILITY_API_URL` -> `https://cdm-dev.minorhotelgroup.com/cch/availability/`
     - `MH_CONTENT_API_URL` -> `https://cdm-dev.minorhotelgroup.com/cch/content/`
     - `MH_MEMBER_API_URL` -> `https://cdm-dev.minorhotelgroup.com/cch/member/`
     - `MH_PAYMENT_API_URL` -> `https://cdm-dev.minorhotelgroup.com/cch/payment/`
     - `MH_RESERVATION_API_URL` -> `https://cdm-dev.minorhotelgroup.com/cch/reservation/`

2. **Base URL Resolution (BFF):**
   - Implemented service-specific resolution functions in `rendering/src/lib/env/bff.ts`:
     - `resolveAvailabilityBaseUrl()`
     - `resolveContentBaseUrl()`
     - `resolveMemberBaseUrl()`
     - `resolvePaymentBaseUrl()`
     - `resolveReservationBaseUrl()`
   - Added default fallbacks matching the CCH development servers for each of the services.

3. **Orval Client Generation Configuration:**
   - Configured `mhPayment` service in `rendering/orval.config.ts` targeting `payment-service-openapi.yaml`.
   - Fixed OpenAPI validation errors inside `content-service-openapi.yaml` where standard schema properties were using invalid `examples` fields instead of compliant `example` values.
   - Successfully generated TypeScript fetch clients and models for all 4 configured services (`mhContent`, `mhMember`, `mhReservation`, `mhPayment`) via Orval.

4. **Next.js Secure API Gateway Proxy Routes:**
   - Updated Next.js content proxy `/api/content/[...path]/route.ts` to forward calls using `resolveContentBaseUrl()`.
   - Updated Next.js reservations proxy `/api/reservations/[...path]/route.ts` to forward calls using `resolveReservationBaseUrl()`.
   - Created a new catch-all proxy route `/api/member/[...path]/route.ts` to forward member calls using `resolveMemberBaseUrl()`.
   - Created a new catch-all proxy route `/api/payment/[...path]/route.ts` to forward payment calls using `resolvePaymentBaseUrl()`.

5. **Client-Side Request Mutator:**
   - Updated the Orval custom fetch mutator `customInstance` in `rendering/src/mh-web-core/sdk-api/src/fetch-mutator.ts` to automatically map outbound URLs to their correct local API route path on the Next.js server (`/api/content/...`, `/api/reservations/...`, `/api/member/...`, or `/api/payment/...`), keeping external URLs secure and avoiding browser CORS limitations.
   - Calibrated the request mutator to recognize and rewrite all content-service `/v1/...` endpoints (e.g., `/v1/properties`, `/v1/destination-search`, `/v1/search/`, `/v1/home/`, `/v1/layout/`, `/v1/price-calendar`, `/v1/static-resources`) to `/api/content/...`. This ensures they bypass the legacy catch-all `/v1/[...path]` User API proxy (which expects `MH_USER_API_BASE_URL`), preventing any `Missing MH_USER_API_BASE_URL` errors.

6. **Fixes & Calibrations:**
   - Corrected a TypeScript compilation issue in `property-listing-state.ts` by removing the unsupported `infants` parameter from the `getPropertyListSearch` API payload, which is not defined in `GetPropertyListSearchParams` of the OpenAPI spec.

## Legacy JSON API Cleanup & Refactoring
To completely and cleanly remove all traces of the old JSON-based APIs (`openapi.json` and `dab.openapi.json`), the following refactoring steps were performed:
1. **Orval Configuration Alignment:** Cleaned up the configurations in `orval.config.ts`. The config is perfectly streamlined to target only the new 4 service YAML-based API specifications.
2. **Old Generated Client Deletion:** Completely deleted all outdated generated directories and files that previously supported the old JSON specs:
   - `src/mh-web-core/sdk-api/src/generated/dab`
   - `src/mh-web-core/sdk-api/src/generated/default`
   - `src/mh-web-core/sdk-api/src/generated/models`
   - `src/mh-web-core/ui-kit/src/api/generated`
3. **Usage Scan & Purge:** Scanned the codebase for any direct imports or usages of the old generated clients and confirmed that all active components correctly use our clean abstraction wrappers (`reservation-api.ts`, `booking-reservation-api.ts`, and `property-details-content-api.ts`), resulting in a clean compilation with zero code-breaking usages.
4. **Build Scripts Clean-up:** Removed outdated synchronization and generation scripts targeting the old JSON specs from `package.json` (specifically `openapi:sync:user`, `openapi:sync:dab`, `sync-api:user`, and `sync-api:dab`).
5. **Full BFF and DAB Legacy Middleware Purge:** Removed all remnants of the older BFF and DAB routing logic, including:
   - Deleted secure local API route proxies `src/app/api/bff-media/` and `src/app/api/dab/`.
   - Purged old environment variable resolution helpers `resolveBffBaseUrl`, `resolveDabApiPrefix`, and default fallback `DEFAULT_BFF_BASE_URL` from `bff.ts`.
   - Removed corresponding test cases from `bff.test.ts`.
   - Cleared all associated variables (`MH_BFF_BASE_URL_RUNTIME`, `MH_BFF_BASE_URL_BUILD`, `BFF_API_PROXY_TARGET`, `MH_BFF_BASE_URL`, and `NEXT_PUBLIC_DAB_API_PREFIX`) from `.env.local`, `.env.remote.example`, and `.env.container.example`.
6. **Verification Script Calibration:**
   - Calibrated `rendering/scripts/verify-generated-api.mjs` to target the 4 new YAML specifications.
   - Calibrated `rendering/scripts/verify-cutover-policy.mjs` to target the 4 new YAML specs and actual compat files.
   - Calibrated `rendering/scripts/verify-core-facade.mjs` to handle both single and double-quoted webpack aliases.

## Verification & Build Compliance
- Added extensive coverage to `rendering/src/lib/env/__tests__/bff.test.ts` for all 5 new base URL resolution functions.
- Verified TypeScript compilation using `npm run type-check` (passed with 0 errors).
- Ran all ESLint check rules using `npm run lint` (passed with 0 errors).
- Verified cutover policies and core facade aliases using `npm run cutover:verify` (passed with 0 errors).
- Verified core verification criteria using `npm run agent:verify:architecture` and `npm run agent:verify:component-behavior` (both passed successfully).
- Verified unit tests using `npx tsx --test src/lib/env/__tests__/bff.test.ts` (9/9 tests passed successfully).
