# [BookingConfirmationBanner] Component Implementation (Figma MCP)

## Objective

1. Only have 1 background image, no need to have slider.
2. There's 1 eyebrow text on top of the section, centered.
3. Below it, a centered title text (H2), centered in the section.
4. Below that, a **BookingRef** field — label defaults to `"Booking Ref: "` but must be translatable, value is `bookingRefNo` from BE. **This field is wrapped in a box.**
5. Below that, a **ConfirmationEmail** field — label defaults to `"Confirmation sent to "` but must be translatable, value is `memberEmail` from BE. **This field is plain text, NOT wrapped in a box** (unlike BookingRef).
6. Build this as a Sitecore component, as stateless as possible, and ready for BE integration later.
7. Storybook story must be included.

---

# Figma

- Figma Link: https://www.figma.com/design/So0nWnnDqIiwBm6rl4UFMn/Design-Calibration?node-id=40000714-55539
- Node ID: 40000714-55539
- Variants/States available in Figma: [-]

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

- Background section with single (non-slider) background image.
- Centered eyebrow text (translatable, Sitecore `Text` field).
- Centered H2 title text (translatable, Sitecore `Text` field).
- BookingRef field (label + value), wrapped in a box/container, label translatable, value from BE (`bookingRefNo`).
- ConfirmationEmail field (label + value), plain text (no box), label translatable, value from BE (`memberEmail`).
- Sitecore field mapping for eyebrow, title, and both field labels.
- Storybook story with mock data for `bookingRefNo` and `memberEmail`.

**Out of scope:**

- Background image slider/carousel.
- Any interactivity/state (this is a stateless presentational banner).
- Handling the actual BE API call — component only receives already-fetched data via props.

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
- **Note:** a component named `BookingSummary` already exists under a different feature context (`bookingForm`). Since this ticket's naming will be scoped as `BookingConfirmation...`, confirm there's no naming collision before creating folders/files (see Naming Convention section).

---

# Component Location

Create the component under:

```
DDSEA-MH-POC/rendering/src/mh-web-core/ui-kit/src/components/atoms
```

Do NOT import or reference anything from `/ui`.

The `/ui` folder is deprecated and will be removed.

> Replace `atoms` with the correct atomic level for this component (`atoms` / `molecules` / `organisms`) — decide based on composition and complexity, not assumption. Given this component composes eyebrow + title + 2 fields + background image, evaluate whether `molecules` is more appropriate than `atoms`.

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
  - `BookingConfirmationBanner.tsx` → markup & styling
  - `BookingConfirmationBanner.types.ts` → interfaces & types
  - Complex logic (if any) → extracted into a custom hook, not inlined in JSX.
- Use **named exports** for the component (not default export), to stay consistent with the barrel file (`index.ts`).
- Composition over configuration: if a variant is complex, split it into smaller sub-components instead of one component with heavy conditional rendering.
- **Reuse first**: before writing new logic/hooks/utils, check whether something already exists in `atoms` (or shared UI Kit utils/hooks) that can be used directly or extended. Duplicating existing logic will not pass code review.

---

# Component API Design

- Props interface is named `BookingConfirmationBannerProps`.
- Props must be explicit and minimal — avoid `[key: string]: any`.
- Use union/literal types for variants, not free-form `string`.

```ts
interface BookingConfirmationBannerProps {
  backgroundImage: ImageField;
  eyebrow: TextField;
  title: TextField;
  bookingRefLabel: TextField; // default: "Booking Ref: "
  bookingRefNo: string; // from BE
  confirmationEmailLabel: TextField; // default: "Confirmation sent to "
  memberEmail: string; // from BE
}
```

---

# Data Model

```ts
interface BookingConfirmationBannerFields {
  backgroundImage: ImageField;
  eyebrow: TextField;
  title: TextField;
  bookingRefLabel: TextField;
  confirmationEmailLabel: TextField;
}

// BE-sourced data (not Sitecore fields — comes from booking API response)
interface BookingConfirmationBannerData {
  bookingRefNo: string;
  memberEmail: string;
}
```

---

# Sitecore Integration

- Follow the field-mapping pattern already used by other components in the UI Kit (JSS field types: `Text`, `RichText`, `Image`, `Link`, etc.).
- `eyebrow`, `title`, `bookingRefLabel`, `confirmationEmailLabel` → Sitecore `Text` fields (translatable).
- `backgroundImage` → Sitecore `Image` field.
- `bookingRefNo` and `memberEmail` are **not** Sitecore fields — they come from the booking API/BE response. Component should accept them as plain props, separate from the Sitecore `fields` object, to keep the boundary between CMS content and dynamic BE data clean.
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
- **BookingRef box** and **ConfirmationEmail plain text** must be styled distinctly per Figma — do not reuse the same wrapper for both.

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

Avoid unnecessary rerendering.

- Since the component is stateless and a Server Component by default, most re-render concerns are eliminated automatically.
- If part of it becomes a Client Component, then consider `memo` / `useMemo` / `useCallback` — don't memoize everything by default (over-memoization has its own cost).

---

# Error Handling

- The component must render gracefully even when some props are empty/`undefined` (e.g. missing image → don't crash, show the fallback state from Figma if one exists, or `return null` for that section).
- If `bookingRefNo` or `memberEmail` is missing/empty from BE, decide fallback behavior (hide the field row vs. show empty label) — confirm with design if Figma doesn't define this.

---

# Empty States

<!-- Fill in if Figma defines a specific empty state for missing bookingRefNo / memberEmail -->

---

# Accessibility

- Semantic HTML (`<button>` for actions, `<a>` for navigation, heading level matching the page hierarchy).
- Title uses proper `<h2>` tag.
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

- `Default` — with all fields populated (eyebrow, title, bookingRefNo, memberEmail).
- Story names are descriptive (`Default`, `Secondary`, `WithoutImage`, etc.) — not `Story1`, `Story2`.
- Consider an additional story for missing/empty `bookingRefNo` or `memberEmail`, depending on the Error Handling decision above.

---

# Storybook Controls

- All props exposed via `argTypes` with clear descriptions.
- Use the appropriate `control.type` (`select` for union types, `boolean` for flags, etc.).

---

# Mock Data

- Create separate mock data (`BookingConfirmationBanner.mock.ts`) that represents the real Sitecore data shape — used in both Storybook and unit tests. Include mock `bookingRefNo` and `memberEmail`.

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
ui-kit/src/components/atoms/booking-confirmation-banner/
├── BookingConfirmationBanner.tsx
├── BookingConfirmationBanner.types.ts
├── BookingConfirmationBanner.mock.ts
├── BookingConfirmationBanner.stories.tsx
├── BookingConfirmationBanner.test.tsx
└── index.ts
```

## File Naming

| File           | Convention                              | Example                                 |
| -------------- | --------------------------------------- | --------------------------------------- |
| Component file | PascalCase, matching the component name | `BookingConfirmationBanner.tsx`         |
| Types file     | PascalCase + `.types.ts`                | `BookingConfirmationBanner.types.ts`    |
| Mock data      | PascalCase + `.mock.ts`                 | `BookingConfirmationBanner.mock.ts`     |
| Storybook      | PascalCase + `.stories.tsx`             | `BookingConfirmationBanner.stories.tsx` |
| Test           | PascalCase + `.test.tsx`                | `BookingConfirmationBanner.test.tsx`    |
| Barrel export  | always `index.ts`                       | `index.ts`                              |

## Component Naming

- **PascalCase**, descriptive and specific — avoid generic names like `Card`, `Item`, `Box`.
- This ticket's sibling components (`BookingSummary`, `PaymentSummary`, `LoyaltySummary` under BookingConfirmation) must all be **prefixed with the feature context** to avoid collision with existing generically-named components elsewhere in `atoms` (e.g. `BookingSummary` already exists under `bookingForm`):
  - `Banner` → **`BookingConfirmationBanner`** ✅ (this ticket)
  - `BookingSummary` → `BookingConfirmationSummary`
  - `PaymentSummary` → `BookingConfirmationPaymentSummary`
  - `LoyaltySummary` → `BookingConfirmationLoyaltySummary`
- Component names **do not** need an atomic-level prefix (`AtomButton`, `MoleculeCard`) — the level is already represented by the folder (`atoms/molecules/organisms`).
- If a component is a variant of an existing one, consider composition (props/variant) first before creating a new, similarly named component.

## Props & Types Naming

- Props interface: `BookingConfirmationBannerProps`
- Sitecore data shape: `BookingConfirmationBannerFields`
- Enum/union for variants: `BookingConfirmationBannerVariant`

## Export Convention

- Named export for the component: `export const BookingConfirmationBanner = ...`
- `index.ts` re-export: `export * from './BookingConfirmationBanner';`
- The barrel `index.ts` at the `atoms/molecules/organisms` level should also be updated so the new component can be imported from a short path.

---

# Developer Notes

If there are inconsistencies between:

- Figma
- DynamicIcon
- Design System
- Existing Architecture

document them before implementation.

- **Naming collision note:** an existing `BookingSummary` component lives under the `bookingForm` feature. This ticket's sibling components will be prefixed with `BookingConfirmation` to avoid collision (see Naming Convention above). Flag to the team whether the existing `BookingSummary` (bookingForm) should also be renamed for consistency, since it currently has no feature prefix.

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
- Naming convention (folder, file, component, props) is followed — no collision with existing `BookingSummary` (bookingForm).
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
- no unnecessary interaction states or visual variants are introduced
