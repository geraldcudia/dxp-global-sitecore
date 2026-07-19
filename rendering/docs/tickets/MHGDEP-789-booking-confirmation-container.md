# [BookingConfirmationContainer] Component Implementation (Figma MCP)

## Objective

Build the `BookingConfirmationContainer` component, composed of the following child sections in this exact order:

1. `BookingConfirmationBanner`
2. `BookingConfirmationSummary`
3. `BookingConfirmationPaymentSummary`
4. `BookingConfirmationLoyaltySummary`

Also produce a `mock-data.json` for the container. Follow the Figma design referenced below exactly, including all alignment and spacing rules.

If any card, image, or icon referenced in Figma is missing from the codebase:

- First check how other existing containers handle missing images/icons (fallback pattern, empty state, conditional render, etc.) and reuse that pattern.
- If no existing fallback pattern applies, do not invent one — leave a note for the developer in **Developer Notes** instead.

---

# Figma

- Figma Link: https://www.figma.com/design/So0nWnnDqIiwBm6rl4UFMn/Design-Calibration?node-id=40000714-55463&m=dev
- Node ID: 40000714-55463
- Variants/States available in Figma: None documented — confirm with design before assuming a single default state. If Figma exposes additional states (e.g. loading, error, empty booking) not listed here, flag it in **Developer Notes** rather than guessing.

---

# Working Process

1. Inspect Figma via Figma MCP (never screenshots).
2. **Audit all existing components** in `ui-kit/src/components/atoms` (and `molecules`/`organisms` if relevant) — check whether a component with similar behavior/markup/styling already exists.
3. If a similar component exists: **reuse/extend it**, don't build from scratch. Priority order: reuse directly → extend via props → compose existing components → only build a new component if nothing matches at all.
4. Cross-check against the existing Design System / UI Kit — reuse tokens, utilities, hooks, and patterns wherever possible.
5. Check icon availability in `DynamicIcon`.
6. Implement the component following the Component Architecture & Naming Convention below.
7. Build a complete Storybook implementation (docs + controls + mock data).
8. Self-review using the **Final Validation** checklist.

---

# Scope

**In scope:**

- `BookingConfirmationContainer` molecule that composes and orders the four child sections listed in Objective.
- `BookingConfirmationBanner`, `BookingConfirmationSummary`, `BookingConfirmationPaymentSummary`, and `BookingConfirmationLoyaltySummary` — either as standalone atoms/molecules reused by the container, or as sub-components colocated with the container if they are not reusable elsewhere. Decide based on the "Reuse first" rule in Component Architecture.
- Type definitions, mock data, and Storybook stories for the container and each child section.
- Handling of missing/empty images, icons, and data per section (per **Error Handling** and **Empty States**).
- Responsive behavior matching Figma Auto Layout across all breakpoints defined in the frame.

**Out of scope:**

- Any data-fetching, API integration, or Sitecore field-mapping implementation beyond documenting the expected shape (the component only consumes normalized props).
- Payment processing logic, loyalty points calculation logic, or any business logic — this component is purely presentational.
- Booking flow navigation/routing (e.g., what happens after confirmation) unless explicitly shown as an in-component interactive element in Figma.
- Any component or section not present in the referenced Figma node.

---

# Project Analysis

- Framework: **Next.js** (App Router)
- Styling: **Tailwind CSS**
- UI Kit path: `DDSEA-MH-POC/rendering/src/mh-web-core/ui-kit/src/components`
- **All existing components live at:**
  ```
  DDSEA-MH-POC/rendering/src/mh-web-core/ui-kit/src/components/atoms
  ```
  This folder must be scanned/inspected before implementation begins.
- Check whether a similar component (or shared behavior/hook/util) already exists before creating a new one — avoid duplication.
- If a component with similar functionality but different visuals/props is found: **reuse the existing behavior** (logic, hooks, util functions) and only adjust the markup/styling to match Figma — don't rewrite logic that already exists.
- If a new component genuinely must be created, note in **Developer Notes** why the existing component couldn't be reused/extended.

---

# Component Location

Create the component under:

```
DDSEA-MH-POC/rendering/src/mh-web-core/ui-kit/src/components/molecules/BookingConfirmationContainer
```

Do NOT import or reference anything from `/ui`.

The `/ui` folder is deprecated and will be removed.

---

# Technology

- **Next.js** — React Server Component by default. Add `"use client"` **only** if the component needs interactivity (event handlers, hooks like `useState`/`useEffect`). Since the target is a stateless presentational component, default to Server Component unless there's a clear reason not to.
- **TypeScript** — strict typing, no `any`.
- **Tailwind CSS** — utility-first, reuse tokens from `tailwind.config`.
- **DynamicIcon** — the only way icons are rendered.

---

# Component Architecture

- The component must be **stateless** (presentational) — it does not fetch its own data; data comes in via props.
- Separate concerns:
  - `ComponentName.tsx` → markup & styling
  - `ComponentName.types.ts` → interfaces & types
  - Complex logic (if any) → extracted into a custom hook, not inlined in JSX.
- Use **named exports** for the component (not default export), to stay consistent with the barrel file (`index.ts`).
- Composition over configuration: if a variant is complex, split it into smaller sub-components instead of one component with heavy conditional rendering.
- **Reuse first**: before writing new logic/hooks/utils, check whether something already exists in `atoms` (or shared UI Kit utils/hooks) that can be used directly or extended. Duplicating existing logic will not pass code review.
- The four child sections should each be independently renderable (i.e., the container should not break if one section's data is missing — see **Error Handling**).

---

# Component API Design

- Props interface is named `[ComponentName]Props`.
- Props must be explicit and minimal — avoid `[key: string]: any`.
- Use union/literal types for variants, not free-form `string`.

```ts
interface ComponentNameProps {
  variant?: "default" | "secondary";
  // ...
}
```

- Optional props get a clear default value (via destructuring defaults, not `defaultProps`).

---

# Data Model

Confirm exact field names/types against Figma content and the Sitecore field mapper once available; the shape below is a starting point based on typical booking-confirmation content and must be validated during Figma inspection.

```ts
interface BookingConfirmationContainerFields {
  banner: BookingConfirmationBannerFields;
  summary: BookingConfirmationSummaryFields;
  paymentSummary: BookingConfirmationPaymentSummaryFields;
  loyaltySummary?: BookingConfirmationLoyaltySummaryFields; // optional if loyalty is not always applicable
}

interface BookingConfirmationBannerFields {
  status: "success" | "pending" | "failed";
  title: string;
  description?: string;
  icon?: string; // DynamicIcon name
}

interface BookingConfirmationSummaryFields {
  bookingReference: string;
  propertyName: string;
  propertyImage?: { src: string; alt: string };
  checkInDate: string;
  checkOutDate: string;
  roomType: string;
  guestCount: number;
  nightsCount: number;
}

interface BookingConfirmationPaymentSummaryFields {
  currency: string;
  subtotal: number;
  taxesAndFees?: number;
  discount?: number;
  totalAmount: number;
  paymentMethod?: string;
}

interface BookingConfirmationLoyaltySummaryFields {
  programName: string;
  pointsEarned: number;
  currentTier?: string;
  icon?: string; // DynamicIcon name
}
```

---

# Sitecore Integration

- Follow the field-mapping pattern already used by other components in the UI Kit (JSS field types: `Text`, `RichText`, `Image`, `Link`, etc.).
- The component should have no knowledge of Sitecore API details — it receives already-normalized data via props/mapper.
- Each child section's fields should map to the corresponding JSS field type:
  - `title`, `description`, `bookingReference`, `propertyName`, `roomType`, `paymentMethod`, `programName`, `currentTier` → `Text`
  - `propertyImage` → `Image`
  - Numeric fields (`guestCount`, `nightsCount`, `subtotal`, `taxesAndFees`, `discount`, `totalAmount`, `pointsEarned`) → plain normalized numbers, not raw Sitecore field wrappers.
- Document the expected field shape (above) in Storybook, including which fields are optional and why.

---

# Figma Inspection

Use Figma MCP.

Inspect:

- typography
- spacing
- auto layout
- constraints
- effects
- shadows
- colors
- border radius
- icons
- assets

Never rely on screenshots.

---

# Pixel Perfect

Match Figma exactly.

Requirements:

- spacing
- sizing
- typography
- colors
- shadows
- radius
- alignment

Target:

1–2px tolerance.

---

# Styling

Use Tailwind CSS.

Reuse existing tokens where possible.

**Rules:**

- Avoid arbitrary values (`w-[123px]`) unless there is truly no matching token — if unavoidable, note it in **Developer Notes**.
- Use `cn()` / `clsx` for conditional className, not manual template strings.
- Class ordering follows the project convention (if `prettier-plugin-tailwindcss` is set up, let it auto-sort).
- Avoid inline styles (`style={{}}`) except for dynamic values that genuinely cannot be expressed as a Tailwind class (e.g. a dynamic width coming from data).

---

# Assets

Export assets directly from Figma.

Maintain:

- dimensions
- aspect ratio
- quality

Use `next/image` for all image assets (not a plain `<img>`), unless there's a specific technical reason not to.

---

# Icons

Render only through DynamicIcon.

If an icon cannot be exported or is missing:

Stop.

List all missing icons.

Do not substitute placeholder icons.

---

# Responsiveness

Respect Figma Auto Layout.

Prevent:

- layout shifts
- overflow
- stretched markers

Use Tailwind responsive prefixes (`sm:`, `md:`, `lg:`, etc.) matching the breakpoints in Figma — don't assume breakpoints, check the Auto Layout resize behavior defined for each frame size.

---

# Performance

Optimize rendering.

Avoid unnecessary rerenders.

Memoize where appropriate.

- Since the component is stateless and a Server Component by default, most re-render concerns are eliminated automatically.
- If part of it becomes a Client Component, then consider `memo` / `useMemo` / `useCallback` — don't memoize everything by default (over-memoization has its own cost).

---

# Error Handling

- The component must render gracefully even when some props are empty/`undefined` (e.g. missing image → don't crash, show the fallback state from Figma if one exists, or `return null` for that section).
- If `loyaltySummary` is not provided, `BookingConfirmationLoyaltySummary` should not render, and the container layout should collapse gracefully (no leftover gap/spacing).
- If a required field within a section (e.g. `bookingReference`, `totalAmount`) is missing, render the section with the missing field omitted rather than crashing or omitting the whole section, unless Figma defines an explicit empty state for that case.

---

# Empty States

- Confirm with Figma whether each of the four sections has a dedicated empty/fallback state (e.g. no property image, no loyalty program enrolled, zero payment breakdown items).
- If Figma does not define an explicit empty state for a section, default to omitting that section/field per **Error Handling** and document the assumption in **Developer Notes**.
- `BookingConfirmationLoyaltySummary` is the most likely candidate for a true empty state (guest not enrolled in a loyalty program) — verify this specifically during Figma inspection.

---

# Accessibility

- Semantic HTML (`<button>` for actions, `<a>` for navigation, heading level matching the page hierarchy).
- All interactive icons have an `aria-label`.
- Images have descriptive `alt` text (from a Sitecore field, not hardcoded).
- Color contrast & focus states meet WCAG AA at minimum (check the color tokens used).
- All interactive elements are keyboard-navigable.

---

# Storybook

Create a complete Storybook implementation.

Treat Storybook as developer documentation.

Document:

- component purpose
- prop descriptions
- Sitecore integration
- expected data shape
- accessibility
- implementation notes

---

# Storybook Stories

- At least 1 story per variant/state that exists in Figma.
- Include, at minimum: `Default` (all four sections populated), `WithoutLoyaltySummary`, and any missing-image/missing-icon fallback states discovered during implementation.
- Story names are descriptive (`Default`, `WithoutLoyaltySummary`, `WithoutPropertyImage`, etc.) — not `Story1`, `Story2`.

---

# Storybook Controls

- All props exposed via `argTypes` with clear descriptions.
- Use the appropriate `control.type` (`select` for union types, `boolean` for flags, etc.).

---

# Mock Data

- Create separate mock data (`ComponentName.mock.ts`) that represents the real Sitecore data shape — used in both Storybook and unit tests.
- Also produce a standalone `mock-data.json` for the container as specified in Objective, matching the `BookingConfirmationContainerFields` shape above.

---

# Code Quality

Production-ready.

Strong typing.

No duplicated logic.

Reusable.

Readable.

Maintainable.

---

# Naming Convention

## Folder Naming

- Component folder: **kebab-case**, matching the component name.
- Per-component folder structure (co-location pattern):

```
ui-kit/src/components/atoms/product-card/
├── ProductCard.tsx
├── ProductCard.types.ts
├── ProductCard.mock.ts
├── ProductCard.stories.tsx
├── ProductCard.test.tsx
└── index.ts
```

## File Naming

| File           | Convention                              | Example                   |
| -------------- | --------------------------------------- | ------------------------- |
| Component file | PascalCase, matching the component name | `ProductCard.tsx`         |
| Types file     | PascalCase + `.types.ts`                | `ProductCard.types.ts`    |
| Mock data      | PascalCase + `.mock.ts`                 | `ProductCard.mock.ts`     |
| Storybook      | PascalCase + `.stories.tsx`             | `ProductCard.stories.tsx` |
| Test           | PascalCase + `.test.tsx`                | `ProductCard.test.tsx`    |
| Barrel export  | always `index.ts`                       | `index.ts`                |

## Component Naming

- **PascalCase**, descriptive and specific — avoid generic names like `Card`, `Item`, `Box`.
  - ✅ `ProductCard`, `PromoBanner`, `ArticleTeaser`
  - ❌ `Card`, `Banner`, `Teaser`
- Component names **do not** need an atomic-level prefix (`AtomButton`, `MoleculeCard`) — the level is already represented by the folder (`atoms/molecules/organisms`).
- If a component is a variant of an existing one, consider composition (props/variant) first before creating a new, similarly named component (`ProductCardHorizontal` vs. `ProductCard` + an `orientation` prop).

## Props & Types Naming

- Props interface: `[ComponentName]Props`
- Sitecore data shape: `[ComponentName]Fields`
- Enum/union for variants: `[ComponentName]Variant`

## Export Convention

- Named export for the component: `export const ProductCard = ...`
- `index.ts` re-export: `export * from './ProductCard';`
- The barrel `index.ts` at the `atoms/molecules/organisms` level should also be updated so the new component can be imported from a short path.

---

# Developer Notes

Document any inconsistencies found between:

- Figma
- DynamicIcon
- Design System
- Existing Architecture

...before implementation. Also use this section to record:

- Any assumptions made where Figma/Sitecore field shape was ambiguous (e.g. the placeholder `Data Model` above, which must be validated against the real Figma node).
- Any arbitrary Tailwind values used because no matching token existed.
- Any missing icons/images and how they were resolved (existing fallback pattern reused, or left unresolved for follow-up).
- Justification for creating any new component instead of reusing/extending an existing one.

---

# Final Validation

Before finishing, verify:

- Existing components in `atoms` have been audited and reused/extended where applicable.
- Figma matches implementation.
- Tailwind follows project conventions.
- Storybook covers all variants.
- Component is stateless.
- Sitecore integration is clean.
- DynamicIcon is used correctly.
- No `any` types.
- No duplicated code.
- Missing icons are reported.
- Naming convention (folder, file, component, props) is followed.
- Code is production-ready.

---

# Success Criteria

The resulting component should:

- be visually indistinguishable from the Figma
- integrate seamlessly into the project
- use Tailwind CSS
- be stateless
- be Sitecore-ready
- use DynamicIcon for every icon
- include complete Storybook documentation
- follow the project's naming convention
- be scalable for future enhancements
- introduce no unnecessary interaction states or visual variants
