# DEV-brand-name-fallback Brand Name Fallback in PropertyListingContainer

## Scope

Support filtering properties strictly by brand name in the `PropertyListingContainer` component. Synchronize listing property and filter types with the backend content-service API models.

## Technical Decisions

- **API Model Type Synchronization**: Synchronized component types and models with backend generated types. Replaced `brandIcon` and `BrandIcon` (using old domain and path formats) with `propertyBrand` (`PropertyBrand` containing `name` and `logo` with `url` and `altText`).
- **Brand Name Filtering & Matching**: Avoided logo URL or domain-based brand ID extraction, matching strictly by brand name:
  - If a user selects a brand, we look up its associated display name (e.g., `"Anantara"`) from `brandOptions`.
  - We compare this selected brand name (case-insensitive) against `property.propertyBrand.name` (case-insensitive) if available.
  - If the property has no brand name/record (`propertyBrand` not present), we check if the selected brand name is present inside the property's `title` (case-insensitive) as a fallback.
- **Dependency Tracking**: Added `brandOptions` to the dependency array of the `filteredProperties` `useMemo` hook to ensure correct updates when available brands change.
- **Unit Testing**: Implemented unit tests verifying:
  - Successful filtering using the `propertyBrand.name` field.
  - Successful fallback filtering using the property's `title` when `propertyBrand` is absent.

## File List

- `rendering/src/mh-web-core/ui-kit/src/components/molecules/PropertyListingContainer/property-listing-container.types.ts` (Modified)
- `rendering/src/mh-web-core/ui-kit/src/components/atoms/PropertyCard/property-card.tsx` (Modified)
- `rendering/src/mh-web-core/ui-kit/src/components/molecules/PropertyListingContainer/property-listing-container.tsx` (Modified)
- `rendering/src/mh-web-core/ui-kit/src/components/molecules/PropertyListingContainer/property-listing-container.test.tsx` (Modified)

## Verification Performed

- **Unit Testing**: Executed `npx jest src/mh-web-core/ui-kit/src/components/molecules/PropertyListingContainer/property-listing-container.test.tsx`. All 9 tests passed flawlessly in <1.0s.
- **TypeScript Verification**: Ran `npm run type-check` (Completed successfully with 0 compilation errors).
- **ESLint Quality Check**: Ran `npm run lint` (Completed successfully with zero errors or warnings introduced in our modified files).
