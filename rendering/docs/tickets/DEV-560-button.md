# DEV-560 Button

## Scope

- add trailing and leading icon example in stories according to figma: 
@https://www.figma.com/design/aTZrVcKNBAsEbhJWPWsIbY/Design-Direction?node-id=535-4638&m=dev
- make button support trailing and leading icon

## Technical Decisions

1. **Button API Extension**: Extended `ButtonProps` and the `Button` component inside `src/mh-web-core/ui-kit/src/components/ui/Button/button.tsx` to support `leadingIcon` and `trailingIcon` props directly as React nodes.
2. **Backward Compatibility**: Mapped `leadingIcon` as a primary fallback for `prefix`, and `trailingIcon` as a primary fallback for `suffix`. This ensures complete backward compatibility with existing components using prefix/suffix while introducing a highly readable and intuitive API for leading and trailing icons.
3. **SVG Alignment**: Designed a reusable, scalable inline `ChevronRight` solid triangle icon matching the exact vector measurements from Figma (solid triangle of aspect-ratio width 8 and height 16 with custom `currentColor` fill mapping).
4. **Figma Component Matrix**: Added `LeadingIcon` and `TrailingIcon` stories to `button.stories.tsx` to demonstrate independent prop usage. Added a robust `IconMatrix` story displaying the complete Figma matrix layout of different button types (Primary, Secondary, Text Link) across variants (Text Only, Trailing Icon, Leading Icon, and Disabled state) to match Figma spec.

## File List

### Files Updated
- `src/mh-web-core/ui-kit/src/components/ui/Button/button.tsx` (Added prop declarations and internal mappings for `leadingIcon` and `trailingIcon`)
- `src/mh-web-core/ui-kit/src/components/ui/Button/button.stories.tsx` (Declared argTypes, created stories for `LeadingIcon`, `TrailingIcon`, and defined the multi-row `IconMatrix` according to the Figma specification)

## Verification Performed

### Commands Run & Results:
1. **TypeScript Type Safety Check**:
   ```bash
   npm run type-check
   ```
   *Result*: Successfully passed without any type compile errors (Exit Code: 0).
2. **Migration-specific Linting Checks**:
   ```bash
   npm run lint:migration
   ```
   *Result*: Passed with zero errors and only pre-existing project warnings (Exit Code: 0).
3. **Boundary Check Verification**:
   ```bash
   npm run ui-kit:boundary:verify
   ```
   *Result*: Successfully passed, verifying zero leaky generated BFF APIs inside our UI-kit layer (Exit Code: 0).
4. **Facade and Cutover Policy Validation**:
   ```bash
   npm run cutover:verify
   ```
   *Result*: Successfully passed, verifying monorepo aliases and export contracts are fully intact (Exit Code: 0).
