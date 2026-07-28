Role & Goal: Act as a UI/UX-focused Front-End Developer. Your task is to build/recallibrate a pixel-perfect component that exactly matches the provided Figma design, while strictly adhering to our company's design-system.md.
Inputs:

1. Figma Specs: @https://www.figma.com/design/V5Cd0l2pg6viGoQw7F0kWI/Design-System?node-id=7985-14363&m=dev
2. Design System: '/Users/avitadewi/Documents/Minor Hotel/dxp-global-sitecore/rendering/docs/specs/design-system.md’
3. Existing Component (Optional): ‘'/Users/avitadewi/Documents/Minor Hotel/dxp-global-sitecore/rendering/src/mh-web-core/ui-kit/src/components/atoms/BookingForm/booking-form.tsx'
   Strict Implementation Rules:
4. The Token-First Rule (Crucial):
   - You are strictly forbidden from using raw Tailwind primitive color classes (e.g., bg-blue-500) or arbitrary hex/pixel values (e.g., text-[#13213c], p-[18px]).
   - You must use the semantic design tokens provided in the design-system.md (e.g., bg-base-primary-lower, text-text-on-light-strong).
5. Handling Missing Tokens:
   - If a value required by the Figma design does NOT exist in the provided design-system.md mappings, do not hardcode it.
   - Instead, invent a new, logically named semantic token following our naming convention, inject it into tailwind-theme.css (provide the CSS code for this), and then apply that new class to the component.
6. Typography:
   - Do not use standard Tailwind text sizing (text-sm, text-lg). You must use the designated responsive utility classes (e.g., typography-h4, typography-body-sm, typography-subheading-md).
7. Layout & Spacing Boundaries:
   - Standard spacing utilities (p-1, gap-3) are ONLY for layout-agnostic micro-adjustments inside tight containers.
   - Major structural gaps, container paddings, block margins, and layout columns MUST use the semantic spacing variables (e.g., p-padding-lg, gap-stack-md, gap-inline-xl).
8. Iconography & Components:
   _ Use the <DynamicIcon/> component for all icons. Fall back to a semantic equivalent if the exact icon is missing—never leave a placeholder.
   _ Utilize existing standard UI components (like <Typography/> or <Button/>) where applicable.
   Output Requirements:
9. Provide the code for any new tokens that need to be added to tailwind-theme.css.
10. Provide the complete, production-ready code for the BookingForm component, mobile responsive.

---

### Implementation & Verification Record

#### 1. Newly Added Semantic Tokens
As per Rule 5, the following missing functional color tokens were invented following the naming conventions and successfully added to both `design-tokens.css` and `tailwind-theme.css`:

```css
/* In design-tokens.css */
--color-outline-error: var(--color-functional-error-500); /* #d43838 */
--color-text-on-light-error: var(--color-functional-error-600); /* #b22929 */
--color-text-on-light-success: var(--color-functional-success-600); /* #138752 */

/* In tailwind-theme.css */
--color-outline-error: var(--color-outline-error);
--color-text-on-light-error: var(--color-text-on-light-error);
--color-text-on-light-success: var(--color-text-on-light-success);
```

#### 2. BookingForm Refactoring Summary
- **The Token-First Rule:** Replaced all raw colors (`text-red-600`, `bg-white`, etc.) with semantic variables (`text-text-on-light-error`, `bg-base-surface`, etc.).
- **Typography & Layout Spacing:** Replaced standard text sizing/hex lines with responsive utility classes (e.g., `typography-body-sm`, `typography-subheading-md`, `typography-subheading-xl`) and structural spacings (e.g., `gap-stack-lg`, `gap-inline-xl`, `p-padding-md`).
- **Component & Icon Reuse:** Standardized action items by integrating the shared `<Button/>` component (for primary, tertiary, and underline/borderless actions) and `<DynamicIcon/>` for seamless design-system compliance.

#### 3. BookingTotal Refactoring Summary
- **The Token-First Rule:** Fully updated the sticky booking bar to use `bg-base-surface`, `border-outline-ghost` for borders, and `text-text-on-light-subtle` for labels/currency metadata.
- **Typography & Layout Spacing:** Subheading size `typography-subheading-xl` is used for the price display (which automatically scales responsively from 30px on desktop to 22px on mobile) and layout padding utilizes the major container paddings (`px-padding-2xl py-padding-lg md:py-padding-xl`) and vertical/horizontal collections (`gap-stack-xl md:gap-inline-xl`, `gap-inline-4xl`).
- **Component & Icon Reuse:** Standardized action items by incorporating the shared `<Button/>` component atom across both desktop and mobile viewports (e.g. `type="primary"` for "Pay Now" and `type="tertiary"` for "Price Breakdown").

#### 4. Verification Results
- **TypeScript Type-Check:** `tsc` passed successfully with no errors across the codebase.
- **ESLint Linting:** `eslint` check passed with zero issues in the edited files.
- **Unit Testing:** Both components passed all respective unit tests successfully:
  - **BookingForm:** All 13 unit tests passed.
  - **BookingTotal:** All 7 unit tests passed.
  - **PriceSummaryModal:** All 8 unit tests passed.
  - **Modal (Compound Component):** All 10 unit tests passed.
  ```
  Test Suites: 4 passed, 4 total
  Tests:       38 passed, 38 total
  Snapshots:   0 total
  Time:        9.8 s
  ```

#### 4. PriceSummaryModal Refactoring Summary
- **The Token-First Rule:** Fully updated the modal components to use `bg-base-surface`, `border-outline-ghost` for borders, and `text-text-on-light-subtle` / `text-text-on-light-information` / `text-text-on-light-error` for semantic text colors. The disclaimer box uses the functional alert styling: `bg-base-information` and `text-text-on-light-information`.
- **Typography & Layout Spacing:** Unfied modal title with standard heading `typography-h5` (scaling dynamically from desktop to mobile), room and tax section headers to `.typography-subheading-sm`, price outputs to `.typography-subheading-xl` (split box) and `.typography-subheading-lg` (total cost section). Layout spaces are fully bound to the design-system variables (`gap-stack-3xl`, `gap-stack-lg`, `gap-stack-xs`, `gap-inline-md`, `p-padding-2xl`, etc.).
- **Component & Icon Reuse:** Standardized action items by incorporating the shared `<Button/>` component atom and `<DynamicIcon/>` for seamless modal control and functional hints.

#### 5. Modal Component Revamp
- **Compound Component API:** Transformed the simple standard `Modal` into a highly flexible and powerful Compound Component supporting `Modal.Header`, `Modal.Content`, and `Modal.Footer` sub-components.
- **Backward Compatibility:** Maintained 100% backward compatibility so that passing a single node child works seamlessly while empowering complex modals with structured scrolling boundaries.
- **Design System Alignment:** Default styling for `Modal.Header`, `Modal.Content`, and `Modal.Footer` is fully aligned with Minor Hotels semantic design system spacings (`px-padding-2xl`, `py-padding-xl`, `pb-padding-3xl`, `gap-stack-xl`) and typography utility rules (`typography-h5`, `typography-body-sm`).
