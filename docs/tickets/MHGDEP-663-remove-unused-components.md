# MHGDEP-663: Clean Up and Remove Unused Components

## Summary / Scope

- **Ticket Link:** `https://minorgroup.atlassian.net/browse/MHGDEP-663`
- **Figma Link:** `N/A`

### Core Objectives

- Identify and permanently remove unused legacy components (including `YourStay` and old booking card structures) to reduce technical debt and keep the Next.js bundle footprint lean.
- Prune corresponding Sitecore Helix serialization items (renderings, placeholder settings, and templates) under `src/feature/` and `src/project/` to prevent ghost components on the authoring page canvas.
- Remove deprecated development routes, stories, mock files, and references related to the deleted elements.
- Re-generate and verify the Sitecore component map and import registry files to ensure the application compiles cleanly without orphaned imports.

---

## Technical Details & Architecture

### Component & State Management

- **Modular Cleanup**: Removed the presentational React components, Storybook files, and local types under `rendering/src/mh-web-core/ui-kit/src/components/sections/YourStay` and related folders.
- **Component Registry**: Cleaned up dynamic component registrations under `rendering/.sitecore/component-map.ts` and `import-map.client.ts` by removing mappings to deleted components, preventing dead-code imports from landing in bundles.

### Authentication & Preview Behaviour

- **Preview Support**: No new unauthenticated previews were required since these components are completely removed. Skeletons for existing booking and confirmation widgets have been kept intact to guarantee smooth loading within Sitecore Pages.
- **Route / RBAC Policy**: Monitored and verified that route-auth-policy files (`route-auth-policy.ts`) remain fully clean and do not references any of the deprecated, deleted items.

---

## Component Implementation & File Changes

### 📂 Modified Workspace Files

- **Unused Component Removal (Next.js)**
  - `rendering/src/mh-web-core/ui-kit/src/components/sections/YourStay/`: *Deleted all files inside to prune the unused YourStay visual component.*
  - `rendering/src/app/[site]/[locale]/dev/your-stay/`: *Deleted the developer page route used to test the YourStay component.*
  - `rendering/src/mh-web-core/ui-kit/src/components/ui/BookingCard/`: *Deleted legacy booking card files.*

- **Sitecore Helix Serialization Cleanup**
  - `src/feature/MH.PlaceHolderSettings/items/placeholderSettingsFeature/MH/Booking/Your Stay.yml`: *Removed unused placeholder definitions for YourStay.*
  - `src/project/Mh/items/renderingsMh/mh/old header.yml`: *Cleaned up legacy headers from serialized Sitecore renderings.*

- **Component Map Re-generation**
  - `rendering/.sitecore/component-map.ts`: *Re-generated map file excluding all removed components to keep client and server bundles lean.*
  - `rendering/.sitecore/component-map.client.ts`: *Re-generated the client-side component maps.*

---

## Verification & Testing

### 🧪 Local Quality Checklist

- [x] **Type Check:** Verified Next.js compilation runs successfully (`npm run type-check` compiles with 0 errors).
- [x] **Lint Validation:** Verified linting passes cleanly (`npm run lint:migration` with 0 errors).
- [x] **Architectural Verification:** Ran and validated architecture rules (`npm run agent:verify` passed successfully with 0 failures).

### 📝 Validation Results / Evidence

The Next.js compiler completed with zero errors and no unhandled imports were detected after re-generating the serialization maps:

```bash
> tsc --noEmit --incremental false
# Output: (Clean exit with 0 errors)
```

The migration linting suite also verified that there are no remaining dead references or lint errors:
```bash
> eslint "src/app/api/auth/**/*.ts" ...
# Output: (0 errors found)
```
