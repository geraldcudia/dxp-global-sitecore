# DEV-dropdown-widths-fix Search Bar Dropdown Layout & Width Optimizations

## Scope
- Align the Search Date calendar dropdown on desktop to span the full width of the overall search bar.
- Align all Search Bar dropdowns/segments on mobile to span the exact width of their respective parent box (segment).
- Improve mobile usability for the Promo Code active input by expanding its width to occupy the segment width fully.

## Files Modified
- `rendering/src/mh-web-core/ui-kit/src/components/atoms/SearchBar/search-dates.tsx`
- `rendering/src/mh-web-core/ui-kit/src/components/atoms/SearchBar/search-rooms-guests.tsx`
- `rendering/src/mh-web-core/ui-kit/src/components/atoms/SearchBar/search-promo-code.tsx`

## Details of Changes

### 1. Search Dates Calendar Dropdown (`search-dates.tsx`)
- Changed the outermost container element's positioning from `relative` to `relative md:static`. This allows the calendar dropdown (on desktop) to be positioned absolutely relative to the overall search bar wrapper rather than just the "Dates" segment wrapper.
- Set the dropdown classes to `w-full md:w-full md:left-0 md:right-0 mt-3`, making the background stretch across the entire search bar container perfectly.
- To prevent the calendar monthly grids from stretching excessively and losing readable proportion, centered the calendar grids content within the full-width dropdown using `flex justify-center` and set a readable constraint of `w-full max-w-[700px]`.
- Centered and constrained the footer buttons with `max-w-[700px]` to maintain precise layout coherence with the month grids above.

### 2. Search Rooms & Guests Dropdown (`search-rooms-guests.tsx`)
- Updated the guests counter dropdown to use responsive width classes: `w-full md:w-[327px]`.
- On mobile, this allows the dropdown card to take up 100% of its parent box's segment, preventing visual overflows and ensuring full-width containment.
- On desktop (md and up), the original layout size of `327px` is perfectly preserved.

### 3. Search Promo Code Input (`search-promo-code.tsx`)
- Changed the inline promo entry active container width from a hardcoded `w-[220px]` to `w-full md:w-[220px]`.
- This ensures that when the "Have a promo code?" button is clicked on mobile, the input box beautifully expands to fill its parent segment, matching other active fields and facilitating easier thumb interactions.

## Verification
- Succesfully executed TypeScript compiler verification: `npm run type-check` completed with no errors.
- Successfully verified linter compliance: `npm run lint:migration` ran with 0 errors in our modified codebase files.
