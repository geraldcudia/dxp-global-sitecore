# DEV-property-list-search-fetching-twice: Resolve Duplicate Fetching on First Renders

This ticket tracks the resolution of the duplicate API fetching bug for `property-list-search` (and potentially property details) on first render.

## Problem Description
On first load/render of the property listing and property details pages, the application triggers duplicate API requests to their respective search/details endpoints:
- `/v1/properties/property-list-search` is fetched twice.
- `/v1/properties/property-detail-search` (or details equivalent) is also affected by nested providers.

This is caused by a collision in state providers between `Providers.tsx` (the global page layout wrapper) and the individual Sitecore rendering components (`PropertyListing.tsx` and `PropertyDetail.tsx`):
1. **Global Provider Setup:** `Providers.tsx` dynamically detects the path and wraps the page in `PropertyListingStateProvider` / `PropertyDetailsStateProvider` and mounts `PropertyListingRouteSync` / `PropertyDetailsRouteSync`.
2. **Local Component Fallback:** The components themselves (`PropertyListing.tsx` and `PropertyDetail.tsx`) wrap their content in `<PropertyListingStateProvider>` and `<PropertyDetailsStateProvider>` again inside their `Default` export to ensure they work when placed on other pages or rendered in isolated contexts (Experience Editor, Storybook, preview mode, etc.).
3. **Double Nesting and Separate Stores:** This double nesting creates two separate Jotai stores via `createStore()` inside the providers. The nested provider overrides the outer provider, making the outer store completely unused.
4. **Double Mounting of RouteSync:** Because of this nesting, both the outer `RouteSync` and the inner `RouteSync` mount and run their effects, triggering two duplicate API calls.

## Solution Strategy
To fix this duplicate fetching cleanly, we make the component-level fallback providers conditional on client-side path detection:
1. Detect whether the current page is the official listing/details page by checking the pathname via Next.js `usePathname()`.
2. If the current pathname matches the official path (i.e., `/property-listing` or `/property-details` flow), we skip rendering the duplicate local fallback `<PropertyListingStateProvider>` / `<PropertyDetailsStateProvider>` and `<PropertyListingRouteSync>` / `<PropertyDetailsRouteSync>`.
3. If not (e.g., inside Experience Editor, Storybook, other pages), we fall back to rendering them locally so the component remains fully self-contained and functional.

This ensures:
- Only ONE store is created on the main listing and details pages.
- Only ONE `RouteSync` component is mounted and executed.
- Duplicate API fetches are completely eliminated on first load, cutting API traffic and render overhead.

## Verification & Build Compliance
- **Type Checking:** Verified complete TypeScript compilation with zero errors via `npm run type-check`.
- **Architectural Check:** Executed `node scripts/verify-agent-architecture.mjs` (Passed successfully).
- **Component Behavior Check:** Executed `node scripts/verify-component-behavior-registry.mjs` (Passed successfully).
- **Unit Testing:** Ran route authorization and policy unit tests via `npx tsx --test "src/lib/webview/*.test.ts"`. All 16 unit tests passed successfully with zero failures.
- **Linting:** Verified ESLint rules across migration scopes via `npm run lint:migration` (Passed with 0 warnings/errors).

