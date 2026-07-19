# Dashboard Integration

Use this guide when working on pages under `/dashboard/*`.

## Core Pattern

Dashboard work usually has two layers:

1. A Sitecore rendering wrapper in `rendering/src/components/MHDashboard/*`
2. A page-specific UI implementation in `rendering/src/app/[site]/[locale]/dashboard/_components/*`

Typical flow:

1. Find the real Sitecore rendering in `rendering/src/components/MHDashboard/*`
2. Check whether a page-specific draft/temp UI already exists in `rendering/src/app/[site]/[locale]/dashboard/_components/*`
3. Move the real UI into the page-specific component if needed
4. Make the Sitecore rendering file a thin wrapper that renders the page-specific component
5. If the section has a temporary debug panel entry, disable it once the Sitecore rendering is integrated

## Wrapper vs UI Ownership

- `rendering/src/components/MHDashboard/*`: Sitecore-facing wrapper and field mapping
- `rendering/src/app/[site]/[locale]/dashboard/_components/*`: dashboard page UI, view logic, section-specific layout

The Sitecore rendering should stay thin. Put real layout/UI complexity in the page-specific component unless the rendering is intentionally standalone.

## Data Strategy

Before writing UI, check whether the section already has dashboard API/state support.

If API/state exists:

- Read from the existing `useDashboard...State()` hook
- Keep API parsing and state hydration in the dashboard state layer
- Do not replace real state with hardcoded mock data

If API/state does not exist yet:

- Build the UI with local mock data in the page-specific component
- Keep the Sitecore wrapper ready so the section can be switched to real data later
- Document in code comments or follow-up notes that the section is still mock-data backed

## Debug Overlay

The temporary dashboard debug UI lives in:

- `rendering/src/app/[site]/[locale]/dashboard/_components/DashboardApiDebugPanel.tsx`

When a dashboard section is properly integrated into a Sitecore component, update that file so the section no longer renders the temporary debug overlay.

## Do Not Assume Code-Owned Pages

Dashboard pages are usually Sitecore-owned pages using shared layout and placeholders.

If a dashboard route looks empty, verify first:

1. Is the Sitecore rendering already mapped in `rendering/.sitecore/component-map*.ts`?
2. Has the Sitecore page actually placed that rendering into the route?
3. Does the component render correctly in `components-list`?

Do not create a new page route in code unless the route is explicitly intended to be code-owned.

