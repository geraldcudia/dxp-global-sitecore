# MHGDEP-1019: Additional Labels for Search Panel

## Summary / Scope

- **Ticket Link:** `https://minorgroup.atlassian.net/browse/MHGDEP-1019`
- **Figma Link:** `N/A`

### Core Objectives

- **Enhance Localized Search Panel Support:** Introduce complete frontend mappings and dynamic localization integration to allow content editors full authority over all user-facing labels in the booking flow.
- **Dynamic Calendar Localization:** Integrate next-intl localization dictionaries for calendar months and day-of-week strings dynamically fetched according to the Sitecore context page's site language setup.
- **Multi-Placeholder Rotator:** Support a customizable array of search bar input placeholders (`searchInputPlaceholders`) dynamically configured in Sitecore as item list references (`SearchInputPlaceItem`), removing static defaults.
- **Synchronized Architecture:** Re-align and serialize template fields to camelCase properties, matching frontend definitions to Sitecore configurations seamlessly across the Booking Search, Dates, Rooms/Guests, and Booking Review panels.

---

## Technical Details & Architecture

### Component & State Management

- **Next.js SearchPanel Refactoring:** Cleaned up and restructured the `SearchPanel` frontend interface to consume the updated serialization structure. Renamed previous fields, moving from PascalCase naming conventions to cleaner camelCase fields.
- **Dynamic Localization & Next-intl Integration:** 
  - Integrated `useTranslations` mapping to the active `siteName` fetched from the Sitecore context.
  - Dynamically localized week labels (`weekdayLabels`) and calendar month titles (`monthLabels`) utilizing the localized dictionary context (e.g. `t("Monday")` through `t("Sunday")`, `t("January")` through `t("December")`).
- **Dynamic Field Structures:**
  - **SearchInputPlaceItem Typing:** Introduced an interface shape `SearchInputPlaceItem` with standard Sitecore field types (`Field<string>`) to handle multi-placeholder configurations on the search bar.
  - **Sub-Modal Sectioning:** Organized fields into distinct modular groups:
    1. **Main Content:** Custom headers, labels, and placeholders supporting geographic, experience, and points of interest searches.
    2. **Dates Content:** Localization-aware checks for exact dates, flexible tab layouts, custom staying header texts, checkout and check-in buttons, and single/plural night labels.
    3. **Rooms & Guests Content:** Custom setup headings, custom subtitles, preset configurations for common traveling setups ("Just Me", "Two of Us", "Group of Friends"), and custom numeric labels (adults, children, etc.).
    4. **Review Details Content:** Complete overview labels, promo codes adding action, tax toggles, and total room/guest counts formatting.

### Authentication & Preview Behaviour

- **Preview Support:** The `SearchPanel` component behaves as a public-facing component. During Sitecore Editing or Preview Mode, it renders beautifully using authored field values directly. Skeletons or unauthenticated placeholders are not required since it serves standard public-facing booking interactions.
- **Route / RBAC Policy:** Public accessibility. No role-based restrictions or auth redirects applied.

---

## Component Implementation & File Changes

### 📂 Modified Workspace Files

- **Next.js Rendering (Frontend)**
  - `rendering/src/components/search-panel/SearchPanel.tsx`: Refactored typescript interface `Fields`, added dynamic translations, calendar translations mapping, and list item iterator logic for rotating placeholders.

- **Sitecore Helix Serialization (Backend Templates & Data Items)**
  - `src/feature/MH.Components/MH.Search/items/templatesSearch/Search/SearchInputPlaceholder.yml` (and children): Created templates and standard values for dynamic rotating placeholder text strings.
  - `src/feature/MH.Components/MH.Search/items/templatesSearch/Search/SearchPanel/Content/*`: Renamed fields to standardized camelCase properties (e.g. `checkInCheckOutLabel` -> `byDestinationLabel`, `SearchModalLabel` -> `headerSearchTitle`) and added helper labels (`findWhatMovesYouLabel.yml`, `nearLabel.yml`, `whereCanWeTakeYouLabel.yml`).
  - `src/feature/MH.Components/MH.Search/items/templatesSearch/Search/SearchPanel/Dates Content/*`: Configured custom label nodes for check-in/out, flexible dates tabs, and single vs. plural night counts (`nightSingleLabel`, `nightPluralLabel`).
  - `src/feature/MH.Components/MH.Search/items/templatesSearch/Search/SearchPanel/Review Details Content/*`: Created comprehensive templates for room, guest, and property review overlays.
  - `src/feature/MH.Components/MH.Search/items/templatesSearch/Search/SearchPanel/Rooms and Guests Content/*`: Restructured guest selection labels to support clean presets and human-readable text bindings.
  - `src/foundation/MH.Global/items/settingsGlobal/Global/Enums/*`: Updated global theme, typography, media types, sort options, and other layout enum definitions.
  - `src/project/MH.Base/items/dataSearchInputPlaceholderFolderMHBase/*`: Created serialized template reference items with regional-themed rotating placeholders (Milan, Bali, Thailand, and default prompts).
  - `src/project/MH.Base/items/dictionaryMHBase/Dictionary/Days/*`: Added localized dictionary translation entries for calendar weekdays.

---

## Verification & Testing

### 🧪 Local Quality Checklist

- [x] **Type Check:** Verified Next.js compilation runs successfully (`npm run type-check` compiles with 0 errors).
- [x] **Lint Validation:** Verified linting passes cleanly on migrated components (`npm run lint:migration` with 0 errors, local modified `SearchPanel.tsx` is completely lint warning/error free).
- [x] **Architectural Verification:** Verified general compilation and architectural consistency using manual layout checks.
- [x] **Visual / Storybook Validation:** Checked alignment of localized component labels mapping against mock content states.

### 📝 Validation Results / Evidence

- Next.js type check runs with complete success:
  ```bash
  > tsc --noEmit --incremental false
  # Compilation finished successfully with 0 errors
  ```
- Migration lint checks passed cleanly with zero violations:
  ```bash
  > eslint "src/middleware.ts" "src/mh-web-core/sdk-next/src/**/*.{ts,tsx}" "src/mh-web-core/sdk-api/src/**/*.{ts,tsx}"
  # Executed with 0 errors
  ```
