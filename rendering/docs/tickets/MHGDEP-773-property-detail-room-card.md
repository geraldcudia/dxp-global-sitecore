# Room Cards Component Implementation (Figma MCP)

## Objective

Implement the **Room Cards** component based on the Figma design, ready for Sitecore integration via props and API. The component must be pixel-perfect, reusable, and follow the existing Design System conventions.

---

# Figma

Figma reference:
https://www.figma.com/design/So0nWnnDqIiwBm6rl4UFMn/Design-Calibration?node-id=40000615-50841&m=dev

There is a similar existing component called **Property Card** — use it as a structural/architectural reference (props pattern, folder structure, Sitecore integration approach, styling conventions), but the **visual source of truth remains the Figma design above**. Do not simply copy Property Card's visual output.

---

# Working Process

1. Inspect the Property Card component's existing implementation (architecture, props, Sitecore integration pattern) as a reference.
2. Inspect the Room Cards frame in Figma using Figma MCP (see Figma Inspection section).
3. Identify differences between Property Card and Room Cards (layout, content, states, icons, data shape).
4. Implement Room Cards following the Component Architecture and API Design sections below.
5. Validate against the Final Validation checklist before completion.

---

# Scope

- New component: `RoomCards`
- Fully driven by props / Sitecore data source (no hardcoded content)
- Visual fidelity to Figma (pixel-perfect)
- Complete Storybook documentation
- Reuse existing tokens, icons, and utilities where applicable (reference: Property Card)

Out of scope:

- Changes to Property Card itself
- Any usage or import from the deprecated `/ui` folder

---

# Project Analysis

- Review the existing **Property Card** component implementation for conventions to reuse (folder structure, prop typing pattern, Sitecore field mapping, styling approach).
- Review existing Design System tokens (spacing, colors, typography, radius) to avoid introducing new ad-hoc values.
- Confirm with Figma inspection which tokens/icons already exist vs. which are missing.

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
- Sitecore JSS (props/data source driven)
- Storybook for documentation

---

# Component Architecture

- `RoomCards` should be a **stateless**, presentational component.
- Accept all content via props (title, description, price, images, amenities/icons, CTA, etc. — finalize exact fields after Figma + data inspection).
- Compose sub-elements (e.g. image, badge, price, CTA) as needed, following the same decomposition pattern used in Property Card where applicable.

---

# Component API Design

- Define a strongly-typed `RoomCardsProps` interface — no `any` types.
- Props should mirror the shape of the Sitecore data source / API response as closely as possible to minimize mapping logic.
- Follow the same prop-naming conventions used in Property Card for consistency across the codebase.

---

# Data Model

- Define the data model/type for a single Room Card item based on:
  - The fields visible in the Figma design
  - The Property Card data model as a structural reference
- Confirm final field names/types against the actual Sitecore content type and/or API contract before finalizing.

---

# Sitecore Integration

- Component must be Sitecore-ready: accept a Sitecore field/data source shape as props, with clean mapping to internal component props.
- Follow the same Sitecore integration pattern used in Property Card.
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

Reuse existing tokens where possible (check Property Card's token usage first).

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

Icons must come from our existing icon assets only — **do not generate new icons**.

If an icon cannot be found in the existing icon assets or is missing:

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

---

# Performance

Optimize rendering.

Avoid unnecessary rerenders.

Memoize where appropriate.

Avoid unnecessary rerendering.

---

# Error Handling

- Handle missing/undefined optional fields gracefully (e.g. missing image, missing price) without breaking layout.
- Follow the same error/fallback handling pattern as Property Card where applicable.

---

# Empty States

- Define how the component renders when optional data (e.g. badge, amenities, image) is not provided.

---

# Accessibility

- Proper semantic HTML (headings, alt text for images, accessible CTA/buttons/links).
- Ensure color contrast matches Figma/Design System accessibility standards.
- Keyboard navigable if interactive elements are present.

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

- Default state
- With/without optional fields (e.g. no image, no badge)
- Long text / truncation edge cases
- Any other variants visible in Figma

---

# Storybook Controls

- Expose all relevant props as controls (text fields, image URL, price, amenities list, etc.)

---

# Mock Data

- Provide realistic mock data matching the final data model / Sitecore field shape.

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
- Existing Architecture (Property Card)

document them before implementation.

---

# Final Validation

Before finishing, verify:

- Figma matches implementation.
- Tailwind follows project conventions.
- Storybook covers all variants.
- Component is stateless.
- Sitecore integration is clean.
- DynamicIcon is used correctly (icons sourced from existing assets only).
- No `any` types.
- No duplicated code.
- Missing icons are reported.
- Code is production-ready.

---

# Success Criteria

The resulting component should:

- be visually indistinguishable from the Figma
- integrate seamlessly into the project
- use Tailwind CSS
- be stateless
- be Sitecore-ready (props + API driven)
- use DynamicIcon for every icon, sourced only from existing icon assets
- include complete Storybook documentation
- be scalable for future enhancements
- no unnecessary interaction states or visual variants are introduced
