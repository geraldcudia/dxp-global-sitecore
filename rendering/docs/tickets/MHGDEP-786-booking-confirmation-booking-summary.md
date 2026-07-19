# [BookingConfirmationSummary] Component Implementation (Figma MCP)

## Objective

1. The **location** field is displayed as underlined text.
2. The **"Modify Booking"** element is a button — prepare an `onClick` handler/prop, ready for future integration (no actual logic yet, just the wiring).

---

# Figma

- Figma Link: https://www.figma.com/design/So0nWnnDqIiwBm6rl4UFMn/Design-Calibration?node-id=40000714-55466
- Node ID: 40000714-55466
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

- Booking summary block: location field (underlined text), and any other summary fields shown in the Figma node (dates, room type, etc. — confirm exact field list during Figma inspection).
- "Modify Booking" button, with an `onClick` prop exposed for future integration (e.g. navigation or modal trigger) — button itself does not implement the navigation/modal logic in this ticket.
- Sitecore field mapping for all static/translatable labels.

**Out of scope:**

- Actual "Modify Booking" click behavior/navigation logic (handled in a future ticket — this ticket only prepares the callback prop).
- Any BE data fetching — component only receives already-fetched booking data via props.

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
- **Naming collision note:** a component named `BookingSummary` already exists under the `bookingForm` feature. This component must be named **`BookingConfirmationSummary`** (not `BookingSummary`) to avoid collision — see Naming Convention section.

---

# Component Location

Create the component under:

```
DDSEA-MH-POC/rendering/src/mh-web-core/ui-kit/src/components/atoms
```

Do NOT import or reference anything from `/ui`.

The `/ui` folder is deprecated and will be removed.

> Replace `atoms` with the correct atomic level for this component (`atoms` / `molecules` / `organisms`) — decide based on composition and complexity, not assumption. Given this component composes multiple summary fields + a button, evaluate whether `molecules` is more appropriate than `atoms` (same consideration as `BookingConfirmationBanner`).

---

# Technology

- **Next.js** — this component contains an interactive button (`onClick` handler), so it will likely need `"use client"`. Keep the client boundary as small as possible — if only the button needs interactivity, consider isolating it as a small client sub-component while the rest stays server-rendered, depending on team convention.
- **TypeScript** — strict typing, no `any`.
- **Tailwind CSS** — utility-first, reuse tokens from `tailwind.config`.
- **DynamicIcon** — the only way icons are rendered.

---

# Component Architecture

- Data (location, other summary fields) is presentational/stateless — passed via props.
- The **"Modify Booking" button is interactive** by nature (click handler) — this is the exception to the "fully stateless" default; document this clearly since most sibling components in this ticket set are stateless.
- Separate concerns:
  - `BookingConfirmationSummary.tsx` → markup & styling
  - `BookingConfirmationSummary.types.ts` → interfaces & types
  - Complex logic (if any) → extracted into a custom hook, not inlined in JSX.
- Use **named exports** for the component (not default export), to stay consistent with the barrel file (`index.ts`).
- Composition over configuration: if a variant is complex, split it into smaller sub-components instead of one component with heavy conditional rendering.
- **Reuse first**: before writing new logic/hooks/utils, check whether something already exists in `atoms` (or shared UI Kit utils/hooks) that can be used directly or extended — including checking whether an existing `Button` atom can be reused for "Modify Booking" instead of building a new button. Duplicating existing logic will not pass code review.

---

# Component API Design

- Props interface is named `BookingConfirmationSummaryProps`.
- Props must be explicit and minimal — avoid `[key: string]: any`.
- Use union/literal types for variants, not free-form `string`.

```ts
interface BookingConfirmationSummaryProps {
  location: string;
  // ...other summary fields, confirm exact list during Figma inspection
  onModifyBooking?: () => void;
}
```

- Optional props get a clear default value (via destructuring defaults, not `defaultProps`).
- `onModifyBooking` is optional and safe to omit (button can be disabled or simply not wired) until the integration ticket lands — confirm expected behavior when the prop is not passed.

---

# Data Model

```ts
interface BookingConfirmationSummaryFields {
  modifyBookingLabel: TextField; // translatable label for the button
  // other static/translatable labels, confirm during Figma inspection
}

// BE-sourced data (not Sitecore fields — comes from booking API response)
interface BookingConfirmationSummaryData {
  location: string;
  // other dynamic booking summary fields, confirm during Figma inspection
}
```

---

# Sitecore Integration

- Follow the field-mapping pattern already used by other components in the UI Kit (JSS field types: `Text`, `RichText`, `Image`, `Link`, etc.).
- Static/translatable labels (e.g. "Modify Booking" button text) → Sitecore `Text` fields.
- `location` and other dynamic booking data are **not** Sitecore fields — they come from the booking API/BE response, passed as plain props.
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
- **Location field** must use underline styling (e.g. `underline` utility) per Objective — confirm exact underline style/color against Figma.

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

- Since only the button portion is interactive, keep the client boundary minimal — don't make the entire component a Client Component if it can be avoided.
- If part of it becomes a Client Component, then consider `memo` / `useMemo` / `useCallback` — don't memoize everything by default (over-memoization has its own cost).

---

# Error Handling

- The component must render gracefully even when some props are empty/`undefined` (e.g. missing location → don't crash, show fallback state from Figma if one exists, or `return null` for that section).
- If `onModifyBooking` is not passed, define clear fallback behavior (e.g. button renders but is disabled, or button simply has no-op handler) — confirm with design/PM.

---

# Empty States

<!-- Fill in if Figma defines a specific empty state for missing location or other summary fields -->

---

# Accessibility

- Semantic HTML — "Modify Booking" must be a real `<button>` element (not a `<div>` with onClick).
- All interactive icons have an `aria-label`.
- Images have descriptive `alt` text (from a Sitecore field, not hardcoded).
- Color contrast & focus states meet WCAG AA at minimum (check the color tokens used) — including visible focus state on the "Modify Booking" button.
- All interactive elements are keyboard-navigable (button must be reachable and triggerable via keyboard).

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
- note that `onModifyBooking` is a stub for future integration (not yet wired to real navigation/modal logic)

---

# Storybook Stories

- `Default` — with all fields populated and `onModifyBooking` wired to a mock action (e.g. Storybook `action()` logger).
- Story names are descriptive (`Default`, `Secondary`, `WithoutImage`, etc.) — not `Story1`, `Story2`.
- Consider an additional story for missing/empty summary data, depending on the Error Handling decision above.

---

# Storybook Controls

- All props exposed via `argTypes` with clear descriptions.
- Use the appropriate `control.type` (`select` for union types, `boolean` for flags, etc.).
- `onModifyBooking` exposed as an `action` control so clicks are visible in the Storybook Actions panel.

---

# Mock Data

- Create separate mock data (`BookingConfirmationSummary.mock.ts`) that represents the real Sitecore + BE data shape — used in both Storybook and unit tests.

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
ui-kit/src/components/atoms/booking-confirmation-summary/
├── BookingConfirmationSummary.tsx
├── BookingConfirmationSummary.types.ts
├── BookingConfirmationSummary.mock.ts
├── BookingConfirmationSummary.stories.tsx
├── BookingConfirmationSummary.test.tsx
└── index.ts
```

## File Naming

| File           | Convention                              | Example                                  |
| -------------- | --------------------------------------- | ---------------------------------------- |
| Component file | PascalCase, matching the component name | `BookingConfirmationSummary.tsx`         |
| Types file     | PascalCase + `.types.ts`                | `BookingConfirmationSummary.types.ts`    |
| Mock data      | PascalCase + `.mock.ts`                 | `BookingConfirmationSummary.mock.ts`     |
| Storybook      | PascalCase + `.stories.tsx`             | `BookingConfirmationSummary.stories.tsx` |
| Test           | PascalCase + `.test.tsx`                | `BookingConfirmationSummary.test.tsx`    |
| Barrel export  | always `index.ts`                       | `index.ts`                               |

## Component Naming

- **PascalCase**, descriptive and specific — avoid generic names like `Card`, `Item`, `Box`.
- This component is named **`BookingConfirmationSummary`** (not `BookingSummary`) to avoid collision with the existing `BookingSummary` component under the `bookingForm` feature — consistent with the prefixing decided for the BookingConfirmation component set:
  - `Banner` → `BookingConfirmationBanner` (done, previous ticket)
  - `BookingSummary` → **`BookingConfirmationSummary`** ✅ (this ticket)
  - `PaymentSummary` → `BookingConfirmationPaymentSummary`
  - `LoyaltySummary` → `BookingConfirmationLoyaltySummary`
- Component names **do not** need an atomic-level prefix (`AtomButton`, `MoleculeCard`) — the level is already represented by the folder (`atoms/molecules/organisms`).
- If a component is a variant of an existing one, consider composition (props/variant) first before creating a new, similarly named component.

## Props & Types Naming

- Props interface: `BookingConfirmationSummaryProps`
- Sitecore data shape: `BookingConfirmationSummaryFields`
- Enum/union for variants: `BookingConfirmationSummaryVariant`

## Export Convention

- Named export for the component: `export const BookingConfirmationSummary = ...`
- `index.ts` re-export: `export * from './BookingConfirmationSummary';`
- The barrel `index.ts` at the `atoms/molecules/organisms` level should also be updated so the new component can be imported from a short path.

---

# Developer Notes

If there are inconsistencies between:

- Figma
- DynamicIcon
- Design System
- Existing Architecture

document them before implementation.

- **Naming collision note:** an existing `BookingSummary` component lives under the `bookingForm` feature. This component is named `BookingConfirmationSummary` to avoid collision (see Naming Convention above). Same open question as the Banner ticket: flag to the team whether the existing `BookingSummary` (bookingForm) should also be renamed for consistency.
- **Interactivity note:** unlike the fully stateless Banner, this component includes an interactive button. Confirm with the team whether the client boundary should be isolated to just the button sub-component, or whether the whole component becomes a Client Component — document the decision here once made.

---

# Final Validation

Before finishing, verify:

- Existing components in `atoms` have been audited and reused/extended where applicable (including checking for a reusable `Button` atom).
- Figma matches implementation.
- Tailwind follows project conventions.
- Storybook covers all variants.
- Component correctly isolates client-side interactivity (button) without unnecessarily making the whole tree client-rendered.
- Sitecore integration is clean.
- DynamicIcon is used correctly.
- No `any` types.
- No duplicated code.
- Missing icons are reported.
- Naming convention (folder, file, component, props) is followed — no collision with existing `BookingSummary` (bookingForm).
- `onModifyBooking` prop is wired correctly and documented as a stub for future integration.
- Code is production-ready.

---

# Success Criteria

The resulting component should:

- be visually indistinguishable from the Figma
- integrate seamlessly into the project
- use Tailwind CSS
- be Sitecore-ready
- use DynamicIcon for every icon
- include complete Storybook documentation
- follow the project's naming convention
- be scalable for future enhancements
- expose a ready-to-wire `onModifyBooking` callback for future integration
- no unnecessary interaction states or visual variants are introduced
