# DEV-BFF-fallback-url-update: Update BFF Default Fallback URL

This ticket tracks the update of the default fallback URL for the Backend For Frontend (BFF) service to use `https://mh-service.vercel.app`.

## Implementation Details
1. **Fallback Update:**
   - Modified `DEFAULT_BFF_BASE_URL` in `rendering/src/lib/env/bff.ts` to point to `https://mh-service.vercel.app`.
2. **Unit Test Updates:**
   - Updated the unit tests in `rendering/src/lib/env/__tests__/bff.test.ts` to expect the updated fallback URL `https://mh-service.vercel.app` when no environment overrides are defined.
3. **Option A: Secure Next.js Content Proxy:**
   - Created a catch-all API proxy route handler at `rendering/src/app/api/content/[...path]/route.ts`. This secure proxy forwards incoming requests to the configured BFF base URL (`MH_BFF_BASE_URL` or fallback) with appropriate headers (e.g., authorization, accept-language, x-channel).
   - Updated the Orval request client's fetch mutator in `rendering/src/mh-web-core/sdk-api/src/fetch-mutator.ts` to automatically rewrite paths starting with `/content/` to `/api/content/`, routing them through Next.js secure API gateway seamlessly for both client-side and server-side SSR fetches.

## Verification & Build Compliance
- Verified TypeScript compilation using `npm run type-check`.
- Ran unit tests successfully to ensure fallback URL logic functions as expected.
