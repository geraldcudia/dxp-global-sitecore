# DEV-560 Icon

## Scope

Remove all existing icons, replace collection with the one in the figma: 
@https://www.figma.com/design/aTZrVcKNBAsEbhJWPWsIbY/Design-Direction?node-id=154-7192&m=dev

Make icons compatible for any size, and show the collection in `icons.stories.tsx`.

## Technical Decisions

1. **Design System Alignment**: Sourced the exact SVG paths for all 8 core icons directly from the Figma design space (64pt, 48pt, 40pt, 24pt):
   - `close`
   - `language`
   - `notification`
   - `profile`
   - `search`
   - `share`
   - `success`
   - `star`
2. **Pruning Existing Icons**: Removed all deprecated raw SVG icons and categories from `src/mh-web-core/ui-kit/src/assets/icons/raw` to prevent code pollution and align strictly with the requested new Figma collection.
3. **Restricting Icon Categories**: Simplified `iconCategories` in `scripts/icon-pipeline.config.mjs` to only include the `"generals"` category.
4. **Sizing and Scalability (Compatibility for Any Size)**:
   - Configured SVGR to use `icon: true` (compiling `width="1em" height="1em"` on the outer `<svg>`), meaning they scale naturally with the container's font-size or respect custom width/height props.
   - Preserved `viewBox="0 0 24 24"` across all SVG definitions so the vector artwork remains sharp and non-pixelated at any custom size.
5. **Color Customization**:
   - Mapped all path colors (`#13213C` / `#13213c`) to `currentColor` inside our SVGs and via `replaceAttrValues` in `scripts/generate-icons.mjs` so they can be easily recolored using standard CSS/Tailwind utilities.
6. **Storybook Integration**:
   - Updated `icons.stories.tsx` to showcase the new collection and altered the default select lookup icon from the deleted `"info-square"` to `"profile"`.
7. **Refactoring Direct Relative Imports**:
   - Refactored components (`EventsCraftedForYouCarousel` and `RedemptionConfirmDeliveryInformation`) that had hardcoded dependencies on deleted relative icons, replacing them with self-contained inline SVG structures.

## File List

### Files Created
- `src/mh-web-core/ui-kit/src/assets/icons/raw/generals/close.svg`
- `src/mh-web-core/ui-kit/src/assets/icons/raw/generals/language.svg`
- `src/mh-web-core/ui-kit/src/assets/icons/raw/generals/notification.svg`
- `src/mh-web-core/ui-kit/src/assets/icons/raw/generals/profile.svg`
- `src/mh-web-core/ui-kit/src/assets/icons/raw/generals/search.svg`
- `src/mh-web-core/ui-kit/src/assets/icons/raw/generals/share.svg`
- `src/mh-web-core/ui-kit/src/assets/icons/raw/generals/success.svg`
- `src/mh-web-core/ui-kit/src/assets/icons/raw/generals/star.svg`

### Files Updated
- `scripts/icon-pipeline.config.mjs` (Restricted categories list to `["generals"]`)
- `scripts/generate-icons.mjs` (Added color map replacement rules for `#13213C`/`#13213c` to `currentColor`)
- `src/mh-web-core/ui-kit/src/assets/icons/icons.stories.tsx` (Showcased new collection and updated LookupByName args)
- `src/mh-web-core/ui-kit/src/components/sections/EventsCraftedForYouCarousel/EventsCraftedForYouCarousel.tsx` (Replaced relative imports of Chevron icons with inline custom SVGs)
- `src/mh-web-core/ui-kit/src/components/sections/RedemptionConfirmDeliveryInformation/RedemptionConfirmDeliveryInformation.tsx` (Replaced relative import of `Edit_03Icon` with a self-contained inline pencil SVG)

### Files Regenerated
- `src/mh-web-core/ui-kit/src/assets/icons/registry.generated.ts`
- `src/mh-web-core/ui-kit/src/assets/icons/generated/*`

## Verification Performed

### Commands Run & Results:
1. **Regenerate Icon Assets**:
   ```bash
   npm run icons:generate
   ```
   *Result*: Successfully parsed raw SVGs and created the 8 high-performance icon components and refreshed index/registry definitions.
2. **TypeScript Compilation Checks**:
   ```bash
   npm run type-check
   ```
   *Result*: Successfully passed without any compilation errors in the rendering codebase (Exit Code: 0).
3. **Migration-specific Linting Checks**:
   ```bash
   npm run lint:migration
   ```
   *Result*: Passed with zero errors and no code structure warnings.
4. **Boundary Checks**:
   ```bash
   npm run ui-kit:boundary:verify
   ```
   *Result*: Boundary checks verified successfully.
5. **Agent Document Drift Validation**:
   ```bash
   npm run agent:verify:docs
   ```
   *Result*: Docs drift checks passed successfully.
