# Ticket: DEV-mobile-searchbar-summary - Mobile Search Bar Summary Update

## Problem Statement
The Mobile Search Bar Summary (rendered when not sticky or when collapsed on mobile devices) was not matching the Figma specification exactly. 
- It was showing a double line comprising the current destination (or placeholder) along with a summary text of the dates/rooms and an "Update" button.
- According to the Figma specification (https://www.figma.com/design/vERAdOLYJQxvTpoWtF1g5w/Design-Drops?node-id=137-7387&m=dev), it must only show the "SearchDestination" block in a pixel-perfect container, rendering the location pin icon on the left, a "DESTINATION" label above, and the placeholder/destination value below. Clicking anywhere on this box triggers the full-screen modal.

## Solution Implemented
1. **Figma-Accurate Layout & Spacing:** Updated the mobile summary container (`flex md:hidden`) to use a gap of `16px`, standard padding `px-[24px] py-[16px]`, and cursor/selection styles matching Figma.
2. **Replaced Summary Text & Update Button:** Removed the "Update" button and the secondary summary text row (`getMobileSummaryText()`) entirely in favor of the clean single-field representation.
3. **High-Fidelity Destination Representation:**
   - **Icon:** Implemented the exact `marker-pin-01` dynamic icon with size-6 (`size-6`) on the left, styled to seamlessly match the active theme (white for dark variant and dark blue `#13213c` for light variant).
   - **Label:** Rendered the UPPERCASE `destinationLabel` (defaulting to `"DESTINATION"`) at font size 16px, uppercase tracking (`tracking-[1.6px]`), and line-height `24px` with subtle `opacity-60`.
   - **Value / Placeholder:** Rendered the dynamic `destination` value (defaulting to `destinationPlaceholder` or `"Where to next?"`) in font size 22px with `leading-[30px]`, tracking style, and truncation handling (`truncate w-full`) to prevent wrapping.
4. **Interactive Modal Handlers:** Maintained the wrapping `div`'s click behavior `onClick={() => setIsModalOpen(true)}` to ensure that clicking anywhere inside the mobile summary box seamlessly pops up the search modal overlay.

## Verification & Impact
- **Types and Compilation:** Verified using TypeScript compilation (`npm run type-check`). Output is 100% clean with zero errors.
- **Lint Audit Compliance:** Audited via ESLint rules (`npm run lint:migration`). Verified zero errors or warnings in the modified file.
