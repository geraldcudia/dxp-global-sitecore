# MHGDEP-599 Search Panel Component

## Scope
- Implement a stateful, interactive, and modern Search Panel / Booking Bar component matching the high-fidelity Figma designs.
- Support two visual theme variants dynamically determined by Sitecore rendering parameters:
  - **Dark Theme (Figma node `1046:14763`):** Semi-transparent dark background (`backdrop-blur bg-[rgba(14,25,52,0.3)]`), white text, and a white primary button with blue text.
  - **Light Theme (Figma node `1046:14806`):** Solid white background (`backdrop-blur bg-white`), dark ink text (`text-[#0e1934]`), and a dark blue primary button with white text.
- Build complete state management for all input sections to ensure a rich, "alive" user experience:
  - **Destination Select:** Klik-to-open dropdown with popular destinations.
  - **Check-in & Check-out:** Interactive calendar date selectors with dynamic night-count calculation.
  - **Rooms & Guests:** Stateful counter dropdown for Rooms, Adults, and Children with active value formatting.
  - **Promo Code Toggle:** Stateful accordion link that slides open an input field.
- Ensure fully responsive styling (sleek horizontal grid on desktop, folding into a cohesive grid/stack on tablets and mobile screens).
- Follow all Helix and Sitecore JSS/Next.js standards, utilizing dynamic rendering parameters (`Theme` and `CSSStyles`).- Update the `SearchPanel` component to make all its Sitecore text fields inline editable when in Sitecore Experience Editor / Editing mode.
- Ensure that the fields render edit frames correctly even when their values are empty or undefined, allowing content authors to easily input new values.
- Maintain beautiful, clean design fallbacks for non-editing mode.

### 1. Unified JSS Page Context
- Integrated the `ComponentProps` type from `lib/component-props` so that the component receives full rendering and page properties.
- Used the `useSitecore` JSS/Next.js hook to reliably retrieve the `sitecorePage` context.
- Extracted `isEditing` safely as `sitecorePage?.mode?.isEditing ?? false` at the very top of the component to obey the React Rules of Hooks.

### 2. Smart Inline Edit Fallback Helpers
- Updated the `renderTextField` helper to render the JSS `<Text>` component whenever in Experience Editor (`isEditing` is true) OR when the field has a valid non-empty string value. This ensures Sitecore's inline edit wrappers are fully generated for authors even for empty fields, while displaying the designed static fallback text when not editing.
- Optimized the `DestinationPlaceholder` inline rendering structure. It dynamically displays the editable JSS `<Text>` component when in Experience Editor, the active selected popular destination (if any) when in normal mode, or falls back gracefully to `"Where would you like to go?"` if the field value is empty.

## Verification
1. Open a page containing the `SearchPanel` component in Sitecore Experience Editor (Editing mode).
2. Verify that all of the following labels display inline edit frames:
   - Destination Label (above input selector)
   - Destination Placeholder
   - Check-in & Check-out Label (above dates)
   - Rooms & Guests Label (above counters)
   - Promo Code Link Label ("Have a promo code?")
   - Search Button Label ("Find Hotels")
3. Verify that editing any of these fields inline updates the component text correctly.
4. Verify that in preview or production mode, when fields are empty, they render their default fallback strings cleanly.

## Figma References
- **Dark Theme Variant:** https://www.figma.com/design/aTZrVcKNBAsEbhJWPWsIbY/Design-Presentations?node-id=1046-14763
- **Light Theme Variant:** https://www.figma.com/design/aTZrVcKNBAsEbhJWPWsIbY/Design-Presentations?node-id=1046-14806
