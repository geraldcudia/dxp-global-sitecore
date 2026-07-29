# DEV-search-language-header: Add x-language Header from Locale to Search API Requests

This ticket tracks the addition of the `x-language` header to the `/destination-search` and `/explore-sections` API request headers, passing the language/locale resolved from the current routing path or client fallback.

## Implementation Details

1. **Jotai Search State (`search-state.ts`):**
   - Added a robust `resolveLocale(explicitLocale?: string): string` utility to dynamically extract the locale:
     - Prioritizes explicitly passed `locale` parameter.
     - Attempts to extract the locale from the current path segments (`window.location.pathname`).
     - Falls back to `document.documentElement.lang` if available.
     - Defaults to `"en"`.
   - Updated `loadSearchExploreAtom` to accept an optional `locale` argument.
   - Configured `getSearchExploreSections` to pass `"x-language"` with the resolved locale in headers options.

2. **Destination Step Component (`DestinationStep.tsx`):**
   - Imported `useParams` from `next/navigation` to resolve the current path locale dynamically from the Next.js routing parameters.
   - Imported `resolveLocale` from `./search-state` to map language values properly.
   - Updated the `loadSearchExplore` effect to pass the extracted path `locale` parameter into `loadSearchExplore(locale)`.
   - Configured `getDestinationSearch` in the input debounce fetch effect to pass `"x-language"` inside request headers resolved via `resolveLocale(locale)`.

## Verification Results

- Run `npm run type-check`: Passed.
- Run `npm run lint:migration`: Passed.
- Run `npm run lint`: Passed with 0 errors.
