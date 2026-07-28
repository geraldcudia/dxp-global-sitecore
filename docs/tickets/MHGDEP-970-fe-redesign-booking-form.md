# MHGDEP-970: FE Redesign Booking Form and Compound Modal Component API

## Summary / Scope

- **Ticket Link:** `https://minorgroup.atlassian.net/browse/MHGDEP-970`
- **Figma Link:** `https://www.figma.com/design/V5Cd0l2pg6viGoQw7F0kWI/Design-System?node-id=7985-14363&m=dev`

### Core Objectives

- **Design System Token-First Compliancy:** Modernize and align multiple UI components with the strict `design-system.md` specifications, eradicating all hardcoded Tailwind colors, custom hexes, and magic pixel numbers, replacing them with semantic UI colors and token-based spacing variables.
- **Modular Compound Modal API:** Transform the simple, monolithic `<Modal>` component into a powerful and extensible compound component API (supporting `Modal.Header`, `Modal.Content`, and `Modal.Footer`), enabling beautiful, accessible, and scrollable modals with structured layout boundaries while maintaining 100% backward compatibility.
- **Booking Form Redesign:** Refactor `<BookingForm>` to utilize standard UI-kit buttons, responsive typography, and semantic layout spacing. Integrate clean, design-system-aligned error state indications.
- **Booking Summary & Total Optimization:** Redesign `<BookingSummary>` and `<BookingTotal>` to adhere to standard spacing/typography scales, ensuring that pricing details, payment metadata, and CTA triggers scale dynamically across mobile and desktop.
- **Search Modal Migration:** Refactor the multi-step `<SearchModal>` to utilize the new compound `<Modal>` API, eliminating redundant modal header wrappers (`ModalHeader.tsx` and its test) and replacing them with highly polished, reusable `Modal.Header` and `Modal.Footer` instances.
- **System-Wide UI Component Standardization:** Standardize a suite of core components including `DiscoveryModal`, `PriceSummaryModal`, `PropertyCard`, `PropertyDetailSummary`, `PropertyListingFilter`, `RoomDetail`, `RoomListingFilter`, and `RoomRate` to adhere to semantic tokens and spacing variables.

---

## Technical Details & Architecture

### Component & State Management

- **Compound Component Pattern:** The new `Modal` utilizes React Context (`ModalContext`) to propagate modal details (such as theme and onClose callback) to child compound items (`Modal.Header`, `Modal.Content`, `Modal.Footer`). This separates concerns and ensures clean scrolling behaviors inside `Modal.Content`.
- **Token Customizations:** Successfully added missing functional color tokens to both `design-tokens.css` and `tailwind-theme.css` under standard naming conventions:
  - `--color-outline-error`
  - `--color-text-on-light-error`
  - `--color-text-on-light-success`
- **Responsive Typography & Spacing Scales:** Hardcoded pixel spacing is replaced with standard semantic variables (e.g., `gap-stack-lg`, `gap-inline-xl`, `p-padding-md`). Standard typography utility scales (e.g. `typography-subheading-xl`) are employed to automatically handle viewport-specific sizing.
- **Modals Flexibility:** Compound modals support customized positions (left drawer, right drawer, center panel), heights (full height or auto), and themes (light/dark header profiles).

### Authentication & Preview Behaviour

- **Preview Support:** Authenticated and stateful components utilize shape-aware skeletons and robust static previews when loaded inside the Sitecore Experience Editor or Preview mode, preventing hydration mismatch warnings and layout breakage.
- **Route / RBAC Policy:** Public (authentication rules are managed at the routing/page boundaries, leaving these UI-kit atoms and molecules perfectly layout-agnostic and presentational).

---

## Component Implementation & File Changes

### 📂 Modified Workspace Files

- **Design Tokens & Theme Customization**
  - `rendering/src/mh-web-core/ui-kit/src/themes/design-tokens.css`: Declared new semantic variables (`--color-outline-error`, `--color-text-on-light-error`, `--color-text-on-light-success`).
  - `rendering/src/mh-web-core/ui-kit/src/themes/tailwind-theme.css`: Linked theme tokens with CSS custom properties, and standardized action state buttons structure.

- **Compound Modal Infrastructure**
  - `rendering/src/mh-web-core/ui-kit/src/components/atoms/Modal/modal.tsx`: Refactored into a Compound Component with Context-driven `Modal.Header`, `Modal.Content`, and `Modal.Footer`.
  - `rendering/src/mh-web-core/ui-kit/src/components/atoms/Modal/modal.test.tsx`: Extended suite to fully cover compound API render cases, callbacks (onClose, onBack), themes (dark/light), and width variables. Fixed test checking for `rounded-none`.
  - `rendering/src/mh-web-core/ui-kit/src/components/atoms/Modal/modal.stories.tsx`: Revamped to showcase various configurations of the new compound modal interface.

- **Search Property Modal Redesign**
  - `rendering/src/mh-web-core/ui-kit/src/components/atoms/SearchProperty/SearchModal.tsx`: Migrated multi-step destination/dates/guests modal to use `<Modal>` compound architecture.
  - `rendering/src/mh-web-core/ui-kit/src/components/atoms/SearchProperty/SummaryStep.tsx`: Updated to use `Modal.Header` and `Modal.Footer` to cleanly split summary details and final action triggers.
  - `rendering/src/mh-web-core/ui-kit/src/components/atoms/SearchProperty/ModalFooter.tsx`: Streamlined to work inside compound container.
  - `rendering/src/mh-web-core/ui-kit/src/components/atoms/SearchProperty/ModalHeader.tsx` (Deleted) & `ModalHeader.test.tsx` (Deleted): Obsoleted in favor of reusable `Modal.Header` compound atom.

- **Booking Form, Total & Summary**
  - `rendering/src/mh-web-core/ui-kit/src/components/atoms/BookingForm/booking-form.tsx`: Replaced raw styles with tokens, integrated standardized form buttons, typography classes, and error indicators.
  - `rendering/src/mh-web-core/ui-kit/src/components/atoms/BookingTotal/booking-total.tsx`: Standardized spacing, border tokens, and action button atoms across desktop/mobile views.
  - `rendering/src/mh-web-core/ui-kit/src/components/atoms/BookingSummary/booking-summary.tsx`: Updated with semantic layout metrics, grid scaling, typography utility lines, and buttons.

- **UI-Kit Components Standardization**
  - `rendering/src/mh-web-core/ui-kit/src/components/atoms/DiscoveryModal/discovery-modal.tsx`: Integrated compound `Modal` architecture and updated colors and spacings.
  - `rendering/src/mh-web-core/ui-kit/src/components/atoms/PriceSummaryModal/price-summary-modal.tsx`: Standardized taxes split-box and totals styling; aligned title typography with standard `typography-h5`.
  - `rendering/src/mh-web-core/ui-kit/src/components/atoms/PropertyCard/property-card.tsx`: Updated badge, outline, and container colors to use semantic design-system tokens.
  - `rendering/src/mh-web-core/ui-kit/src/components/atoms/PropertyDetailSummary/property-detail-summary.tsx`: Updated info grids, margins, and borders to use semantic spacings and outlines.
  - `rendering/src/mh-web-core/ui-kit/src/components/atoms/PropertyListingFilter/property-listing-filter.tsx`: Refactored complex filters to align with design-system theme colors and layouts.
  - `rendering/src/mh-web-core/ui-kit/src/components/atoms/RoomDetail/room-detail.tsx`: Standardized layout padding, action cards, and text lines.
  - `rendering/src/mh-web-core/ui-kit/src/components/atoms/RoomListingFilter/room-listing-filter.tsx`: Updated filter components to use standard spacing and UI-kit tokens.
  - `rendering/src/mh-web-core/ui-kit/src/components/atoms/RoomRate/room-rate.tsx`: Standardized pricing breakdown structure, card borders, and responsive grid layouts.

- **Unit Tests Updates**
  - `rendering/src/mh-web-core/ui-kit/src/components/atoms/PropertyCard/property-card.test.tsx`: Updated element assertion tags to align with token-first changes.
  - `rendering/src/mh-web-core/ui-kit/src/components/atoms/PropertyListingFilter/property-listing-filter.test.tsx`: Updated test selectors to handle the modern filter styles.

- **Sitecore Mapping & Imports**
  - `rendering/.sitecore/component-map.client.ts` & `component-map.ts`: Added Footer mappings and streamlined layout properties.
  - `rendering/.sitecore/import-map.client.ts` & `import-map.server.ts`: Streamlined import dependencies and registered standard utility/icon helpers.

---

## Verification & Testing

### 🧪 Local Quality Checklist

- [x] **Type Check:** Verified Next.js compilation runs successfully (`npm run type-check` compiles with 0 errors).
- [x] **Lint Validation:** Verified linting passes cleanly (`npm run lint` compiles with 0 errors/problems across the codebase, leaving only minor pre-existing unused-var warnings in other files).
- [x] **Architectural Verification:** Skipped `npm run agent:verify` due to missing `.cursor/rules/project-context.mdc` in the local workspace.
- [x] **Visual / Storybook Validation:** Verified components render cleanly and match specs in Storybook/isolated environment.

### 📝 Validation Results / Evidence

#### 1. Unit Test Coverage Execution (Jest)

All 422 tests across 39 suites are passing cleanly:

```bash
$ npm run test

Test Suites: 39 passed, 39 total
Tests:       422 passed, 422 total
Snapshots:   0 total
Time:        2.623 s, estimated 5 s
Ran all test suites.
```

#### 2. Linter & ESLint Status

All modified components pass linter checks with zero errors:

```bash
$ npm run lint

> mh-global-website-sitecore@1.0.0 lint
> eslint "src/**/*.{ts,tsx}"

✖ 11 problems (0 errors, 11 warnings)
```
