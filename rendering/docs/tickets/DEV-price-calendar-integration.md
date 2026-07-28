# DEV-price-calendar-integration: Integrate DateStep & Calendar with /v1/price-calendar API

This ticket tracks the integration of the search-property date picker (`DateStep` and `Calendar` components) with the content-service `/v1/price-calendar` API to fetch and render actual price-per-night values dynamically in the calendar view.

## Implementation Details

1. **Orval Client Alignment (`orval.config.ts`):**
   - Added `"PriceCalendar"` to the `mhContent` tags filter array in the Orval configuration.
   - Run `npm run orval` to generate the matching fetch functions and TypeScript models.

2. **API Facade Expose (`src/mh-web-core/sdk-api`):**
   - Created a clean service wrapper `price-calendar-api.ts` to expose `getPriceCalendar` and related type definitions.
   - Registered `price-calendar-api` in `src/mh-web-core/sdk-api/src/index.ts`.

3. **Prop Expansion (`DateStep.tsx`):**
   - Configured `DateStep` to pass `cityCode` and `countryCode` parameters down to the nested `Calendar` component.

4. **Dynamic API Fetching & Past Date Clamping (`Calendar.tsx`):**
   - Implemented a clean `useEffect` lifecycle that triggers whenever the user changes the `baseMonth` or if destination parameters (`cityCode`, `countryCode`) change.
   - Fetches prices specifically for the range of the displayed month using `getPriceCalendar`.
   - **Clamping logic:** To prevent querying rates for dates in the past, the start date (`from` query parameter) is clamped to today's date as a minimum (`const fromDate = startOfMonth.isBefore(today) ? today : startOfMonth`).
   - Formats numeric price amounts into a compact `"K"` string representation (e.g., `12500` THB becomes `12.5K`).
   - Identifies the lowest price among the fetched items to dynamically apply the secondary gold highlighting (`isLowest`).
   - **No mock fallback:** Completely removed fallback mock pricing. If a price is not returned by the API for a specific date, no rate is displayed below the day cell.

5. **Test Coverage (`Calendar.test.tsx`):**
   - Implemented comprehensive mock assertions for `getPriceCalendar`.
   - Added unit tests verifying successful dynamic pricing rendering and gold lowest-rate highlighting.
   - Added unit tests verifying that if the API fails or has no rate for a specific date, no pricing elements are rendered.

## Verification Results

- **TypeScript compilation (`npm run type-check`):** Passed with 0 errors.
- **Unit tests execution (`npm test`):** 3/3 tests passed successfully.
- **Architectural compliance check (`npm run agent:verify:ui`):** Passed with 0 errors.
