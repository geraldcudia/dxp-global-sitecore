# DEV-property-filter-atom: Stateless Property Filter Atomic Component

This ticket tracks the creation of the stateless `PropertyFilter` component inside the atomic component folder (`atoms/PropertyFilter`), ensuring exact alignment with both desktop and mobile viewports in Figma.

## Figma Designs Referenced
- **Web Design Link:** [Designs For Approval - Node 1005:28717](https://www.figma.com/design/t2mN5yhNFCyT7jsR5FLOsi/Designs-For-Approval?node-id=1005-28717&m=dev)
- **Mobile Design Link:** [Designs For Approval - Node 1114:29388](https://www.figma.com/design/t2mN5yhNFCyT7jsR5FLOsi/Designs-For-Approval?node-id=1114-29388&m=dev)

## Implementation Details
1. **Stateless Component Design:**
   - Designed a fully controlled, stateless component (`PropertyFilterProps`) inside `rendering/src/mh-web-core/ui-kit/src/components/atoms/PropertyFilter/property-filter.tsx`.
   - Included precise callbacks for interactive elements (`onFiltersClick`, `onViewModeChange`, `onSortClick`, and `onStayTypeChange`).

2. **Integration of `SearchStayType` Chips:**
   - Directly called the existing UI Kit component `SearchStayType` to render selected filter pills.
   - Configured it exactly as requested: `showSelectedOnly={true}` and `variant="light"`.
   - Refactored `search-stay-type.tsx` to conditionally render the title/label wrapper only when a label string is explicitly provided. This prevents empty header height shifts or spaces when called as a stateless chip list.

3. **Responsive Visual Matching:**
   - **Desktop Viewport:** Renders the "Filters" button, selected chips, and view switch toggle inline in a single header row. It displays the results count and a detailed sort button ("Sort by: best match") below the line.
   - **Mobile Viewport:** Wraps "Filters" and the view switch toggle inline on Row 1, with selected chips scrolling horizontally on Row 2 underneath. The results count and a simplified sort button ("Sort") render on Row 3 below the divider.

4. **Self-Contained Inline SVG Icons:**
   - Includes beautifully precise inline SVG paths matching the Figma mockups for `FilterIcon`, `ListIcon`, `MapIcon`, and `ChevronDownIcon`.

## Verification & Build Compliance
- Verified TypeScript compilation using `npm run type-check`.
- Ran ESLint linter with `npm run lint`.
- Validated all architectural, structural, and test contracts using the project validation suite (`npm run agent:verify`).
