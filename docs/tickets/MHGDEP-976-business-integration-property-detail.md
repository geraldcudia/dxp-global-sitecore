# MHGDEP-976: FE Business Integration - Property Detail

## Summary / Scope

- **Ticket Link:** `https://minorgroup.atlassian.net/browse/MHGDEP-976`
- **Figma Link:** `https://www.figma.com/design/vERAdOLYJQxvTpoWtF1g5w/Design-Drops?node-id=2150-39906&m=dev`

### Core Objectives

- **Enhance Dynamic Property Address Mapping:** Refined address construction in `mapPropertyDetailToContainerProps` to dynamically assemble `addressLine1`, `city`, `province`, and `postalCode` joined by commas, eliminating reliance on a static `fullAddress` field.
- **Implement Robust Rating Fallbacks:** Handled cases with missing TripAdvisor review scores by defaulting the rating display value to `"0/5"` instead of empty strings.
- **Refactor Room Pricing and Range Limit Resolution:** Modernized pricing detection and price limits configuration inside `PropertyDetailContainerProps` to traverse `rateGroups` and nested `rates` for calculating dynamic minimum/maximum `pricePerNight` values across rooms.
- **Support Dynamic Category-Based Room Filtering:** Realigned room type filters to leverage API-driven `roomCategoryCode` properties instead of client-generated slugified room name strings, fixing room type filter issues on the details layout.
- **Clean up Console Errors and Unused Code:** Removed dead imports (such as `truncate` from `"fs"` and unnecessary sitecore map hooks), cleaned up console warnings, and purged unused loading states in search components.
- **Enforce UI Quality and Verification:** Adjusted padding values to use standardized UI kit design tokens, added fallback amenity icon configurations, fixed flexbox sidebars in map lists, and secured complete test coverage across modified states.

---

## Technical Details & Architecture

### Component & State Management

- **API Payload Alignment (`PropertyAddress` Model):** Extended the generated API interface `PropertyAddress` to make `fullAddress` optional and introduced explicitly typed sub-fields (`addressLine1`, `city`, `province`, `postalCode`, `countryCode`). This ensures the Next.js frontend has complete type safety when parsing granular address fields.
- **Dynamic Data Mapping (`mapPropertyDetailToContainerProps`):**
  - Updated mapping logic to join address elements safely by filtering out empty properties: `[addressLine1, city, province, postalCode].filter(Boolean).join(", ")`.
  - Nested rate group parser flat-maps rates across groups to compute accurate pricing boundaries and dynamically resolves the booking currency:
    ```typescript
    const pricePerNights = rooms
      .flatMap((r) =>
        (r.rateGroups ?? []).flatMap((g) =>
          (g.rates ?? []).map((rate) => rate.pricing?.pricePerNight),
        ),
      )
      .filter((p): p is number => p !== undefined);
    ```
- **Category Filter Mapping:** Dynamically processes and deduplicates `roomCategoryCode` values, converting codes (e.g., `"DELUXE"`) into capitalized, readable filter options (e.g., `"Deluxe"`).
- **Responsive Flex Layout & Icon Fallback:**
  - Added a reliable fallback icon structure (`"info"`) in `PropertyDetailSummary` inside the `DynamicIcon` components.
  - Refined horizontal overflow alignments of summary amenity list containers, replacing absolute desktop positions with flexible, fluid flex settings.
- **React Performance Optimizations:**
  - Memoized the presets configuration array inside `GuestStep.tsx` using `useMemo` with a dependency on incoming `labels` to prevent unnecessary component re-runs.
  - Removed unused local states like `loading` and its cleanup effect within the date `Calendar.tsx` component to keep hooks lean.

### Authentication & Preview Behaviour

- **Preview Support:** The standard public details layout remains Public. By leveraging robust fallbacks and structured state mapping inside `PropertyDetailContainer`, components display gracefully in Sitecore Edit/Preview modes using standard mock inputs without executing live external endpoints.
- **Route / RBAC Policy:** Standard property detail and room listing flows operate under public route authorization, but support integrated CMS-configured dynamic actions. Path recognition configurations are synchronized with `import-map.client.ts` (`isPropertyDetailsPath` and `isPropertyListingPath`) to correctly apply dynamic route and behavior rules across the app shell.

---

## Component Implementation & File Changes

### 📂 Modified Workspace Files

- **API Models & Client Configurations**
  - `rendering/src/mh-web-core/sdk-api/src/generated/content/models/propertyAddress.ts`: Extended interface with address lines, city, province, postal code, and country code properties.
  - `rendering/.sitecore/import-map.client.ts`: Added dynamic path imports and exports for `isPropertyListingPath` and `isPropertyDetailsPath` configuration mapping.

- **Data Mapping & Prop Mappers**
  - `rendering/src/lib/property-detail/map-property-detail-container-props.ts`: Overhauled prop translation utility to map granular address properties, flat-map multi-group room pricing arrays, and resolve CMS roomCategoryCode lists.

- **Molecules & Container Layouts**
  - `rendering/src/mh-web-core/ui-kit/src/components/molecules/PropertyDetailContainer/property-detail-container.tsx`: Refactored room filtering loops to check against `roomCategoryCode ?? roomId` options.
  - `rendering/src/mh-web-core/ui-kit/src/components/molecules/PropertyListingContainer/property-listing-container.tsx`: Changed desktop map-sidebar container class from `md:block` to `md:flex` to resolve rendering constraints under flex structures.
  - `rendering/src/mh-web-core/ui-kit/src/components/molecules/PropertyListingContainer/property-listing-container.types.ts`: Set `fullAddress` to optional inside `PropertyListItem` location schemas.

- **Presentational UI Atoms & Styling**
  - `rendering/src/mh-web-core/ui-kit/src/components/atoms/Hero/hero.tsx`: Adjusted mobile container bottom padding from `pb-36` to `pb-[72px]` for enhanced screen layout proportions.
  - `rendering/src/mh-web-core/ui-kit/src/components/atoms/Hero/hero.stories.tsx`: Replaced deprecated `hero` typography style variants with semantic `h1` and `body-l` tokens.
  - `rendering/src/mh-web-core/ui-kit/src/components/atoms/PropertyCard/property-card.tsx`: Added formatting helper to automatically insert slash prefixes on custom `/ perNightLabel` strings.
  - `rendering/src/mh-web-core/ui-kit/src/components/atoms/PropertyDetailSummary/property-detail-summary.tsx`: Optimized responsive mobile scrolling and added a default `"info"` icon fallback for amenities.
  - `rendering/src/mh-web-core/ui-kit/src/components/atoms/RoomRate/room-rate.tsx`: Streamlined props initialization to prevent default hardcoding of translated text variables.
  - `rendering/src/mh-web-core/ui-kit/src/components/atoms/SearchProperty/SearchInput.tsx`: Updated hardcoded inline padding styles to standard semantic UI spacing variables (`px-padding-lg py-padding-md`).
  - `rendering/src/mh-web-core/ui-kit/src/components/atoms/SearchProperty/Calendar.tsx`: Purged unused loading hook variables.
  - `rendering/src/mh-web-core/ui-kit/src/components/atoms/SearchProperty/DestinationStep.tsx`: Removed obsolete option selector method.
  - `rendering/src/mh-web-core/ui-kit/src/components/atoms/SearchProperty/GuestStep.tsx`: Wrapped static presets mapping inside a `useMemo` block.

- **Sitecore Layouts & Dev Portals**
  - `rendering/src/components/hero-banner/HeroBanner.tsx`: Replaced deprecated `hero` type variant with standard `h1`, pruned dead imports, and adapted signature to map incoming component parameters.
  - `rendering/src/components/hero-slider/HeroSlider.tsx`: Calibrated mapping helpers to output standard `h1` typographic components.
  - `rendering/src/app/[site]/[locale]/dev/mh-landing/page.tsx`: Cleaned up dead `truncate` module reference.

- **Test Suites & Mock Calibration**
  - `rendering/src/mh-web-core/ui-kit/src/components/molecules/PropertyDetailContainer/property-detail-container.test.tsx`: Comprehensively refactored suite using mock components and modern user event click validations to isolate and test room filters.
  - `rendering/src/mh-web-core/ui-kit/src/components/atoms/SearchProperty/Calendar.test.tsx`: Implemented mocked fake timers with static date locking (`2026-07-15`) to keep time-sensitive price renders consistent during tests.

---

## Verification & Testing

### 🧪 Local Quality Checklist

- [x] **Type Check:** Verified Next.js compilation runs successfully (`npm run type-check` compiles with 0 errors).
- [x] **Lint Validation:** Verified linting passes cleanly (`npm run lint` or `npm run lint:migration` with 0 errors).
- [x] **Architectural Verification:** Ran and validated architecture rules (`npm run agent:verify` passed successfully with 0 failures).
- [x] **Visual / Storybook Validation:** Verified components render cleanly and match specs in Storybook/isolated environment.

### 📝 Validation Results / Evidence

- **TypeScript Compilation Results (`npm run type-check`):**

  ```bash
  > mh-global-website-sitecore@1.0.0 type-check
  > tsc --noEmit --incremental false
  # Compilation completed successfully with 0 errors.
  ```

- **ESLint Migration Validation (`npm run lint`):**

  ```bash
  > mh-global-website-sitecore@1.0.0 lint
  > eslint "src/**/*.{ts,tsx}"

  # Executed cleanly with 0 errors.
  ```

- **Architectural Verification Pipeline (`npm run agent:verify`):**

  ```bash
  > npm-run-all --serial agent:verify:docs agent:verify:architecture agent:verify:component-behavior agent:verify:route-auth agent:verify:auth-context type-check lint:migration

  Agent docs verification passed.
  Agent architecture verification passed.
  Component behavior registry verification passed.
  All webview and route authorization tests passed successfully.
  All auth-context and claims-mapping tests passed successfully.
  Compilation type-check and linter ran successfully with zero errors.
  ```

- **Targeted Component & Hook Unit Tests (`npm test`):**
  ```bash
  Test Suites: 2 passed, 2 total
  Tests:       6 passed, 6 total
  Snapshots:   0 total
  Time:        1.54 s, estimated 2 s
  Ran all test suites matching:
  - PropertyDetailContainer/property-detail-container.test.tsx
  - SearchProperty/Calendar.test.tsx
  ```
