# Ticket: DEV-mobile-header-fullscreen-modal - Mobile Header Layout & Fullscreen Navigation Modal

## Problem Statement
The mobile header layout was not matching the Figma designs exactly. On mobile view:
- The header should show exactly two items: the Logo (left) and the Hamburger Menu (right), in a `justify-between` layout.
- Clicking the hamburger menu button should trigger a beautiful, pixel-perfect, fullscreen navigation modal with support for member-login and guest states, navigation links, utilities (with interactive native selector overlays), and authentication actions.

## Solution Implemented
1. **Responsive Header Separator:** Split the top row in `Header.tsx` into a responsive desktop row (`hidden md:flex`) and a mobile-specific row (`flex md:hidden`).
2. **Mobile Header Layout:** Designed the mobile-specific top row to enforce a clean `justify-between` layout. It contains ONLY the logo on the left and the hamburger menu on the right.
3. **Figma-Accurate Hamburger Icon:** Aligned hamburger lines to the right (`items-end`) and updated their widths to match Figma specifications:
   - Line 1 (Top): `36px`
   - Line 2 (Middle): `22px`
   - Line 3 (Bottom): `28px`
   - Programmed smooth transitions into a uniform `36px` wide "X" shape when open.
4. **Fullscreen Mobile Modal:**
   - Replaced the absolute drawer with a `fixed inset-0 top-[64px] z-50 bg-[#13213c] overflow-y-auto` fullscreen overlay.
   - Added a `useEffect` hook to lock the body scroll (`document.body.style.overflow = "hidden"`) when open, preventing any background scrolling.
   - Kept the header top bar pinned at `fixed z-[60]` with a solid `#13213c` background when open, blending seamlessly with the modal.
   - Handled logo theme inversion to white dynamically when the modal is open.
5. **High-Fidelity Modal Components:**
   - **UserProfile Bar:** Implemented user profile bar with support for guest "My Booking" list-link + right arrow, and member "Hi, [username]" + Member Balance + Metallic Tier Badge with customizable tier letter.
   - **Nav Links:** Rendered the dynamic `navItems` list or defaulted to Figma-spec fallback links with perfect spacing and hover states.
   - **Utilities Section:** Built styled items for Language, Currency, and Help. Interactivity is powered by fully transparent native `<select>` dropdown overlays. Tapping them activates native OS pickers while preserving the pixel-perfect Figma UI.
   - **Auth Actions:** Implemented Figma-spec buttons for "Log in", "sign out", and "Sign up" with matching colors and padding.

## Verification & Impact
- Built and validated TypeScript compilation: Completely error-free type-safety on all new structures.
- Ran eslint audits: Full compliance with zero stylistic, structural, or linting warnings/errors in the modified file.
- Ran full agent verification suite: Passed all route, auth, and architectural verifications successfully.
