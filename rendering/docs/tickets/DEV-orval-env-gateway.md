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

## Verification & Build Compliance
- Added extensive coverage to `rendering/src/lib/env/__tests__/bff.test.ts` for all 5 new base URL resolution functions.
- Verified TypeScript compilation using `npm run type-check` (passed with 0 errors).
- Ran all ESLint check rules using `npm run lint` (passed with 0 errors).
- Verified core verification criteria using `npm run agent:verify:architecture` and `npm run agent:verify:component-behavior` (both passed successfully).
- Verified unit tests using `npx tsx --test src/lib/env/__tests__/bff.test.ts` (9/9 tests passed successfully).
