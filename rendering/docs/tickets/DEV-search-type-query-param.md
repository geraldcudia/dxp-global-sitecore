# DEV-search-type-query-param: Add searchType to Search Query Parameters, Map Remote Icons and Remove Phuket/Bangkok Fallback Labels

## Overview
This task implements tracking for the search interaction origin within the `<SearchProperty>` component. Specifically, when a user clicks a suggestion under either the **DESTINATIONS** section or the **PROPERTIES** section, we capture this information as `searchType` ("destinations" or "properties") and propagate it down to the Search Panel and URL query parameters.

Additionally, this task:
1. Maps remote icon domains and paths (`iconDomain` and `iconPath`) for properties suggestions from the autocomplete search results API. If they exist, they are rendered as inline icon images; if not, we fallback to rendering the local `<DynamicIcon name="apartment" />`.
2. When the `isEdit` case is `true` (indicating pre-populated query parameters), the component automatically performs an active lookup query against the `/destination-search` API using the preloaded `destination`. It finds the matching item in the corresponding section (`destinations` or `properties`), and dynamically populates the rest of the search metadata (such as `cityName`, `countryName`, `cityCode`, `countryCode`, and `destinationType`) into the state.
3. Cleaned up outdated static fallback labels `phuketFallbackLabel` and `bangkokFallbackLabel` from the UI component labels dictionary to avoid unused configuration references.

## Proposed Changes

### 1. Types Configuration (`types.ts`)
- Added optional `searchType?: string` to the `SearchData` interface to cleanly hold the section click context alongside existing params like `cityName`, `countryName`, etc.
- Removed optional `phuketFallbackLabel` and `bangkokFallbackLabel` fields from the `SearchPropertyLabels` interface and their defaults inside `DEFAULT_LABELS`.

### 2. Destination Step (`DestinationStep.tsx`)
- Updated `DestinationStepProps` so that `onChange` accepts an 8th argument `searchType?: string`.
- Modified `handleDestinationSelect` to invoke `onChange` with `"destinations"` when a destination is selected from search results or recent searches.
- Updated `handlePropertySelect` to accept `iconDomain?: string` and `iconPath?: string` inside its parameter type declaration for absolute type-safety.
- Modified `handlePropertySelect` to invoke `onChange` with `"properties"` and also inject `searchType: "properties"` directly into `updatedSearchData` and its generated search params on immediate redirect to the property details page.
- Updated the **PROPERTIES** suggestions map to check if `r.iconDomain` and `r.iconPath` exist. If so, renders an `<img>` tag pointing to `https://${r.iconDomain}${r.iconPath}`; otherwise, falls back to the local `<DynamicIcon name="apartment" />`.

### 3. Date Step (`DateStep.tsx`)
- Removed references to `labels.phuketFallbackLabel`, using a standard empty string fallback `""` if the pre-populated destination is empty or undefined.

### 4. Search Property Stories (`search-property.stories.tsx`)
- Removed `phuketFallbackLabel` and `bangkokFallbackLabel` mock properties from story label configurations.

### 5. Search Modal Setup (`SearchModal.tsx`)
- Handled the 8th argument in the `DestinationStep`'s `onChange` callback and propagated it to the localized modal `searchData` state.

### 6. Search Panel Integration (`SearchPanel.tsx`)
- Updated `SearchPanelInner` state initializer to extract `searchType` from the URL search parameters on component mount.
- Extended the `constructQueryString` utility to append `searchType` to generated search query strings, ensuring it persists in the destination search query parameters on form submit (i.e., clicking the "search properties" button in the review details step).
- Introduced a `useEffect` on `isEdit` and `searchData.destination`/`searchData.searchType` to perform an automated back-fill query to `/v1/destination-search` with `q={destination}`:
  - Selects the target suggestion array from the API response based on `searchType` (`destinations` vs `properties`).
  - Matches the corresponding suggestion object via its `title`.
  - Type-safely populates all location-based fields (such as `cityCode`, `countryCode`, `destinationType`, `countryName`, and `cityName`) into the component state.

## Verification & Testing
- Validated compile-time safety and type compliance by running `npm run type-check`.
- Inspected lint rules on modified files using `eslint`.
- Ran full workspace architectural/contract verification suite via `npm run agent:verify`, which successfully completed with 0 errors.
