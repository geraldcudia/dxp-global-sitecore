# [BookingConfirmationLoyaltySummary] Component Implementation (Figma MCP)

## Objective

1. For the icon in the eyebrow: first check whether it already exists in `DynamicIcon`. If not, fall back to whatever generic hotel icon is currently available (do not export/request a brand-new custom icon for this ticket).
2. Match the rest of the layout/content to Figma exactly (typography, spacing, fields, etc. — confirm exact field list during Figma inspection, since this ticket has fewer written specs than its siblings).

> **Note:** this ticket has less detail than the other 3 BookingConfirmation tickets (Banner, Summary, PaymentSummary). Treat the Figma Inspection step as the primary source of truth here, and update **Scope** / **Data Model** below once the exact fields (loyalty points, tier name, membership number, etc.) are confirmed from the Figma node.

---

# Figma

- Figma Link: https://www.figma.com/design/So0nWnnDqIiwBm6rl4UFMn/Design-Calibration?node-id=40000714-55537
- Node ID: 40000714-55537
- Variants/States available in Figma: [-]

---

# Working Process

1. Inspect Figma via Figma MCP (never screenshots).
2. **Audit all existing components** in `ui-kit/src/components/atoms` (and `molecules`/`organisms` if relevant) — check whether a component with similar behavior/markup/styling already exists.
3. If a similar component exists: **reuse/extend it**, don't build from scratch. Priority order: reuse directly → extend via props → compose existing components → only build a new component if nothing matches at all.
4. Cross-check against the existing Design System / UI Kit — reuse tokens, utilities, hooks, and patterns wherever possible.
5. Check icon availability in `DynamicIcon` — **specifically confirm whether an eyebrow icon already exists; if not, identify the closest available generic hotel icon to use as fallback** (per Objective).
6. Implement the component following the Component Architecture & Naming Convention below.
7. Build a complete Storybook implementation (docs + controls + mock data).
8. Self-review using the **Final Validation** checklist.

---

# Scope

**In scope:**

- Loyalty summary block: eyebrow (with icon), and loyalty-related fields shown in the Figma node (e.g. tier/membership name, points balance — **confirm exact field list during Figma inspection**).
- Icon fallback logic for the eyebrow icon (existing icon → generic hotel icon fallback, per Objective).
- Sitecore field mapping for all static/translatable labels.

**Out of scope:**

- Any BE data fetching — component only receives already-fetched loyalty data via props.
- Requesting/exporting a brand-new custom icon asset (explicitly deferred per Objective — use existing/fallback icon only).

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
- **Naming note:** consistent with the BookingConfirmation component set, this component is named **`BookingConfirmationLoyaltySummary`** — see Naming Convention section. This is the last of the 4 sibling components (Banner, Summary, PaymentSummary, LoyaltySummary).

---

# Component Location

Create the component under:

```
DDSEA-MH-POC/rendering/src/mh-web-core/ui-kit/src/components/atoms
```

Do NOT import or reference anything from `/ui`.

The `/ui` folder is deprecated and will be removed.

> Replace `atoms` with the correct atomic level for this component (`atoms` / `molecules` / `organisms`) — decide based on composition and complexity, not assumption. Given this component composes an eyebrow+icon plus loyalty fields, evaluate whether `molecules` is more appropriate than `atoms` (same consideration as the other BookingConfirmation components).

---

# Technology

- **Next.js** — React Server Component by default. Add `"use client"` **only** if the component needs interactivity (event handlers, hooks like `useState`/`useEffect`). Since the target is a stateless presentational component, default to Server Component unless there's a clear reason not to.
- **TypeScript** — strict typing, no `any`.
- **Tailwind CSS** — utility-first, reuse tokens from `tailwind.config`.
- **DynamicIcon** — the only way icons are rendered, including the eyebrow icon (with fallback logic per Objective).

---

# Component Architecture

- The component must be **stateless** (presentational) — it does not fetch its own data; data comes in via props.
- Separate concerns:
  - `BookingConfirmationLoyaltySummary.tsx` → markup & styling
  - `BookingConfirmationLoyaltySummary.types.ts` → interfaces & types
  - Icon fallback logic (existing eyebrow icon → generic hotel icon) → extracted into a small utility/helper function, not inlined in JSX, so the fallback rule is easy to find and adjust later.
- Use **named exports** for the component (not default export), to stay consistent with the barrel file (`index.ts`).
- Composition over configuration: if a variant is complex, split it into smaller sub-components instead of one component with heavy conditional rendering.
- **Reuse first**: before writing new logic/hooks/utils, check whether something already exists in `atoms` (or shared UI Kit utils/hooks) that can be used directly or extended — including checking whether the eyebrow+icon pattern is already used elsewhere (e.g. in `BookingConfirmationBanner`) and can be shared. Duplicating existing logic will not pass code review.

---

# Component API Design

- Props interface is named `BookingConfirmationLoyaltySummaryProps`.
- Props must be explicit and minimal — avoid `[key: string]: any`.
- Use union/literal types for variants, not free-form `string`.

```ts
interface BookingConfirmationLoyaltySummaryProps {
  eyebrowIcon?: string; // icon key for DynamicIcon; falls back to generic hotel icon if not found
  // loyalty-specific fields (tier name, points balance, membership number, etc.)
  // confirm exact field list during Figma inspection
}
```

- Optional props get a clear default value (via destructuring defaults, not `defaultProps`).

---

# Data Model

```ts
interface BookingConfirmationLoyaltySummaryFields {
  eyebrowLabel: TextField; // translatable eyebrow text
  // other static/translatable labels, confirm during Figma inspection
}

// BE-sourced data (not Sitecore fields — comes from loyalty/membership API response)
interface BookingConfirmationLoyaltySummaryData {
  // e.g. tierName, pointsBalance, membershipNumber — confirm exact shape during Figma inspection
}
```

---

# Sitecore Integration

- Follow the field-mapping pattern already used by other components in the UI Kit (JSS field types: `Text`, `RichText`, `Image`, `Link`, etc.).
- Eyebrow label and other static/translatable text → Sitecore `Text` fields.
- Loyalty-specific dynamic data (points, tier, membership number) are **not** Sitecore fields — they come from the loyalty/membership API/BE response, passed as plain props.
- The component should have no knowledge of Sitecore API details — it receives already-normalized data via props/mapper.
- Document the expected field shape in Storybook.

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

- **Exception for this ticket only** (per Objective): for the eyebrow icon specifically, if it doesn't already exist in `DynamicIcon`, use the closest available generic hotel icon as a fallback instead of stopping/reporting it as missing. Document which icon was chosen as the fallback in **Developer Notes**.
- This exception applies **only** to the eyebrow icon — any other missing icon in this component still follows the standard "stop and report" rule.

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

Avoid unnecessary rerendering.

- Since the component is stateless and a Server Component by default, most re-render concerns are eliminated automatically.
- If part of it becomes a Client Component, then consider `memo` / `useMemo` / `useCallback` — don't memoize everything by default (over-memoization has its own cost).

---

# Error Handling

- The component must render gracefully even when some props are empty/`undefined` (e.g. missing loyalty data → don't crash, show fallback state from Figma if one exists, or `return null` for that section).
- If `eyebrowIcon` doesn't match a known `DynamicIcon` key, fall back to the generic hotel icon per Objective, rather than crashing or leaving a blank space.

---

# Empty States

<!-- Fill in if Figma defines a specific empty state for missing loyalty data (e.g. user has no loyalty tier/points) -->

---

# Accessibility

- Semantic HTML (`<button>` for actions, `<a>` for navigation, heading level matching the page hierarchy).
- All interactive icons have an `aria-label`; the eyebrow icon (decorative or fallback) should be marked `aria-hidden` if purely decorative, or given an accessible label if it conveys meaning.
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
- note on which fallback icon was used for the eyebrow, and why

---

# Storybook Stories

- `Default` — with all fields populated and the eyebrow icon resolved (either existing icon or fallback).
- Story names are descriptive (`Default`, `Secondary`, `WithoutImage`, etc.) — not `Story1`, `Story2`.
- Consider an additional story showing the fallback icon path explicitly, so the fallback behavior is visible/documented in Storybook.

---

# Storybook Controls

- All props exposed via `argTypes` with clear descriptions.
- Use the appropriate `control.type` (`select` for union types, `boolean` for flags, etc.).

---

# Mock Data

- Create separate mock data (`BookingConfirmationLoyaltySummary.mock.ts`) that represents the real Sitecore + BE data shape — used in both Storybook and unit tests.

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
ui-kit/src/components/atoms/booking-confirmation-loyalty-summary/
├── BookingConfirmationLoyaltySummary.tsx
├── BookingConfirmationLoyaltySummary.types.ts
├── BookingConfirmationLoyaltySummary.mock.ts
├── BookingConfirmationLoyaltySummary.stories.tsx
├── BookingConfirmationLoyaltySummary.test.tsx
└── index.ts
```

## File Naming

| File           | Convention                              | Example                                         |
| -------------- | --------------------------------------- | ----------------------------------------------- |
| Component file | PascalCase, matching the component name | `BookingConfirmationLoyaltySummary.tsx`         |
| Types file     | PascalCase + `.types.ts`                | `BookingConfirmationLoyaltySummary.types.ts`    |
| Mock data      | PascalCase + `.mock.ts`                 | `BookingConfirmationLoyaltySummary.mock.ts`     |
| Storybook      | PascalCase + `.stories.tsx`             | `BookingConfirmationLoyaltySummary.stories.tsx` |
| Test           | PascalCase + `.test.tsx`                | `BookingConfirmationLoyaltySummary.test.tsx`    |
| Barrel export  | always `index.ts`                       | `index.ts`                                      |

## Component Naming

- **PascalCase**, descriptive and specific — avoid generic names like `Card`, `Item`, `Box`.
- This component is named **`BookingConfirmationLoyaltySummary`** (not `LoyaltySummary`), completing the prefixing decided for the BookingConfirmation component set:
  - `Banner` → `BookingConfirmationBanner` (done)
  - `BookingSummary` → `BookingConfirmationSummary` (done)
  - `PaymentSummary` → `BookingConfirmationPaymentSummary` (done)
  - `LoyaltySummary` → **`BookingConfirmationLoyaltySummary`** ✅ (this ticket — last of the 4)
- Component names **do not** need an atomic-level prefix (`AtomButton`, `MoleculeCard`) — the level is already represented by the folder (`atoms/molecules/organisms`).
- If a component is a variant of an existing one, consider composition (props/variant) first before creating a new, similarly named component.

## Props & Types Naming

- Props interface: `BookingConfirmationLoyaltySummaryProps`
- Sitecore data shape: `BookingConfirmationLoyaltySummaryFields`
- Enum/union for variants: `BookingConfirmationLoyaltySummaryVariant`

## Export Convention

- Named export for the component: `export const BookingConfirmationLoyaltySummary = ...`
- `index.ts` re-export: `export * from './BookingConfirmationLoyaltySummary';`
- The barrel `index.ts` at the `atoms/molecules/organisms` level should also be updated so the new component can be imported from a short path.

---

# Developer Notes

If there are inconsistencies between:

- Figma
- DynamicIcon
- Design System
- Existing Architecture

document them before implementation.

- **Icon fallback note:** document here which generic hotel icon was chosen as the eyebrow icon fallback (if the intended icon doesn't exist in `DynamicIcon`), and flag to the team/design that a proper icon may need to be added in a future ticket.
- **Naming consistency note:** this is the final component in the BookingConfirmation set — all 4 siblings (`BookingConfirmationBanner`, `BookingConfirmationSummary`, `BookingConfirmationPaymentSummary`, `BookingConfirmationLoyaltySummary`) now follow the same feature-prefixed naming convention. Consider raising with the team whether the original `BookingSummary` (under `bookingForm`) should also be renamed for consistency, since it currently has no feature prefix (flagged in earlier tickets too).

---

# Final Validation

Before finishing, verify:

- Existing components in `atoms` have been audited and reused/extended where applicable (including checking whether the eyebrow+icon pattern already exists in `BookingConfirmationBanner` and can be shared).
- Eyebrow icon fallback logic implemented and documented per Objective.
- Figma matches implementation.
- Tailwind follows project conventions.
- Storybook covers all variants, including the icon fallback path.
- Component is stateless.
- Sitecore integration is clean.
- DynamicIcon is used correctly, including fallback handling.
- No `any` types.
- No duplicated code.
- Missing icons (other than the eyebrow icon, which has an explicit fallback) are reported.
- Naming convention (folder, file, component, props) is followed — no collision with existing generically-named components.
- Code is production-ready.

---

# Success Criteria

The resulting component should:

- be visually indistinguishable from the Figma
- integrate seamlessly into the project
- use Tailwind CSS
- be stateless
- be Sitecore-ready
- use DynamicIcon for every icon, with a documented fallback for the eyebrow icon
- include complete Storybook documentation
- follow the project's naming convention
- be scalable for future enhancements
- no unnecessary interaction states or visual variants are introduced
