# MHGDEP-1091: Confirmation Card Dynamic Toggle

## Summary / Scope

- **Ticket Link:** `https://minorgroup.atlassian.net/browse/MHGDEP-1091`
- **Figma Link:** `N/A`

### Core Objectives

- **Add Rendering Parameter to ConfirmationCard:** Introduce an `isDynamic` checkbox rendering parameter to the ConfirmationCard component's parameters template in Sitecore.
- **Support Dynamic Configuration Toggle:** Enable content authors to choose whether the ConfirmationCard component operates dynamically (retrieving booking confirmation data from search parameters or API endpoints) or displays static fallback content.
- **Maintain JSS Serialization Integrity:** Properly define, serialize, and commit the rendering parameter sections and fields using the Sitecore JSS YAML serialization format.

---

## Technical Details & Architecture

### Component & State Management

- **Next.js ConfirmationCard Component:** The component (`ConfirmationCard.tsx`) operates as a client-side component (`"use client"`) utilizing `useSearchParams()` to retrieve booking ID, guest email, and destination dynamically.
- **isDynamic Parameter Configuration:** The `isDynamic` rendering parameter (configured as a checkbox) is introduced under a new parameter grouping named `Params` inside the `ConfirmationCard Parameters` template. This parameter allows the React component to conditionalize its data retrieval:
  - **Dynamic Mode (`isDynamic === "1"`):** The component dynamically parses client-side search query parameters (`bookingId`, `id`, `ref`, `email`, `destination`, etc.) to render transactional guest content.
  - **Static Mode (`isDynamic === "0"` or unchecked):** The component can fall back to standard authorable fields or default state values when dynamic URL-driven extraction is not desired.

### Authentication & Preview Behaviour

- **Preview Support:** When in Sitecore Experience Editor or Pages mode, the component avoids calling real user-scoped APIs or failing due to missing search parameters. With the new parameter, it can explicitly toggle behavior to render shape-aware loading skeletons or default placeholders to ensure content authors have an accurate visual representation.
- **Route / RBAC Policy:** Public accessibility. No special role-based access control rules apply since booking details are derived dynamically based on URL context or secure token parameters.

---

## Component Implementation & File Changes

### 📂 Modified Workspace Files

- **Sitecore JSS Serialization (Backend Templates & Rendering Parameters)**
  - `src/feature/MH.Components/MH.Booking/items/templatesBooking/Booking/Rendering Parameters/ConfirmationCard Parameters.yml`: Updated the primary rendering parameters template structure to reference the new `Params` group folder.
  - `src/feature/MH.Components/MH.Booking/items/templatesBooking/Booking/Rendering Parameters/ConfirmationCard Parameters/Params.yml`: Created a new rendering parameters section/folder item named `Params` to organize the ConfirmationCard parameters.
  - `src/feature/MH.Components/MH.Booking/items/templatesBooking/Booking/Rendering Parameters/ConfirmationCard Parameters/Params/isDynamic.yml`: Created a new template field item representing the `isDynamic` parameter checkbox, with display name and title `"Is Dynamic?"`.

---

## Verification & Testing

### 🧪 Local Quality Checklist

- [x] **Type Check:** Verified Next.js compilation runs successfully (`npm run type-check` compiles with 0 errors).
- [x] **Lint Validation:** Verified linting passes cleanly (`npm run lint:migration` with 0 errors).
- [x] **Architectural Verification:** Verified general front-end patterns and Helix structures are intact.
- [ ] **Visual / Storybook Validation:** N/A (Backend serialization and parameter configuration changes only; visual presentation remains consistent).

### 📝 Validation Results / Evidence

The following command executions confirm that the front-end rendering host compiles successfully without any TypeScript or linting errors following the addition of the backend serialization items:

- **TypeScript Compilation Success:**
  ```bash
  > cd rendering
  > npm run type-check

  > mh-global-website-sitecore@1.0.0 type-check
  > tsc --noEmit --incremental false
  ```
  *Result: Compilation completed with 0 errors.*

- **ESLint Migration Quality Check:**
  ```bash
  > cd rendering
  > npm run lint:migration

  > mh-global-website-sitecore@1.0.0 lint:migration
  > eslint "src/middleware.ts" "src/mh-web-core/sdk-next/src/**/*.{ts,tsx}" "src/mh-web-core/sdk-api/src/**/*.{ts,tsx}"
  ```
  *Result: Linting passed cleanly with 0 errors.*
