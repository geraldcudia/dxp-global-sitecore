# DEV-CLEANUP-ui-kit-unused-layers: UI Kit Unused Layers Cleanup

## Overview
Remove the deprecated `sections` and `ui` folders under the internal `ui-kit` package of the monolith front-end. These directories represent older, unused visual layouts that have been replaced by the structured Helix layers (`atoms`, `layout`, and `molecules`). This change prunes the build path and removes obsolete code files, reducing total asset and bundle complexity.

## Changes Completed

### 1. Deleted Obsolete Component Folders
- Removed `rendering/src/mh-web-core/ui-kit/src/components/sections/` entirely.
- Removed `rendering/src/mh-web-core/ui-kit/src/components/ui/` entirely.

### 2. UI Kit index exports updated
- Updated `rendering/src/mh-web-core/ui-kit/src/index.ts` to remove the exports of the deleted `sections` and `ui` directories.

### 3. Cleanup of Draft Pages and Dev Routes
- Cleaned up obsolete draft components in `dashboard/_components/` and `point-redemption/_components/`.
- Cleaned up Next.js catchall router (`[[...path]]/page.tsx`) to remove deprecated routes and draft components.
- Removed deprecated preview paths from the `/dev/landing` page index.

### 4. SDK Next Provider Optimization
- Refactored `provider.tsx` and `provider-client.tsx` under `sdk-next` to remove dependencies on `UserProvider` and `useUserOptional`.

### 5. Config Pruning
- Pruned `package.json` scripts (`lint:migration`, `test:phase10`) of all targets referencing the deleted folders.

## Verification
- Verified code compilation via `npm run type-check`.
- Verified architectural alignment.
