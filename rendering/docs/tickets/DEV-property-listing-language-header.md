# DEV-property-listing-language-header: Add x-language Header from Locale to Property Listing State

This ticket tracks the addition of the `x-language` header to the property listing BFF search API request headers, passing the language/locale resolved from the current routing path or environment fallback.

## Implementation Details

1. **Input Interface Expansion (`property-listing-state.ts`):**
   - Added `locale` optionally to `LoadPropertyListingInput`.

2. **Locale Resolution & Path Parsing Fallback (`property-listing-state.ts`):**
   - Added robust client-side locale resolution within `loadPropertyListingAtom` when `window` is defined:
     - Attempts to extract the locale from the 2nd path segment (e.g., `/[site]/[locale]/property-listing`) using `SITE_LOCALE_SEGMENT_PATTERN`.
     - Falls back to the 1st path segment if the site prefix is omitted (e.g., `/[locale]/property-listing`).
     - Falls back to `document.documentElement.lang` if available.
     - Falls back to `"en"` as a final fallback.
   - Appended `:locale` to the `requestKey` to ensure safe, localized request caching and invalidation if the user switches languages.

3. **Request Header Injection (`property-listing-state.ts`):**
   - Configured `getPropertyListSearch` options to pass the `"x-language"` header along with `"x-currency"`.

4. **Route Sync Integration (`PropertyListingRouteSync.tsx`):**
   - Imported `useParams` from `next/navigation` to resolve the `locale` parameter from the routing context.
   - Passed the extracted `locale` into `loadListing({ locale })` inside `PropertyListingRouteSyncInner` on route parameters update.

## Verification Results

- Run `npm run type-check`: Passed.
- Run `npm run lint`: Passed.
