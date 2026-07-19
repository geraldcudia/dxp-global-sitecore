# Dashboard Sections

This file tracks the current dashboard section implementation pattern.

## Route Family

Primary dashboard routes are under:

- `/dashboard/overview`
- `/dashboard/booking`
- `/dashboard/inbox`
- `/dashboard/wishlist`
- `/dashboard/points`
- `/dashboard/financials`
- `/dashboard/documents`
- `/dashboard/referral`
- `/dashboard/settings`

Aliases and route resolution are handled in:

- `rendering/src/app/[site]/[locale]/dashboard/_state/dashboard-flow.config.ts`

## Current Section Notes

This list should be updated when a section changes from mock UI to real state.

- `settings`: Sitecore wrapper + page UI integrated with dashboard state
- `wishlist`: Sitecore wrapper + page UI integrated with dashboard state
- `inbox`: Sitecore wrapper + page UI integrated with dashboard state
- `documents`: Sitecore wrapper + page UI integrated with dashboard state
- `financials`: Sitecore wrapper + page UI currently mock/local-data backed unless a dedicated financials API/state layer is added later

For any new section:

1. Check whether a dedicated `useDashboard...State()` hook already exists
2. If not, do not invent one inside the page component
3. Prefer a mock-backed UI with a thin Sitecore wrapper until backend/state support exists

## Common Verification Route

Before relying on the Sitecore page itself, verify the rendering at:

- `/components-list/<section-slug>`

This is the fastest way to confirm the rendering wrapper and UI work in isolation.
