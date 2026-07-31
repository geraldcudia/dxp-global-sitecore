# MHGDEP-1323: Search Panel Limit and Transition Fields Configuration

## Summary / Scope

- **Ticket Link:** `https://minorgroup.atlassian.net/browse/MHGDEP-1323`
- **Figma Link:** `N/A`

### Core Objectives

- Enhance the `SearchPanel` template in Sitecore and the Next.js frontend to support configurable limits and transition parameters instead of hardcoded values.
- Introduce limit configurations including:
  - `roomCountMax` (Default standard value: 9): Restricts the maximum number of rooms selectable in custom booking criteria.
  - `childrenAgeMax` (Default standard value: 12): Restricts the maximum age allowed for children in custom bookings.
  - `guestMax` (Default standard value: 12): Restricts the maximum total guests allowed per custom booking.
  - `recentSearchCountMax` (Default standard value: 3): Limits the maximum history items for recent searches.
- Introduce `timeTransition` (Default standard value: 3000ms) to make time transitions or search slides transition timings customizable from Sitecore.
- Consolidate dates search labelling by introducing `selectNightsLabel` (`SELECT %s NIGHTS` as default standard value) and deprecating redundant single/plural night labels (`nightSingleLabel` and `nightPluralLabel`) and `selectDatesLabel`.
- Support multiselecting property types by modifying the `PropertyType` template field from `Single-Line Text` to a `Multilist` field type.
- Add default standard values for property amenities within the `PropertyListing` template standard values.
- Update `SearchPanel` frontend component to dynamically map the new fields from Sitecore, removing deprecated label mapping.

---

## Technical Details & Architecture

### Component & State Management

- **Frontend Component:** `SearchPanel.tsx` (Client component reading `useSearchParams` and `useSitecore` hooks, enclosed in a `Suspense` boundary).
- **Type Safety Alignment:** Modified the `Fields` interface in Next.js to declare the new configuration fields:
  - `recentSearchCountMax` (`Field<number>`)
  - `timeTransition` (`Field<number>`)
  - `selectNightsLabel` (`Field<string>`)
  - `guestMax` (`Field<number>`)
  - `roomCountMax` (`Field<number>`)
  - `childrenAgeMax` (`Field<number>`)
- **Localization & String Simplification:** Removed deprecated labels (`selectDatesLabel`, `nightSingleLabel`, and `nightPluralLabel`) from the UI mapping logic. The frontend now parses dynamic nights/dates strings leveraging the parameterized `selectNightsLabel` field.

### Authentication & Preview Behaviour

- **Preview Support:** SearchPanel fully supports Sitecore Preview mode by rendering fully populated standard values and fallback defaults. It does not attempt user-scoped API queries during preview.
- **Route / RBAC Policy:** Public. The SearchPanel is accessible on public-facing page headers or main page shells without authentication constraints.

---

## Component Implementation & File Changes

### 📂 Modified Workspace Files

- **Frontend Core Components**
  - `rendering/src/components/search-panel/SearchPanel.tsx`: Added new limit and transition parameters to the TS interface, mapped them inside SearchPanelInner, and cleaned up deprecated localization parameters.

- **Backend Search Feature Templates (Sitecore items)**
  - `src/feature/MH.Components/MH.Search/items/templatesSearch/Search/SearchPanel/Content/propertyDetailUrl.yml`: Opened link target in blank (`_blank`).
  - `src/feature/MH.Components/MH.Search/items/templatesSearch/Search/SearchPanel/Content/recentSearchCountMax.yml`: Added recent search max configuration field.
  - `src/feature/MH.Components/MH.Search/items/templatesSearch/Search/SearchPanel/Content/timeTransition.yml`: Added slide time transition configuration field.
  - `src/feature/MH.Components/MH.Search/items/templatesSearch/Search/SearchPanel/Dates Content/selectNightsLabel.yml`: Added dynamic nights label configuration field.
  - `src/feature/MH.Components/MH.Search/items/templatesSearch/Search/SearchPanel/Rooms and Guests Content/childrenAgeMax.yml`: Added children age max limit configuration field.
  - `src/feature/MH.Components/MH.Search/items/templatesSearch/Search/SearchPanel/Rooms and Guests Content/guestMax.yml`: Added maximum guest count limit configuration field.
  - `src/feature/MH.Components/MH.Search/items/templatesSearch/Search/SearchPanel/Rooms and Guests Content/roomCountMax.yml`: Added maximum room count limit configuration field.
  - `src/feature/MH.Components/MH.Search/items/templatesSearch/Search/SearchPanel/__Standard Values.yml`: Populated default values for the newly introduced limit fields and configured `selectNightsLabel` as `"SELECT %s NIGHTS"`. Removed the old `nightSingleLabel` and `nightPluralLabel` values.

- **Backend Tenant and Shared Base Templates**
  - `src/feature/MH.Components/MH.BaseComponentsTemplates/items/templatesCommon/Common/_Filter/Filter Options/PropertyType.yml`: Upgraded property type from `Single-Line Text` to `Multilist` to allow multi-select filtering.
  - `src/feature/MH.Components/MH.Property/items/templatesProperty/Property/PropertyDetail.yml`: Added base template link `{724E1569-BE2D-4F94-B916-CEF4EFC128C6}` to provide additional core fields.
  - `src/feature/MH.Components/MH.Property/items/templatesProperty/Property/PropertyListing/__Standard Values.yml`: Configured default standard values for property listings containing default amenities lists.
  - `src/project/MH.Base.Tenant/items/tenantMHBase/mh/mh-base/Data/SearchPanel Folder/SearchBar.yml`: Mapped configured property details url and roomCountMax in tenant-specific configuration.

---

## Verification & Testing

### 🧪 Local Quality Checklist

- [x] **Type Check:** Verified Next.js compilation runs successfully (`npm run type-check` compiles with 0 errors).
- [x] **Lint Validation:** Verified linting passes cleanly (`npm run lint` with 0 errors and only 2 unrelated warnings in storybook/summary files).
- [ ] **Architectural Verification:** Ran and validated architecture rules (`npm run agent:verify` passed successfully with 0 failures).
- [x] **Visual / Storybook Validation:** Verified components render cleanly and match specs in Storybook/isolated environment.

### 📝 Validation Results / Evidence

#### Next.js Type Check:
```bash
> tsc --noEmit --incremental false
# Compiled successfully with 0 errors!
```

#### ESLint Check:
```bash
> eslint "src/**/*.{ts,tsx}"

C:\Projects\dxp-global-sitecore\rendering\src\mh-web-core\ui-kit\src\components\atoms\Header\Header.stories.tsx
  72:9  warning  Using `<img>` could result in slower LCP and higher bandwidth. Consider using `<Image />` from `next/image` or a custom image loader to automatically optimize images. This may incur additional usage or cost from your provider. See: https://nextjs.org/docs/messages/no-img-element  @next/next/no-img-element

C:\Projects\dxp-global-sitecore\rendering\src\mh-web-core\ui-kit\src\components\atoms\SearchProperty\SummaryStep.tsx
  124:13  warning  Using `<img>` could result in slower LCP and higher bandwidth. Consider using `<Image />` from `next/image` or a custom image loader to automatically optimize images. This may incur additional usage or cost from your provider. See: https://nextjs.org/docs/messages/no-img-element  @next/next/no-img-element

✖ 2 problems (0 errors, 2 warnings)
# Checked successfully with 0 errors!
```
