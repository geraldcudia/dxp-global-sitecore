# Room Rate Component Implementation (Figma MCP)

## Objective

Implement the **Room Rate** component as a modal/overlay, triggered by the **"Show Room Rate"** button on the **Room Cards** component. The component must be pixel-perfect against Figma, reusable, stateless, Sitecore-ready (including label translation), and integrate cleanly with the Room Cards listing.

---

# Figma

Room Rate component reference:
https://www.figma.com/design/So0nWnnDqIiwBm6rl4UFMn/Design-Calibration?node-id=40000694-18417&m=dev

Combined frame — Room Card + Room Rate (for interaction/placement context):
https://www.figma.com/design/So0nWnnDqIiwBm6rl4UFMn/Design-Calibration?node-id=40000694-18002&m=dev

Use the combined frame to understand exactly how Room Rate is positioned/triggered relative to its Room Card, not just the isolated Room Rate frame.

---

# Working Process

1. Inspect the combined frame (Room Card + Room Rate) in Figma to understand trigger behavior and placement.
2. Inspect the Room Rate frame in detail using Figma MCP (see Figma Inspection section).
3. Identify existing components in the codebase (e.g. modal/overlay primitives, Property Card/Room Cards internals) that can be reused instead of building from scratch.
4. Implement Room Rate following the Component Architecture and API Design sections below.
5. Validate against the Final Validation checklist before completion.

---

# Scope

- New component: `RoomRate`
- Rendered as a modal/overlay, triggered by the "Show Room Rate" button inside `RoomCards`
- Appears directly below the specific Room Card that triggered it (within a Room Cards listing context) — not a global/centered modal
- Fully driven by props / Sitecore data source (no hardcoded content)
- All labels/text must support Sitecore translation (dictionary/i18n), not hardcoded strings
- Maximize reuse of existing components (overlay, buttons, icons, etc.)
- Complete Storybook documentation

Out of scope:

- Changes to Room Cards' visual design itself (only the trigger integration point)
- Any usage or import from the deprecated `/ui` folder

---

# Project Analysis

- Review existing modal/overlay components in the codebase — reuse instead of creating a new overlay primitive if one already exists.
- Review `RoomCards` implementation to understand how the "Show Room Rate" trigger/button is exposed, and how state (open/close, which card triggered it) should be lifted/managed.
- Review existing Sitecore translation/dictionary pattern used elsewhere in the project for labels.

---

# Component Location

Create the component under:

```
DDSEA-MH-POC/rendering/src/mh-web-core/ui-kit/src/components/atoms
```

Do NOT import or reference anything from `/ui`.

The `/ui` folder is deprecated and will be removed.

---

# Technology

- React + TypeScript
- Tailwind CSS
- Sitecore JSS (props/data source driven, including dictionary/translation for labels)
- Storybook for documentation

---

# Component Architecture

- `RoomRate` should be a **stateless**, presentational component — open/close state and "which room card triggered it" logic is owned by the parent (e.g. the Room Cards listing container), not by `RoomRate` itself.
- Positioned/anchored to appear directly below the triggering Room Card within the listing, per the combined Figma frame.
- Reuse existing overlay/modal primitive component if one exists in the codebase; do not duplicate overlay logic.
- Compose sub-elements as needed, keeping each piece small and reusable.

---

# Component API Design

- Define a strongly-typed `RoomRateProps` interface — no `any` types.
- Accept an `isOpen`/visibility prop and an `onClose` callback, controlled by the parent.
- Accept all label/text props as translatable values (Sitecore dictionary keys or resolved translated strings — confirm which pattern the project uses).
- Props should mirror the shape of the Sitecore data source / API response as closely as possible to minimize mapping logic.

---

# Data Model

- Define the data model/type for Room Rate content based on the fields visible in Figma (e.g. rate breakdown, rate name, price, inclusions/policies, CTA, etc. — finalize exact fields after Figma inspection).
- All user-facing label fields (headings, button text, policy labels, etc.) must be modeled as translatable fields, not literals.
- Confirm final field names/types against the actual Sitecore content type and/or API contract before finalizing.

---

# Sitecore Integration

- Component must be Sitecore-ready: accept a Sitecore field/data source shape as props, with clean mapping to internal component props.
- All static labels must be sourced via Sitecore dictionary/translation, not hardcoded — prepare the component to consume translation keys/values from the start.
- No business logic or data-fetching inside the component itself — data comes in via props/API.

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

Also inspect the combined frame to confirm exact trigger/anchor/positioning behavior relative to the Room Card.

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

---

# Assets

Export assets directly from Figma.

Maintain:

- dimensions
- aspect ratio
- quality

---

# Icons

Render only through `DynamicIcon`.

Icons must come from our existing icon assets only — do not generate new icons.

If an icon cannot be found in the existing icon assets or is missing:

Stop.

List all missing icons.

Do not substitute placeholder icons.

---

# Responsiveness

Respect Figma Auto Layout.

Ensure the overlay's position relative to its triggering Room Card remains correct across breakpoints (e.g. listing reflow, mobile stacking).

Prevent:

- layout shifts
- overflow
- stretched markers

---

# Performance

Optimize rendering.

Avoid unnecessary rerenders.

Memoize where appropriate.

Avoid unnecessary rerendering.

Only mount/render Room Rate content when triggered/open, to avoid rendering overlays for every card in the listing simultaneously.

---

# Error Handling

- Handle missing/undefined optional fields gracefully without breaking the overlay layout.
- Handle the case where rate data fails to load (if fetched asynchronously by the parent) — confirm expected fallback UI with design if not covered in Figma.

---

# Empty States

- Define how the component renders when optional data (e.g. certain rate details) is not provided.

---

# Accessibility

- Modal/overlay must be keyboard accessible (focus trap, ESC to close, focus return to trigger button on close).
- Proper semantic HTML/ARIA roles for dialog/overlay content.
- Ensure color contrast matches Figma/Design System accessibility standards.

---

# Storybook

Create a complete Storybook implementation.

Treat Storybook as developer documentation.

Document:

- component purpose
- prop descriptions
- Sitecore integration (including translation/dictionary usage)
- expected data shape
- accessibility
- implementation notes
- how it integrates with Room Cards (trigger relationship)

---

# Storybook Stories

- Default open state
- Closed state
- With/without optional fields
- Long text / truncation edge cases
- Any other variants visible in Figma

---

# Storybook Controls

- Expose all relevant props as controls (rate data fields, isOpen, labels, etc.)

---

# Mock Data

- Provide realistic mock data matching the final data model / Sitecore field shape, including sample translated labels.

---

# Code Quality

Production-ready.

Strong typing.

No duplicated logic.

Reusable.

Readable.

Maintainable.

---

# Developer Notes

If there are inconsistencies between:

- Figma
- DynamicIcon
- Design System
- Existing Architecture (existing overlay/modal components, Room Cards)

document them before implementation.

Also document:

- Which existing components were reused (overlay/modal primitives, buttons, etc.)
- The chosen pattern for Sitecore label translation

---

# Final Validation

Before finishing, verify:

- Figma matches implementation.
- Overlay positioning relative to the triggering Room Card matches the combined Figma frame.
- Tailwind follows project conventions.
- Storybook covers all variants.
- Component is stateless (open/close/trigger state owned by parent).
- Sitecore integration is clean, including label translation.
- DynamicIcon is used correctly (icons sourced from existing assets only).
- No `any` types.
- No duplicated code — existing reusable components/primitives were reused where available.
- Missing icons are reported.
- Code is production-ready.

---

# Success Criteria

The resulting component should:

- be visually indistinguishable from the Figma
- correctly trigger and position itself below the Room Card that opened it, within a listing
- integrate seamlessly into the project
- use Tailwind CSS
- be stateless
- be Sitecore-ready (props + API driven, with label translation support)
- use DynamicIcon for every icon, sourced only from existing icon assets
- maximize reuse of existing components (overlay/modal primitives, etc.)
- include complete Storybook documentation
- be scalable for future enhancements
- no unnecessary interaction states or visual variants are introduced
