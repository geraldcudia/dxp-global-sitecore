# DEV-search-type-query-param: Add searchType to Search Query Parameters, Map Remote Icons, Remove Phuket/Bangkok Fallback Labels and Add Children's Ages Selection with Limits Enforced

## Overview
This task implements tracking for the search origin within the `<SearchProperty>` component. Specifically, when a user clicks a suggestion under either the **DESTINATIONS** section or the **PROPERTIES** section, we capture this information as `searchType` ("destinations" or "properties") and propagate it down to the Search Panel and URL query parameters.

Additionally, this task:
1. Maps remote icon domains and paths (`iconDomain` and `iconPath`) for properties suggestions from the autocomplete search results API. If they exist, they are rendered as inline icon images; if not, we fallback to rendering the local `<DynamicIcon name="apartment" />`.
2. When the `isEdit` case is `true` (indicating pre-populated query parameters), the component automatically performs an active lookup query against the `/destination-search` API using the preloaded `destination`. It finds the matching item in the corresponding section (`destinations` or `properties`), and dynamically populates the rest of the search metadata (such as `cityName`, `countryName`, `cityCode`, `countryCode`, and `destinationType`) into the state.
3. Cleaned up outdated static fallback labels `phuketFallbackLabel` and `bangkokFallbackLabel` from the UI component labels dictionary to avoid unused configuration references.
4. Added rich support for children's ages selection. In the custom guest editor step, if children are added to a room (i.e. `children > 0`), the UI reveals select dropdown elements for each child to specify their exact age. The age selections are fully tracked in the `RoomSelection` list (e.g. `{ adults, children, childrenAges: [1, 3, 6] }`).
5. Re-implemented the children's age input UI to match the visual layout of Figma exactly. Each child's age is selected via a beautiful custom progress slider element matching the layout in Figma (`Children 1: Age`, slider track, vertical handle, `<1` display value for age 0).
6. Serialized the full custom `roomList` configuration array as a JSON string and pushed it dynamically into the query parameters (`&roomList=[...]`) during both the Search Panel's final search form submit and the immediate property details redirect step, with a robust fallback parser on component mount.
7. Enhanced state initializers inside `SearchProperty.tsx` to dynamically back-fill `roomList` using the `rooms`/`adults`/`children` properties on the `isEdit` scenario (or whenever `roomList` is not populated), providing standalone fallback support.
8. Set `isCustomGuestActive` to always start as `false` on mount and open, meaning the Search Modal's guests wizard step always shows the presets view first by default, even if the preloaded `roomList` is a custom selection.
9. Refactored `<GuestStep>` side effects so that custom `roomList` states are **never** automatically overwritten on mount or preset transitions. If the preloaded `roomList` is custom, none of the presets (such as *Just me*, *Two of us*, *Group of friends*) will be checked/selected. Their custom data is safely preserved so that clicking "Custom" opens the editor with their exact pre-configured parameters.
10. Parsed the JSON-encoded `roomList` URL parameter inside `property-listing-state.ts`, flattened all individual child ages from all rooms into a numeric list of ages, and passed them cleanly inside the `childrenAges` array parameter of the `/v1/properties/property-list-search` query request.
11. Resolved a redundant fetch issue in the price calendar API (`/v1/price-calendar`). Added a `lastFetchRef` parameter caching guard inside `Calendar.tsx` to ensure prices are fetched exactly once on initial mount and only re-triggered if the current month, `cityCode`, or `countryCode` parameters actually change. Unused state parameters like `loading` were also cleaned up to prevent linter warnings.
12. Configured mutual exclusivity for calendar code queries. When retrieving prices using `getPriceCalendar`, only `cityCode` (if `destinationType === 'city'`) or `countryCode` (if `destinationType === 'country'`) is provided, preventing API conflicts from passing both.
13. Introduced configuration properties `guestMax`, `roomMax`, and `childrenAgesMax` to easily tune counter boundaries (from parent props/Sitecore blocks) with sensible defaults of `12`, `9`, and `12` respectively.

## Proposed Changes

### 1. Types Configuration (`types.ts`)
- Added optional `searchType?: string` to the `SearchData` interface to cleanly hold the section click context alongside existing params like `cityName`, `countryName`, etc.
- Added optional `childrenAges?: number[]` to the `RoomSelection` interface.
- Removed optional `phuketFallbackLabel` and `bangkokFallbackLabel` fields from the `SearchPropertyLabels` interface and their defaults inside `DEFAULT_LABELS`.

### 2. Destination Step (`DestinationStep.tsx`)
- Updated `DestinationStepProps` so that `onChange` accepts an 8th argument `searchType?: string`.
- Modified `handleDestinationSelect` to invoke `onChange` with `"destinations"` when a destination is selected from search results or recent searches.
- Updated `handlePropertySelect` to accept `iconDomain?: string` and `iconPath?: string` inside its parameter type declaration for absolute type-safety.
- Modified `handlePropertySelect` to invoke `onChange` with `"properties"` and also inject `searchType: "properties"` directly into `updatedSearchData` and its generated search params on immediate redirect to the property details page.
- Updated the **PROPERTIES** suggestions map to check if `r.iconDomain` and `r.iconPath` exist. If so, renders an `<img>` tag pointing to `https://${r.iconDomain}${r.iconPath}`; otherwise, falls back to the local `<DynamicIcon name="apartment" />`.
- Appended serialized `roomList` (as a JSON stringified query parameter) to `handlePropertySelect` URL redirects.

### 3. Date Step (`DateStep.tsx`)
- Removed references to `labels.phuketFallbackLabel`, using a standard empty string fallback `""` if the pre-populated destination is empty or undefined.
- Passed `destinationType={searchData.destinationType}` down to the `<Calendar />` child component.

### 4. Search Property Stories (`search-property.stories.tsx`)
- Removed `phuketFallbackLabel` and `bangkokFallbackLabel` mock properties from story label configurations.

### 5. Search Modal Setup (`SearchModal.tsx`)
- Handled the 8th argument in the `DestinationStep`'s `onChange` callback and propagated it to the localized modal `searchData` state.
- Enabled passing configurable limit props `guestMax`, `roomMax`, and `childrenAgesMax` down into the `GuestStep` child component.
- Simplified `isCustomGuestActive` to always initialize to `false` and reset to `false` when `isOpen` is `false`, ensuring the presets screen is always visible first.

### 6. Search Panel Integration (`SearchPanel.tsx`)
- Updated `SearchPanelInner` state initializer to extract `searchType` from the URL search parameters on component mount.
- Extended the state initializer to parse `roomList` from URL search parameters as a JSON-encoded array, falling back gracefully to standard room/guest counter values.
- Extended the `constructQueryString` utility to append `searchType` and JSON-serialized `roomList` to generated search query strings, ensuring they persist on final form submit.
- Introduced a `useEffect` on `isEdit` and `searchData.destination`/`searchData.searchType` to perform an automated back-fill query to `/v1/destination-search` with `q={destination}`:
  - Selects the target suggestion array from the API response based on `searchType` (`destinations` vs `properties`).
  - Matches the corresponding suggestion object via its `title`.
  - Type-safely populates all location-based fields (such as `cityCode`, `countryCode`, `destinationType`, `countryName`, and `cityName`) into the component state.

### 7. Custom Guest Editor Controls (`GuestStep.tsx` & `SearchProperty.tsx`)
- Updated `GuestStep` and `SearchProperty` to accept configuration parameters `guestMax`, `roomMax`, and `childrenAgesMax` with defaults of `12`, `9`, and `12` respectively.
- Refactored room addition and counter increments to enforce these maximum bounds (`roomList.length < roomMax`, `room.adults >= guestMax`, `room.children >= guestMax`).
- Removed automatic preset matching/defaulting effects inside `GuestStep.tsx` that previously forced `onCustomEditorToggle` to trigger or reset the selection state on mount. This ensures custom selections are safely preserved on presets view without matching checked boxes.
- Added robust state management for child age arrays:
  - `useState` initialization ensures pre-populated child lists automatically back-fill default child ages (6 years old) if missing.
  - Adding a child appends a default age to `childrenAges`. Decrementing a child truncates the array.
  - Selecting an age from the child age slider updates the corresponding index in `childrenAges` inside the custom list state.
- Rendered beautiful, exact Figma-matching Children's Ages progress sliders when `room.children > 0`. Each child's age displays:
  - Label format `{labels.childrenLabel} {childIdx + 1}: Age` (e.g. `Children 1: Age`).
  - A responsive 104px progress track displaying both an inactive/active progress color fill representation (`#e8e8e8` / `#202b47`).
  - An interactive vertical thumb slider handle (`#13213c`).
  - A formatted label displaying `<1` for age `0` and direct digit figures for other ages.
- Configured dynamic lazy initializers inside `SearchProperty.tsx` for `confirmedSearchData` and `searchData` state. If `roomList` is not defined or is empty, it automatically reconstructs the array from `rooms`/`adults`/`children` properties, ensuring a flawless preloaded state when `<SearchProperty>` is used as a standalone module.

### 8. Property Listing State Integration (`property-listing-state.ts`)
- Added `childrenAges?: number[]` to the `LoadPropertyListingInput` shape definition.
- Parsed the JSON query parameter `roomList` on window search-params read.
- Aggregated and flattened all room child age items from the deserialized `roomList` into a single numeric array `queryChildrenAges`.
- Passed the computed `childrenAges` array directly to `getPropertyListSearch({ ... childrenAges })`, which automatically stringifies the value into the final `childrenAges=1,3,6` comma-separated query parameters payload required by the content composition search endpoint.

### 9. Price Calendar Cache Optimization (`Calendar.tsx`)
- Appended `useRef` import from `react`.
- Introduced `lastFetchRef` inside `Calendar` component scope to hold the parameters of the last successful fetch (`monthStr`, `cityCode`, `countryCode`).
- Configured a pre-flight comparison in the main price-fetching `useEffect`: if current parameters match `lastFetchRef.current`, the API call is skipped.
- Cleaned up unused `loading` state variables and imports to eliminate compiler style warnings.
- Conditionally mapped `cityCode` (for `destinationType === 'city'`) and `countryCode` (for `destinationType === 'country'`) to make the API query mutually exclusive and resolve conflicts.

## Verification & Testing
- Validated compile-time safety and type compliance by running `npm run type-check`.
- Inspected lint rules on modified files using `eslint`.
- Ran full workspace architectural/contract verification suite via `npm run agent:verify`, which successfully completed with 0 errors.
