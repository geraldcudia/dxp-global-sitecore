# MHGDEP-764: Redesign Global Footer

## Summary / Scope

- **Ticket Link:** `https://minorgroup.atlassian.net/browse/MHGDEP-764`
- **Figma Desktop Web Link:** `https://www.figma.com/design/vERAdOLYJQxvTpoWtF1g5w/Design-Drops?node-id=1260-962&m=dev`
- **Figma Mobile Web Link:** `https://www.figma.com/design/vERAdOLYJQxvTpoWtF1g5w/Design-Drops?node-id=1268-7349&m=dev`

### Core Objectives

- **Visual Alignment:** Build the global `Footer` component to match the Figma design as pixel-perfect as possible, for both desktop and mobile web. All sections, columns, links, and interactive elements should follow the Figma spec exactly rather than a fixed assumption — refer to the Figma frames above for the authoritative content structure.
- **Responsive Experience:** Desktop layout per Figma; on mobile, all sections stack vertically into a single column.
- **CMS-Driven Content:** All footer content (links, labels, columns, social icons, etc.) is sourced from Sitecore — no hardcoded copy in the component.
- **Robust Verification:** Deliver a Storybook playground and unit tests for the component.

---

## Technical Details & Architecture

### Component Location & Stack

- **Directory:** Place the component inside `rendering/src/mh-web-core/ui-kit/src/components/atoms`.
- **Stack:** Built with Next.js and Tailwind.

> **Interim styling note:** The current design system is still the old one and will be replaced soon. For now, Tailwind values can be hardcoded (e.g. `text-[24px]`) instead of using DS tokens. Hardcoding now will actually make it easier to swap in the new DS tokens later, compared to trying to map onto the current (soon-to-be-replaced) DS.

### Layout Structure

- **Desktop:** Follow the Figma desktop frame exactly (columns, sections, and any interactive elements such as links, social icons, or forms should mirror the Figma spec 1:1).
- **Mobile:** All sections stack vertically into a single column, per the Figma mobile frame.
- Exact content structure (number of columns, presence of newsletter/social/language selector, etc.) should be pulled directly from the Figma frames rather than assumed — refer to the linked designs during implementation.

### Props / Sitecore (CMS) Integration

- All footer content (column headers, link labels, `href`s, social icons, any form copy, legal/copyright text, etc.) is provided as props sourced from Sitecore — no hardcoded copy or links in the component itself.
- **Fallback values:** follow whatever fallback is defined within `rendering/src/components/footer/Footer.tsx` (the parent integration file), rather than being sourced externally or redefined in the atom. Every prop with a visual dependency must have a sensible fallback so the component renders gracefully in preview/editing mode or when a field is empty in Sitecore.
- **Icon fallback:** uses the project's `DynamicIcon` component. Fallback icon name: `TBC` — to confirm.
- The component should stay generic enough to render whatever section/column structure Sitecore provides, rather than being hardcoded to a fixed number of columns.

---

## Component Implementation & File Changes

### 📂 Files to Add

- `rendering/src/mh-web-core/ui-kit/src/components/atoms/Footer/Footer.tsx`: Core presentational component.
- `rendering/src/mh-web-core/ui-kit/src/components/atoms/Footer/Footer.stories.tsx`: Storybook stories covering desktop layout and mobile stacked layout, plus content variants driven by mock Sitecore data.
- `rendering/src/mh-web-core/ui-kit/src/components/atoms/Footer/Footer.test.tsx`: Unit tests covering rendering paths, responsive stacking, and any interactive elements per Figma (links, social icons, forms, etc.).
- `rendering/src/mh-web-core/ui-kit/src/components/atoms/Footer/index.ts`: Package entrypoint.
- `rendering/src/mh-web-core/ui-kit/src/components/atoms/index.ts`: Export the new `Footer` component and its props shape.

### 🔗 Integration

- Parent integration file: `rendering/src/components/footer/Footer.tsx`.
- This file should consume the new `Footer` component from `rendering/src/mh-web-core/ui-kit/src/components/atoms/Footer/Footer.tsx`, mapping Sitecore field data to the component's props.

---

## Open Questions / To Clarify

- Exact section/column breakdown, and presence of elements like newsletter signup, social icon links, or language selector — to be confirmed against the Figma frames during implementation.
- Any specific breakpoint for the desktop → mobile stacking transition, or should it follow the Figma-defined breakpoint properties?
- Component name confirmation: `Footer` (assumed, please confirm if a different name is preferred).

---

## Verification & Testing

### 🧪 Local Quality Checklist

- [ ] **Type Check:** `npm run type-check` compiles the component with 0 errors.
- [ ] **Lint Validation:** `npx eslint src/mh-web-core/ui-kit/src/components/atoms/Footer --quiet` with 0 errors.
- [ ] **Architectural Verification:** `npm run agent:verify:architecture` and `npm run agent:verify:component-behavior` pass with 0 failures.
- [ ] **Visual / Storybook Validation:** Component renders cleanly and matches Figma spec (desktop and mobile stacked) in Storybook.
- [ ] **Unit Testing Suite (Jest):** Tests cover section/column rendering, responsive stacking, and any interactive elements defined in Figma.
