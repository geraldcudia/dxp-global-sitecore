# [BookingConfirmationPaymentSummary] Component Implementation (Figma MCP)

## Objective

1. "You've paid today" is a **label** (translatable, Sitecore `Text` field).
2. The text next to the info icon is also a **label** (translatable, Sitecore `Text` field).
3. "Pay at hotel" is a **label** (translatable, Sitecore `Text` field).
4. "City tax" is a **label** (translatable, Sitecore `Text` field).
5. There's a **"Download Invoice"** hyperlink, styled as underlined text.
6. All remaining fields (amounts, currency, payment method details, invoice URL, etc.) come from **BE** — not Sitecore.
7. A **Visa icon** is needed — check first whether it already exists in `DynamicIcon`/existing icon set before requesting a new asset export. If missing, follow the standard "Icons" rule below (stop, list as missing, do not substitute a placeholder).

---

# Figma

- Figma Link: https://www.figma.com/design/So0nWnnDqIiwBm6rl4UFMn/Design-Calibration?node-id=40000714-55498
- Node ID: 40000714-55498
- Variants/States available in Figma: [-]

---

# Working Process

1. Inspect Figma via Figma MCP (never screenshots).
2. **Audit all existing components** in `ui-kit/src/components/atoms` (and `molecules`/`organisms` if relevant) — check whether a component with similar behavior/markup/styling already exists.
3. If a similar component exists: **reuse/extend it**, don't build from scratch. Priority order: reuse directly → extend via props → compose existing components → only build a new component if nothing matches at all.
4. Cross-check against the existing Design System / UI Kit — reuse tokens, utilities, hooks, and patterns wherever possible.
5. Check icon availability in `DynamicIcon`, **specifically confirm whether a Visa icon already exists** before treating it as missing.
6. Implement the component following the Component Architecture & Naming Convention below.
7. Build a complete Storybook implementation (docs + controls + mock data).
8. Self-review using the **Final Validation** checklist.

---

# Scope

**In scope:**

- Payment summary block: "You've paid today" label + amount (from BE), info-icon label, "Pay at hotel" label + amount (from BE), "City tax" label + amount (from BE).
- "Download Invoice" hyperlink (underlined), linking to an invoice URL from BE.
- Visa (or other payment method) icon display, rendered via `DynamicIcon`.
- Sitecore field mapping for all static/translatable labels.

**Out of scope:**

- Actual invoice generation/download logic (component only renders the link; the URL/behavior comes from BE).
- Any BE data fetching — component only receives already-fetched payment data via props.
- Payment processing or editing payment method (display-only summary).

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
- **Naming note:** consistent with the BookingConfirmation component set, this component is named **`BookingConfirmationPaymentSummary`** (not `PaymentSummary`) — see Naming Convention section.

---

# Component Location

Create the component under:

```
DDSEA-MH-POC/rendering/src/mh-web-core/ui-kit/src/components/atoms
```

Do NOT import or reference anything from `/ui`.

The `/ui` folder is deprecated and will be removed.

> Replace `atoms` with the correct atomic level for this component (`atoms` / `molecules` / `organisms`) — decide based on composition and complexity, not assumption. Given this component composes multiple labeled amount rows, an icon, and a hyperlink, evaluate whether `molecules` is more appropriate than `atoms` (same consideration as the other BookingConfirmation components).

---

# Technology

- **Next.js** — React Server Component by default. Add `"use client"` **only** if the component needs interactivity (event handlers, hooks like `useState`/`useEffect`). The "Download Invoice" link is a plain anchor, not inherently interactive in the React sense — default to Server Component unless there's a clear reason not to.
- **TypeScript** — strict typing, no `any`.
- **Tailwind CSS** — utility-first, reuse tokens from `tailwind.config`.
- **DynamicIcon** — the only way icons are rendered, including the Visa icon and the info icon.

---

# Component Architecture

- The component must be **stateless** (presentational) — it does not fetch its own data; data comes in via props.
- Separate concerns:
  - `BookingConfirmationPaymentSummary.tsx` → markup & styling
  - `BookingConfirmationPaymentSummary.types.ts` → interfaces & types
  - Complex logic (if any) → extracted into a custom hook, not inlined in JSX.
- Use **named exports** for the component (not default export), to stay consistent with the barrel file (`index.ts`).
- Composition over configuration: if a variant is complex, split it into smaller sub-components instead of one component with heavy conditional rendering. Consider a small internal `PaymentRow`-style sub-piece for the repeated label+amount rows ("You've paid today", "Pay at hotel", "City tax") rather than duplicating markup three times.
- **Reuse first**: before writing new logic/hooks/utils, check whether something already exists in `atoms` (or shared UI Kit utils/hooks) that can be used directly or extended — including checking for an existing `Link`/hyperlink atom for "Download Invoice" and an existing icon-with-tooltip pattern for the info-icon label. Duplicating existing logic will not pass code review.

---

# Component API Design

- Props interface is named `BookingConfirmationPaymentSummaryProps`.
- Props must be explicit and minimal — avoid `[key: string]: any`.
- Use union/literal types for variants, not free-form `string`.

```ts
interface BookingConfirmationPaymentSummaryProps {
  paidTodayAmount: string; // from BE
  payAtHotelAmount: string; // from BE
  cityTaxAmount: string; // from BE
  paymentMethodIcon: "visa" | string; // from BE, mapped to DynamicIcon
  invoiceUrl: string; // from BE
  // confirm exact field list (currency formatting, additional charges) during Figma inspection
}
```

- Optional props get a clear default value (via destructuring defaults, not `defaultProps`).

---

# Data Model

```ts
interface BookingConfirmationPaymentSummaryFields {
  paidTodayLabel: TextField; // "You've paid today"
  infoLabel: TextField; // label next to the info icon
  payAtHotelLabel: TextField; // "Pay at hotel"
  cityTaxLabel: TextField; // "City tax"
  downloadInvoiceLabel: TextField; // "Download Invoice" link text
}

// BE-sourced data (not Sitecore fields — comes from booking/payment API response)
interface BookingConfirmationPaymentSummaryData {
  paidTodayAmount: string;
  payAtHotelAmount: string;
  cityTaxAmount: string;
  paymentMethodIcon: string;
  invoiceUrl: string;
}
```

---

# Sitecore Integration

- Follow the field-mapping pattern already used by other components in the UI Kit (JSS field types: `Text`, `RichText`, `Image`, `Link`, etc.).
- `paidTodayLabel`, `infoLabel`, `payAtHotelLabel`, `cityTaxLabel`, `downloadInvoiceLabel` → Sitecore `Text` fields (translatable).
- Amounts, payment method, and invoice URL are **not** Sitecore fields — they come from the booking/payment API/BE response, passed as plain props, separate from the Sitecore `fields` object.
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
- **"Download Invoice"** must use underline styling (e.g. `underline` utility) per Objective — confirm exact underline style/color against Figma.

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

- **Visa icon**: check `DynamicIcon`'s existing icon set first before assuming it needs to be added. If it doesn't exist, stop and report it as missing per the rule above — do not substitute a generic card/placeholder icon.
- **Info icon** (next to the info-icon label): also confirm it exists in `DynamicIcon` before implementation.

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

- The component must render gracefully even when some props are empty/`undefined` (e.g. missing amount → don't crash, show fallback state from Figma if one exists, or `return null` for that row).
- If `invoiceUrl` is missing, decide fallback behavior for "Download Invoice" (hide the link vs. disable it) — confirm with design if Figma doesn't define this.
- If `paymentMethodIcon` doesn't match a known `DynamicIcon` key, define a safe fallback (e.g. generic payment icon) rather than crashing — confirm with design.

---

# Empty States

<!-- Fill in if Figma defines a specific empty state for missing amounts, payment method, or invoice URL -->

---

# Accessibility

- Semantic HTML — "Download Invoice" must be a real `<a>` element with a valid `href`, not a `<div>`/`<span>` with onClick.
- All interactive icons have an `aria-label`.
- Images have descriptive `alt` text (from a Sitecore field, not hardcoded).
- Color contrast & focus states meet WCAG AA at minimum (check the color tokens used), including visible focus state on the "Download Invoice" link.
- All interactive elements are keyboard-navigable.
- The info icon, if it conveys additional context (tooltip-style), must expose that context accessibly (e.g. `aria-describedby` or visible text), not rely on hover/icon alone.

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
- note on Visa icon availability check (confirm in implementation notes whether it existed already or was newly added)

---

# Storybook Stories

- `Default` — with all fields populated (amounts, Visa icon, invoice URL).
- Story names are descriptive (`Default`, `Secondary`, `WithoutImage`, etc.) — not `Story1`, `Story2`.
- Consider an additional story for missing invoice URL or unknown payment method icon, depending on the Error Handling decisions above.

---

# Storybook Controls

- All props exposed via `argTypes` with clear descriptions.
- Use the appropriate `control.type` (`select` for union types like `paymentMethodIcon`, `boolean` for flags, etc.).

---

# Mock Data

- Create separate mock data (`BookingConfirmationPaymentSummary.mock.ts`) that represents the real Sitecore + BE data shape — used in both Storybook and unit tests.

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
ui-kit/src/components/atoms/booking-confirmation-payment-summary/
├── BookingConfirmationPaymentSummary.tsx
├── BookingConfirmationPaymentSummary.types.ts
├── BookingConfirmationPaymentSummary.mock.ts
├── BookingConfirmationPaymentSummary.stories.tsx
├── BookingConfirmationPaymentSummary.test.tsx
└── index.ts
```

## File Naming

| File           | Convention                              | Example                                         |
| -------------- | --------------------------------------- | ----------------------------------------------- |
| Component file | PascalCase, matching the component name | `BookingConfirmationPaymentSummary.tsx`         |
| Types file     | PascalCase + `.types.ts`                | `BookingConfirmationPaymentSummary.types.ts`    |
| Mock data      | PascalCase + `.mock.ts`                 | `BookingConfirmationPaymentSummary.mock.ts`     |
| Storybook      | PascalCase + `.stories.tsx`             | `BookingConfirmationPaymentSummary.stories.tsx` |
| Test           | PascalCase + `.test.tsx`                | `BookingConfirmationPaymentSummary.test.tsx`    |
| Barrel export  | always `index.ts`                       | `index.ts`                                      |

## Component Naming

- **PascalCase**, descriptive and specific — avoid generic names like `Card`, `Item`, `Box`.
- This component is named **`BookingConfirmationPaymentSummary`** (not `PaymentSummary`), consistent with the prefixing decided for the BookingConfirmation component set:
  - `Banner` → `BookingConfirmationBanner` (done)
  - `BookingSummary` → `BookingConfirmationSummary` (done)
  - `PaymentSummary` → **`BookingConfirmationPaymentSummary`** ✅ (this ticket)
  - `LoyaltySummary` → `BookingConfirmationLoyaltySummary`
- Component names **do not** need an atomic-level prefix (`AtomButton`, `MoleculeCard`) — the level is already represented by the folder (`atoms/molecules/organisms`).
- If a component is a variant of an existing one, consider composition (props/variant) first before creating a new, similarly named component.

## Props & Types Naming

- Props interface: `BookingConfirmationPaymentSummaryProps`
- Sitecore data shape: `BookingConfirmationPaymentSummaryFields`
- Enum/union for variants: `BookingConfirmationPaymentSummaryVariant`

## Export Convention

- Named export for the component: `export const BookingConfirmationPaymentSummary = ...`
- `index.ts` re-export: `export * from './BookingConfirmationPaymentSummary';`
- The barrel `index.ts` at the `atoms/molecules/organisms` level should also be updated so the new component can be imported from a short path.

---

# Developer Notes

If there are inconsistencies between:

- Figma
- DynamicIcon
- Design System
- Existing Architecture

document them before implementation.

- **Icon availability note:** confirm whether the Visa icon and info icon already exist in `DynamicIcon` before implementation. If either is missing, stop and report per the Icons rule — do not substitute a placeholder.
- **Naming consistency note:** this ticket continues the `BookingConfirmation`-prefixed naming applied to sibling components (`BookingConfirmationBanner`, `BookingConfirmationSummary`). Confirm `BookingConfirmationLoyaltySummary` will follow the same pattern when its ticket comes up.

---

# Final Validation

Before finishing, verify:

- Existing components in `atoms` have been audited and reused/extended where applicable (including checking for a reusable `Link`/hyperlink atom and icon-with-label pattern).
- Visa icon and info icon availability confirmed in `DynamicIcon` before implementation.
- Figma matches implementation.
- Tailwind follows project conventions.
- Storybook covers all variants.
- Component is stateless.
- Sitecore integration is clean.
- DynamicIcon is used correctly for both payment method and info icons.
- No `any` types.
- No duplicated code.
- Missing icons are reported.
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
- use DynamicIcon for every icon (including Visa and info icon)
- include complete Storybook documentation
- follow the project's naming convention
- be scalable for future enhancements (e.g. additional payment methods beyond Visa)
- no unnecessary interaction states or visual variants are introduced
