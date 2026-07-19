# DEV-Figma-BookingSummary-Alignment

## Change Summary
Aligned the layout of the atom `BookingSummary` component (`rendering/src/mh-web-core/ui-kit/src/components/atoms/BookingSummary/booking-summary.tsx`) to match the Design Calibration Figma design node (`40000396-28638`) exactly.

## Details of Changes
- **Image Display:** Resolved the issue where the resort preview image was hidden inside the layout.
- **Heights & Constraints:** Removed fixed-height bounds on the component shell and individual elements, leveraging explicit modern CSS layout styles (`aspect-[16/9]` for image element, explicit flex gap constraints, margin, and padding values instead).
- **Styling Specs (Figma Match):**
  - **Component Background:** `#e2daca`
  - **Gaps:** `gap-6` (24px) spacing for the component-level elements.
  - **Title / Hotel Name:** Heading H3 style with `text-[40px] md:text-[72px]`, line height `leading-[36px] md:leading-[64px]`, primary dark text `#13213c`, tracking `tracking-[0px]`, and uppercase styling.
  - **Grid Row labels (Check-In, Check-Out, Rooms, Payment terms):** Tracking set to `tracking-[1.6px]` uppercase, font weight set to medium (`font-medium`) with `#13213c` color.
  - **Grid Row Values:** Font bold, text color `#13213c`, description labels set to regular font weight, text color `#323d5e`, text size `text-sm`.
  - **Action Button (Edit):** Set to text color `#13213c` uppercase tracking `tracking-[1.4px]`, underline offset `underline-offset-[6px]`, explicit uppercase medium text.

## Verification
- Run `npm run type-check` to confirm build passes successfully.
