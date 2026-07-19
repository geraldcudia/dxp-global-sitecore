# DEV-searchbar-modal-theme: Search Bar Modal Pop-up Styling and Figma Realization

This ticket tracks the styling updates for the Search Bar Modal Pop-up on mobile and desktop viewports, ensuring precise visual matching with the Figma design for both Light and Dark modes.

## Figma Designs Referenced
- **Figma Design Link:** [Designs For Approval - Node 1114:29521](https://www.figma.com/design/t2mN5yhNFCyT7jsR5FLOsi/Designs-For-Approval?node-id=1114-29521&m=dev)

## Requirements & Implementation
1. **Responsive Modal Layout:**
   - Updated the `Modal` overlay component (`modal.tsx`) to support a clean full-screen rendering on mobile (removing default top margins/padding) while keeping desktop overlay padding intact.
   - Refactored `search-bar.tsx` to handle distinct layout behaviors for desktop and mobile inside the Modal.

2. **Mobile Modal Stacked Card (Summary State):**
   - Implemented the exact Figma-designed stacked summary card (`SearchResult-G`) displaying **DESTINATION**, **DATES**, and **ROOMS & GUESTS** rows in a single beautiful container with divider lines.
   - Provided seamless transitions: tapping on a segment focuses its edit view/suggestions directly within the modal. Tapping the "Back" button returns users to the clean stacked summary state.

3. **Stay-Type Filter Integration:**
   - Synchronized the `SearchStayType` filter component to render perfectly inside the modal directly matching the light or dark theme variant of the parent.

4. **Figma exact colors for Light & Dark Modes:**
   - **Light Mode (`variant === 'light'`):** Modal backdrop uses a solid light gray background (`#f5f5f5`), dark navy typography (`#13213c`), white stacked summary card, and a primary dark navy "UPDATE" button.
   - **Dark Mode (`variant === 'dark'`):** Modal backdrop uses solid dark navy (`#13213c`), white typography, white stacked summary card, and an inverted white "UPDATE" button with dark navy text.

## Verification & Build Compliance
- Verified TypeScript compilation using `npm run type-check`.
- Ran general lint checking with `npm run lint`.
- Validated all architectural and structural constraints using `npm run agent:verify`.
