# Agent Architecture Known Debt

This file records current policy exceptions used by `npm run agent:verify:architecture`.

The goal is to prevent new drift without pretending the current migration baseline is already clean. Remove entries as the related code is refactored.

## Direct Generated API Type Imports

These files currently import generated API types from runtime-facing layers. Prefer adapter/domain types from `sdk-api` for new work.

- `src/mh-web-core/ui-kit/src/api/generated/default/default.ts`
- `src/mh-web-core/ui-kit/src/api/generated/models/index.ts`
- `src/app/[site]/[locale]/property-listing/_state/property-listing-state.ts`

## Cleanup Direction

- Move generated response shapes behind `sdk-api` adapter exports.
- Use UI/domain types at UI kit boundaries.
- Remove compatibility exports from `ui-kit/src/api/generated/*` when no consumers remain.

