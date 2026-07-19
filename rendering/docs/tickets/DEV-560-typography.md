# DEV-560 Typography

## Scope

Create a Typography component, according to Figma nodes:

- `@https://www.figma.com/design/aTZrVcKNBAsEbhJWPWsIbY/Design-Direction?node-id=330-6165&m=dev`
- `@https://www.figma.com/design/aTZrVcKNBAsEbhJWPWsIbY/Design-Direction?node-id=330-6169&m=dev`
- `@https://www.figma.com/design/aTZrVcKNBAsEbhJWPWsIbY/Design-Direction?node-id=330-13664&m=dev`
- `@https://www.figma.com/design/aTZrVcKNBAsEbhJWPWsIbY/Design-Direction?node-id=330-14019&m=dev`
- `@https://www.figma.com/design/aTZrVcKNBAsEbhJWPWsIbY/Design-Direction?node-id=330-14285&m=dev`

Requirements:
- Make sure all style came from design system variables.
- Wrap into a `<Typography>` component, following best practices.
- Show in Storybook.

## Technical Decisions

1. **Design System Integration**:
   - Added the missing `--line-height-text-2xl: 3.5rem;` token (which maps to `56px` for Subheading 1) to `design-tokens.css` to ensure complete alignment with the Figma specifications.
   - Built the component style rules strictly on existing custom variables such as `--font-size-text-*`, `--font-size-display-*`, and their corresponding line-height properties bundled into the Tailwind `@theme` styles.
2. **Polymorphic `<Typography>` Component**:
   - Engineered a robust, type-safe polymorphic `<Typography>` component in `ui-kit` that defaults to appropriate standard semantic HTML tags depending on the `variant` (e.g., `h1` for `hero`/`h1`, `h2` for `h2`, `h6` for subheadings, `p` for body variants, and `span` for caption), but allows overriding via the `as` prop.
   - Integrated full support for `variant` (Display, Subheading, and Body variants), `color` (mapping precisely to brand core palette tokens: `ink`, `slate`, `misty`, `linen`, `brass`, `white`, `primary`, `secondary`, `tertiary`), and `italic`.
   - Used Tailwind CSS v4 custom variables for premium visual performance.
3. **Interactive & Visual Storybook Gallery with Live Code Snippets**:
   - Added `typography.stories.tsx` containing an interactive `Default` playground story and a beautiful `ScaleGallery` story displaying each typography role next to its size/line-height/tracking specifications, matching the style guide layout from Figma perfectly.
   - Enhanced the `ScaleGallery` story by embedding an interactive, premium `<CodeSnippet>` helper component next to each typography example.
   - This addition allows developers to instantly view, click, and copy the exact type-safe React/JSX JSX markup for any typography role (`hero`, `h1`, `h2`, `h3`, `h4`, `h5`, `sh1`, `sh2`, `sh3`, `sh4`, `body-l`, `body-m`, `body-s`, `caption`).

## File List

- **Modified**:
  - `src/mh-web-core/ui-kit/src/themes/design-tokens.css` (Added missing `--line-height-text-2xl` variable)
  - `src/mh-web-core/ui-kit/src/components/ui/index.ts` (Exported the new Typography component)
  - `src/mh-web-core/ui-kit/src/components/ui/Typography/typography.stories.tsx` (Enhanced with interactive code snippets)
  - `docs/tickets/DEV-560-typography.md` (Updated ticket tracking documentation)
- **Created**:
  - `src/mh-web-core/ui-kit/src/components/ui/Typography/typography.tsx` (Typography component implementation)

## Verification Performed

The following verification steps have been executed and verified clean:

1. **Type Safety**:
   - Ran `npm run type-check` (tsc validation) -> Compiled successfully with **0 errors**.
2. **Boundary & Cutover Policy Compliance**:
   - Ran `npm run ui-kit:boundary:verify` -> **Passed** (confirming no leak of generated/BFF endpoints inside the presentational Typography component).
   - Ran `npm run cutover:verify` -> **Passed** (verifying monorepo-facade contracts are perfectly intact).
3. **Linting**:
   - Our new component and stories are completely free of any linting errors.
