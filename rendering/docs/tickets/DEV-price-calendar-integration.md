# DEV-price-calendar-integration: Integrate DateStep & Calendar with /v1/price-calendar API

This ticket tracks the integration of the search-property date picker (`DateStep` and `Calendar` components) with the content-service `/v1/price-calendar` API to fetch and render actual price-per-night values dynamically in the calendar view.

## Implementation Details

1. **Orval Client Alignment (`orval.config.ts`):**
   - Added `"PriceCalendar"` to the `mhContent` tags filter array in the Orval configuration.
   - Run `npm run orval` to generate the matching fetch functions and TypeScript models.

2. **API Facade Expose (`src/mh-web-core/sdk-api`):**
   - Created a clean service wrapper `price-calendar-api.ts` to expose `getPriceCalendar` and related type definitions.
   - Registered `price-calendar-api` in `src/mh-web-core/sdk-api/src/index.ts`.

3. **Prop & Schema Expansion (`types.ts`, `DestinationStep.tsx`, `SearchModal.tsx`):**
   - Extended the `SearchData` interface to optionally store `destinationType?: string;`.
   - Updated the `DestinationStep` prop signature `onChange` to accept `destinationType` as its 5th parameter.
   - Configured `DestinationStep` and `SearchModal` to correctly capture and propagate `destinationType`, `cityCode`, and `countryCode` when a destination option or recent search is clicked.
   - Updated the `onChange` callback invocation in `DestinationStep.tsx` inside `handleDestinationSelect` to pass `dest.destinationType` as the 5th parameter.
   - Configured `SearchModal.tsx` to destructure and capture `destinationType` inside the `DestinationStep`'s `onChange` callback, and update the state `setSearchData` accordingly so the value is preserved on search submission.
   - Configured `DateStep` to pass `cityCode` and `countryCode` parameters down to the nested `Calendar` component.

4. **Dynamic API Fetching & Past Date Clamping (`Calendar.tsx`):**
   - Implemented a clean `useEffect` lifecycle that triggers whenever the user changes the `baseMonth` or if destination parameters (`cityCode`, `countryCode`) change.
   - Fetches prices specifically for the range of the displayed month using `getPriceCalendar`.
   - **Clamping logic:** To prevent querying rates for dates in the past, the start date (`from` query parameter) is clamped to today's date as a minimum (`const fromDate = startOfMonth.isBefore(today) ? today : startOfMonth`).
   - Formats numeric price amounts into a compact `"K"` string representation (e.g., `12500` THB becomes `12.5K`).
   - Identifies the lowest price among the fetched items to dynamically apply the secondary gold highlighting (`isLowest`).
   - **No mock fallback:** Completely removed fallback mock pricing. If a price is not returned by the API for a specific date, no rate is displayed below the day cell.

5. **Search Panel Query Parameter Alignment (`SearchPanel.tsx`):**
   - Modified `SearchPanelInner` initialization state of `searchData` to parse `cityCode`, `countryCode`, and `destinationType` from the current URL's `searchParams` on mounting.
   - Updated `constructQueryString` to conditionally push `cityCode` or `countryCode` to the URL query parameters based on the active `destinationType` (e.g., cityCode is pushed for `"city"`, and countryCode is pushed for `"country"`).

6. **Property Listing API Integration, Infant Removal & Custom Headers (`property-listing-state.ts`):**
   - Expanded `LoadPropertyListingInput` to support `cityCode`, `countryCode`, and `destinationType`.
   - Configured `loadPropertyListingAtom` to parse `destinationType`, `cityCode`, and `countryCode` from the URL parameters on first load.
   - Resolved the API request variables based on `destinationType`: passes `cityCode` if `destinationType === "city"`, and passes `countryCode` if `destinationType === "country"`.
   - Added `destinationType`, `cityCode`, and `countryCode` to the Jotai cache request key (`propertyListingRequestKeyAtom`) to ensure queries correctly invalidate and trigger updates when the destination changes.
   - Handled the actual parameter passing inside the `getPropertyListSearch` API invocation.
   - **Custom Headers:** Passed the `x-currency: 'USD'` header to the `getPropertyListSearch` API request headers in options parameter.
   - **Infant removal:** Completely removed unused and un-queried `infant`/`infants` state tracking, url parsing, and key concatenation from `property-listing-state.ts` to ensure cleanliness and strict compliance with the properties OpenAPI specification.

7. **Test Coverage (`Calendar.test.tsx`):**
   - Implemented comprehensive mock assertions for `getPriceCalendar`.
   - Added unit tests verifying successful dynamic pricing rendering and gold lowest-rate highlighting.
   - Added unit tests verifying that if the API fails or has no rate for a specific date, no pricing elements are rendered.

## Verification Results

- **TypeScript compilation (`npm run type-check`):** Passed with 0 errors.
- **Unit tests execution (`npm test`):** 3/3 tests passed successfully.
- **Architectural compliance check (`npm run agent:verify:ui`):** Passed with 0 errors.
