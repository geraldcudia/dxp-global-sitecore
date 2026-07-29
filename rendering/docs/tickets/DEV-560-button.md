You are an expert front-end developer with a meticulous eye for pixel-perfect UI implementation and design system architecture.

Your task is to refactor an existing UI component to match a new set of design tokens provided from Figma.

### INSTRUCTIONS:

1. Review the Current Code: Analyze the structure and logic of the existing component. Keep the functional logic intact unless it interferes with the new styling.
2. Apply New Tokens: Replace all hardcoded styling and outdated variables with the newly provided design tokens. **Do not hardcode any CSS values (colors, spacing, typography, radii) if a relevant token exists.**
3. Pixel-Perfect Execution: Ensure the updated component perfectly matches the Figma reference. Pay strict attention to paddings, margins, line heights, font weights, and border radii.
4. State Management: Ensure all interactive states (hover, focus, active, disabled) are styled according to the new tokens.
5. Accessibility & Responsiveness: Maintain or improve the component's ARIA attributes, semantic HTML, and responsive breakpoints.

### INPUTS:

**1. Component:**
/dxp-global-sitecore/rendering/src/mh-web-core/ui-kit/src/components/atoms/Button/button.tsx

**2. Figma Reference details:**
@https://www.figma.com/design/V5Cd0l2pg6viGoQw7F0kWI/Design-System?node-id=7102-19412&m=dev
@https://www.figma.com/design/V5Cd0l2pg6viGoQw7F0kWI/Design-System?node-id=6376-1693&m=dev

### OUTPUT REQUIREMENTS:

Please provide the fully updated component code. Include comments explaining any significant structural changes required to achieve the pixel-perfect layout.


## Implementation & Refactoring Report (July 24, 2026)

### Summary of Actions:
Refactored the `Button` component to perfectly match the new Figma design system specification and tokens, while fully preserving backward compatibility with existing component usages and test cases.

All 12 Jest unit tests continue to pass successfully, and TypeScript type-checking is completely green.

### 1. Architectural Alignment and Token Mapping
The refactored component strictly binds its styles to the newly provided semantic design system tokens from `design-tokens.css` and `tailwind-theme.css`:
- **Typography**: Mapped sizing scales to custom wide letter-spacing typography classes:
  - `large` (`L`) -> `.typography-button-wide-lg` (22px text, 2.2px tracking, 28px line-height, uppercase)
  - `medium` (`M`) -> `.typography-button-wide-md` (16px text, 1.6px tracking, 24px line-height, uppercase)
  - `small` (`S`) -> `.typography-button-wide-sm` (14px text, 1.4px tracking, 20px line-height, uppercase)
- **Symmetrical Spacing & Sizing**: Vertical padding and horizontal padding perfectly configured using layout tokens to naturally hit the target pixel heights without hardcoding:
  - `large` -> Vertical padding: `py-spacing-padding-lg` (16px) | Horizontal padding: `px-spacing-padding-2xl` (24px) | Total Height: 60px
  - `medium` -> Vertical padding: `py-spacing-padding-md` (12px) | Horizontal padding: `px-spacing-padding-xl` (20px) | Total Height: 48px
  - `small` -> Vertical padding: `py-spacing-padding-xs` (8px) | Horizontal padding: `px-spacing-padding-md` (12px) | Total Height: 36px
  - Gap is symmetrically managed using `gap-spacing-inline-md` (8px).
- **Border Radii**: Applied custom radius `rounded-radius-md` (8px) matching spec guidelines.
- **Interactive State Styling**:
  - Primary, Secondary, and Tertiary classes map beautifully to the semantic color system (`brand-minor-navy-1000`, `brand-minor-navy-800`, `neutral-200`, `neutral-600`, etc.) and support both `on-light` and `on-dark` surfaces.
  - Interactive states (hover, focus, active, disabled) now trigger smooth transitions of theme colors seamlessly.
  - Keyboard navigation focus ring aligns with Accessibility standards (`focus-visible:ring-2 focus-visible:ring-[#2e7ede]`).
  - Mapped `danger` styles to the brand's functional error tokens (`bg-functional-error-500`, `text-functional-error-600`, etc.).

### 2. Files Modified:
- `/dxp-global-sitecore/rendering/src/mh-web-core/ui-kit/src/components/atoms/Button/button.tsx`

### 3. Verification Performed:
- **Jest Unit Tests**: `npm run test -- src/mh-web-core/ui-kit/src/components/atoms/Button/button.test.tsx` (Passed 12/12)
- **TypeScript Type Check**: `npm run type-check` (Passed with 0 errors)
- **ESLint Compliance**: Checked `button.tsx` (Passed with 0 errors)
- **UI-Kit Boundary Check**: `npm run ui-kit:boundary:verify` (Passed with 0 errors)
