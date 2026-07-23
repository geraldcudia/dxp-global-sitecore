# DEV-search-bar-removal: Removal of Searchbar and SearchPanel Components

This ticket tracks the systematic removal of the `SearchBar` atom component and `SearchPanel` Sitecore rendering component, along with all of their implementations, imports, stories, and mappings.

## Scope of Work

1. **Atoms Library Clean Up (`ui-kit`):**
   - Deleted the directory `src/mh-web-core/ui-kit/src/components/atoms/SearchBar` which contained the `SearchBar` implementation, types, stories, and its child sub-components (`search-dates.tsx`, `search-destination.tsx`, `search-promo-code.tsx`, `search-rooms-guests.tsx`, and `search-stay-type.tsx`).
   - Removed the entry `export * from "./SearchBar";` from `src/mh-web-core/ui-kit/src/components/atoms/index.ts`.

2. **Sitecore Renderings Clean Up (`rendering`):**
   - Deleted the directory `src/components/search-panel` which housed the `SearchPanel.tsx` Sitecore JSS component that rendered the `SearchBar`.
   - Regenerated the JSS component mappings using `npm run sitecore-tools:generate-map` which cleanly removed `SearchPanel` registrations from:
     - `.sitecore/component-map.ts`
     - `.sitecore/component-map.client.ts`
   - Removed references to the `SearchBar` import and export mappings from `.sitecore/import-map.client.ts`.

3. **Page / Container Dependency Refactoring:**
   - **Dev Landing Page (`src/app/[site]/[locale]/dev/mh-landing/page.tsx`):** Removed imports of `SearchBar` and cleaned up the `Hero` wrapper and main page markup where the dark and light `SearchBar` variants were placed.
   - **Property Detail Container (`src/mh-web-core/ui-kit/src/components/molecules/PropertyDetailContainer/`):**
     - Removed unused `SearchBarProps` import and prop type declarations from `property-detail-container.tsx`.
     - Removed the story `WithSearchBarCustomization` and simplified references to the search bar in the component documentation in `property-detail-container.stories.tsx`.

## Verification & Build Compliance

- Checked filesystem state to ensure no dangling or untracked search bar files exist in `ui-kit` or JSS `components`.
- Verified TypeScript compilation successfully with no errors using `npm run type-check`.
- Ran ESLint analysis with `npm run lint` and confirmed there are zero warnings, lint errors, or dead imports left in the refactored files.
- Regenerated Sitecore JSS maps to ensure the workspace starts and builds cleanly.
