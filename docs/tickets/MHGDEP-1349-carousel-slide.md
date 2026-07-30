# MHGDEP-1349: Carousel Slide Field Casing Alignment

## Summary / Scope

- **Ticket Link:** `https://minorgroup.atlassian.net/browse/MHGDEP-1349`
- **Figma Link:** `N/A`

### Core Objectives

- **Fix Field Casing Mappings:** Align the Carousel item fields in the Next.js frontend with the casing of fields returned by the Sitecore Layout Service (converting camelCase fields to PascalCase).
- **Correct Type Safety Definitions:** Update TypeScript interfaces in `Carousel.types.ts` to match the corrected capitalized fields, ensuring strict type-checking compiles without errors.
- **Ensure Inline Editing and Content Rendering:** Restore full rendering of Carousel images, links, descriptions, ratings, pricing, and titles in both standard rendering and Sitecore Pages/Experience Editor editing mode.

---

## Technical Details & Architecture

### Component & State Management

- **PascalCase Casing Adjustment:** The `Carousel` component (`Carousel.tsx`) maps serialized Sitecore child items (`resultsList`) into flat `CarouselItem` objects. The JSS Layout Service output provides these dynamic properties using capitalized PascalCase naming conventions (e.g., `Title`, `Image`, `Link`, etc.) instead of camelCase (e.g., `title`, `image`, `link`, etc.).
- **Type Safety Interface (`CarouselItemField`):** The `CarouselItemField` interface inside `Carousel.types.ts` was refactored. Standard Sitecore JSS field definitions were updated to use capitalized keys (e.g., `Title`, `Image`, `Link`, etc.) to align directly with the API output structure and provide design-time validation.

### Authentication & Preview Behaviour

- **Preview Support:** The `Carousel` component utilizes Sitecore JSS React components (such as `<Text />`, `<Image />`, and `<Link />`) for standard field editing wrappers. Correcting the property paths ensures that Sitecore editing mode wrappers (e.g., `<Text field={item.Title?.jsonValue} />`) receive valid field payloads, preventing empty or broken input elements in the experience editor.
- **Route / RBAC Policy:** Public / Static-Public layout. This presentation component is rendered on public-facing detail and content pages and does not require active session/RBAC validation wrappers.

---

## Component Implementation & File Changes

### 📂 Modified Workspace Files

- **Next.js Carousel Frontend Component**
  - `rendering/src/components/carousel/Carousel.tsx`: Refactored dynamic mapping logic and Experience Editor input fallback sections to reference capitalized properties (`Title`, `Image`, `Link`, `Eyebrow`, `BadgeLabel`, `Price`, `Currency`, `PriceLabelPrefix`, `PriceLabelSuffix`, `Rating`, `Tag`, `Description`) instead of the incorrect lowercase/camelCase paths.
  - `rendering/src/components/carousel/Carousel.types.ts`: Aligned typing mappings in the `CarouselItemField` interface structure to use PascalCase keys to support compiler validation and prevent build errors.

---

## Verification & Testing

### 🧪 Local Quality Checklist

- [x] **Type Check:** Verified Next.js compilation runs successfully (`npm run type-check` compiles with 0 errors).
- [x] **Lint Validation:** Verified linting passes cleanly (`npm run lint` or `npm run lint:migration` with 0 errors).
- [x] **Architectural Verification:** Ran and validated architecture rules (`npm run agent:verify` passed successfully with 0 failures).
- [x] **Visual / Storybook Validation:** Verified components render cleanly and match specs in Storybook/isolated environment.
