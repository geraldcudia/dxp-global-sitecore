# MHGDEP-766: Redesign Card Key Points

## Summary / Scope

- **Ticket Link:** `https://minorgroup.atlassian.net/browse/MHGDEP-766`
- **Figma Desktop Web Link:** `https://www.figma.com/design/vERAdOLYJQxvTpoWtF1g5w/Design-Drops?node-id=1260-959&m=dev`
- **Figma Mobile Web Link:** `https://www.figma.com/design/vERAdOLYJQxvTpoWtF1g5w/Design-Drops?node-id=1268-7346&m=dev`

### Core Objectives

- **Visual Alignment:** Build the "Card Key Points" component to match the Figma design as pixel-perfect as possible, for both desktop and mobile web.
- **Generic & Reusable:** Design the component to be as generic as possible — each column should be able to hold either text or image content, not hardcoded to a single fixed layout.
- **Responsive Experience:** Desktop layout is 3 columns; mobile stacks into a single vertical column.
- **Component Reuse:** Reuse existing components wherever possible — do not introduce new components for this work.
- **Robust Verification:** Deliver a Storybook playground and unit tests for the component.

---

## Technical Details & Architecture

### Component Location & Stack

- **Directory:** Place the component inside `rendering/src/mh-web-core/ui-kit/src/components/atoms`.
- **Stack:** Built with Next.js and Tailwind.

> **Interim styling note:** The current design system is still the old one and will be replaced soon. For now, Tailwind values can be hardcoded (e.g. `text-[24px]`) instead of using DS tokens. Hardcoding now will actually make it easier to swap in the new DS tokens later, compared to trying to map onto the current (soon-to-be-replaced) DS.

### Layout Structure

- **Desktop:** 3 columns, laid out side by side.
- **Mobile:** Columns stack into a single vertical column (Column 1 → Column 2 → Column 3, top to bottom).
- Each column should be able to hold either text or image content, keeping the component flexible/generic rather than hardcoded to one content type per column.

### Column Content (per current Figma spec)

- **Column 1 — static:** Header, title, subtitle, stacked vertically.
- **Column 2 — interactive:** Header, title, description, stacked vertically, plus 1 clickable button that acts as a **link** (`href`, provided via props).
- **Column 3 — static:** Portrait image, with a **fallback/placeholder** shown when no image is provided via props.

> Note: while this specific instance follows the content structure above, the underlying component API should stay generic enough to support text-only or image-only columns in other use cases, per the "generic as possible" requirement. Any column rendering an image should support the same fallback/placeholder behavior when no image value is supplied.

### Props / Sitecore (CMS) Integration

- All content values (headers, titles, subtitles, descriptions, button label, button `href`, image src/alt) are provided as props sourced from Sitecore — no hardcoded copy or links in the component itself.
- Every prop with visual dependency (especially images) must have a sensible **fallback value** so the component renders gracefully in preview/editing mode or when a field is empty in Sitecore.
- **Breakpoint:** Follow the breakpoint(s) as defined in the Figma properties/variants (desktop 3-column vs. mobile stacked) rather than assuming the standard `md` cutoff — confirm exact value against the Figma frame during implementation.

---

## Component Implementation & File Changes

### 📂 Files to Add

- `rendering/src/mh-web-core/ui-kit/src/components/atoms/CardKeyPoints/CardKeyPoints.tsx`: Core presentational component.
- `rendering/src/mh-web-core/ui-kit/src/components/atoms/CardKeyPoints/CardKeyPoints.stories.tsx`: Storybook stories covering desktop/mobile layouts, column content variants (text-only, image-only, mixed), and the image fallback state.
- `rendering/src/mh-web-core/ui-kit/src/components/atoms/CardKeyPoints/CardKeyPoints.test.tsx`: Unit tests covering rendering paths, responsive stacking, the Column 2 button link (`href`), and the image fallback/placeholder when no image prop is supplied.
- `rendering/src/mh-web-core/ui-kit/src/components/atoms/CardKeyPoints/index.ts`: Package entrypoint.
- `rendering/src/mh-web-core/ui-kit/src/components/atoms/index.ts`: Export the new component and its props shape.

> Component name: `CardKeyPoints` (confirmed).

---

## Verification & Testing

### 🧪 Local Quality Checklist

- [ ] **Type Check:** `npm run type-check` compiles the component with 0 errors.
- [ ] **Lint Validation:** `npx eslint src/mh-web-core/ui-kit/src/components/atoms/CardKeyPoints --quiet` with 0 errors.
- [ ] **Architectural Verification:** `npm run agent:verify:architecture` and `npm run agent:verify:component-behavior` pass with 0 failures.
- [ ] **Visual / Storybook Validation:** Component renders cleanly and matches Figma spec (desktop 3-column and mobile stacked) in Storybook.
- [ ] **Unit Testing Suite (Jest):** Tests cover column rendering (text/image), responsive stacking per Figma breakpoints, the Column 2 button link, and the image fallback/placeholder behavior.
