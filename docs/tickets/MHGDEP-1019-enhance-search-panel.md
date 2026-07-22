# MHGDEP-1019: Enhance Search Panel

## Summary / Scope

- **Ticket Link:** `https://minorgroup.atlassian.net/browse/MHGDEP-1019`
- **Figma Link:** `N/A`

### Core Objectives

- **Enhance Search Panel Content Options:** Update the search panel layout and content mappings to support richer, modal-driven experiences (Search Modal, Dates Modal, and Rooms/Guests Modal).
- **Refactor Sitecore Data Templates:** Rename, remove, and introduce new Sitecore template fields to support simplified, human-friendly booking options (e.g., "Just Me", "Two of Us", "Group of Friends", "Custom Setup") instead of strict, complex manual guest count fields.
- **Support Flexible Date Configurations:** Introduce flexible date vs. exact date selection labels for improved user experience.
- **Implement Location & Experience Search Types:** Support search types for Curated Experiences, Destination Groups, Property Groups, and Points of Interest.

---

## Technical Details & Architecture

### Component & State Management

- **Next.js SearchPanel Component Refactoring:** Refactored the `SearchPanel` React component's types and `Fields` interface. Removed legacy, flat fields like `DestinationLabel`, `DestinationPlaceholder`, `PromoCodeLabel`, `FindHotelsButtonLabel`, and detailed guest count selectors (`AdultLabel`, `AdultHelpText`, etc.).
- **Grouped & Segmented Fields:** Grouped labels into three logically distinct modal/interaction types:
  - **Destination Search / Experiences Search:** Supported by `SearchModalLabel`, `DestinationSearchTypeLabel`, `ExperienceSearchTypeLabel`, `UseCurrentLocatinLabel`, `RecentSearchesLabel`, `TrendingDesinationsLabel`, `CuratedExperiencesLabel`, `DestinationGroupLabel`, `PropertiesGroupLabel`, and `PointOfInteresLabel`.
  - **Dates Modal:** Supported by `DatesModalLabel`, `ExactDateLabel`, `FlexibleDateLabel`, `ChooseDateLabel`, and `DatesModalButtonLabel`.
  - **Rooms and Guests Presets:** Supported by `RoomsGuestsModalLabel`, `RoomsGuestsModalSubtitle`, `LastbookingLabel`, `JustMeLabel`, `TwoOfusLabel`, `GroupOfFriendsLabel`, `CustomSetupLabel`, and `RoomsGuestsModalButtonLabel`.

### Authentication & Preview Behaviour

- **Preview Support:** Visual components within the search panel are public-facing static renderings. In Sitecore Preview/Editing mode, they render fully mapped authored labels. Placeholder skeletons are not required as the search panel does not demand authenticated user context to render its static template labels.
- **Route / RBAC Policy:** Public accessibility. No special access rules apply.

---

## Component Implementation & File Changes

### 📂 Modified Workspace Files

- **Next.js Rendering (Frontend)**
  - `rendering/src/components/search-panel/SearchPanel.tsx`: Updated interface fields to match the refactored, modal-focused Sitecore templates and logic.

- **Sitecore Helix Serialization (Backend)**
  - `src/feature/MH.Components/MH.Search/items/templatesSearch/Search/SearchPanel/Content/*`: Deleted legacy destination, promo, and find button labels; added new experience, search type, location, group, and trend labels.
  - `src/feature/MH.Components/MH.Search/items/templatesSearch/Search/SearchPanel/Dates/*`: Created new templates/fields to support exact/flexible date selection.
  - `src/feature/MH.Components/MH.Search/items/templatesSearch/Search/SearchPanel/Rooms and Guests Content/*`: Replaced strict guest/room count templates with human-readable preset labels ("Just Me", "Two of Us", "Group of Friends", "Custom Setup").

---

## Verification & Testing

### 🧪 Local Quality Checklist

- [ ] **Type Check:** Verified Next.js compilation runs successfully (`npm run type-check` compiles with 0 errors).
- [ ] **Lint Validation:** Verified linting passes cleanly (`npm run lint` or `npm run lint:migration` with 0 errors).
- [ ] **Architectural Verification:** Ran and validated architecture rules (`npm run agent:verify` passed successfully with 0 failures).
- [ ] **Visual / Storybook Validation:** Verified components render cleanly and match specs in Storybook/isolated environment.

### 📝 Validation Results / Evidence

- Verified modifications to JSS field definitions inside `rendering/src/components/search-panel/SearchPanel.tsx` compilation.
- Serialization tree cleanly updated and matches current feature branch requirements.
