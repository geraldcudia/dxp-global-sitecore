# Room Detail Component Implementation (Figma MCP)

## Objective

Implement the **Room Detail** component as a modal (with a close button), triggered by the **"View Room Detail"** link on the **Room Cards** component. There is already an existing default Modal component (available in Storybook) — reuse and customize it rather than building a new modal from scratch. The component must be pixel-perfect against Figma — always refer back to Figma as the source of truth — reusable, stateless, and Sitecore-ready.

---

# Figma

Room Detail component reference:
https://www.figma.com/design/So0nWnnDqIiwBm6rl4UFMn/Design-Calibration?node-id=40000694-54425&m=dev

Related components (for consistency/reuse reference):

- Room Cards ticket (listing this modal is triggered from — "View Room Detail" link)
- Room Rate ticket (modal/overlay triggered from Room Cards)
- Existing default **Modal** component (available in Storybook) — this is the base component to reuse/customize for Room Detail

---

# Working Process

1. Review the existing default **Modal** component (Storybook) — its API, props, and current behavior — to understand what it already supports. Do not modify it.
2. Review the previously implemented **Room Cards** and **Room Rate** components for reusable patterns (Sitecore integration approach, translation handling, prop conventions). Do not modify them.
3. Inspect the Room Detail frame in Figma using Figma MCP (see Figma Inspection section).
4. Build `RoomDetail` by consuming/wrapping the default Modal via its existing props/API and composing content inside it to match Figma. All customization happens within `RoomDetail`'s own code only — not inside the Modal or any other existing component.
5. If the default Modal's existing API cannot support something needed (e.g. restricting close to the close-button only), do not edit the Modal — document the gap in Developer Notes and confirm the approach before proceeding.
6. Validate against the Final Validation checklist before completion.

---

# Scope

- New component: `RoomDetail`
- Built on top of the existing default **Modal** component (Storybook), customized to match Figma
- Rendered as a standard modal (centered/standard modal, not anchored like Room Rate), with a close button
- Triggered by the "View Room Detail" link inside `RoomCards`
- Closing behavior: **close button only** — do not add overlay-click-to-close or ESC-to-close unless the default Modal already provides it as standard behavior
- Fully driven by props / Sitecore data source (no hardcoded content)
- All labels/text must support Sitecore translation (dictionary/i18n), consistent with the pattern established in Room Rate
- Maximize reuse of existing components — especially the default Modal component
- Complete Storybook documentation

Out of scope:

- Changes to Room Cards' visual design itself (only the trigger integration point)
- Changes to Room Rate
- **Do NOT modify the existing default Modal component itself, or any other existing component.** Consume it as-is (via its existing props/API/composition/styling hooks) from within `RoomDetail` only. If the default Modal cannot support a requirement without being modified, stop and document it in Developer Notes instead of editing it.
- Any usage or import from the deprecated `/ui` folder

---

# Project Analysis

- Review the existing default **Modal** component (Storybook) in detail — its props/API, styling hooks, and how it currently handles close behavior — to determine how `RoomDetail` can consume it as-is (without modifying the Modal itself).
- Review `RoomCards` implementation to understand how the "View Room Detail" trigger/link is exposed, and how open/close state should be lifted/managed by the parent.
- Review the Sitecore translation/dictionary pattern established in Room Rate and apply the same pattern here.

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

- `RoomDetail` should be a **stateless**, presentational component — open/close state and "which room card triggered it" logic is owned by the parent (e.g. the Room Cards listing container), consistent with how Room Rate is managed.
- Built by consuming/wrapping the existing default **Modal** component via its existing props/API — do not modify the Modal component's source. All customization (content, layout, close button styling, etc.) lives inside `RoomDetail`'s own code.
- Rendered as a standard modal with a visible close button (per Figma), unlike Room Rate which is anchored below its triggering card.
- Close interaction is triggered only via the close button, using whatever mechanism the default Modal's existing API already exposes for this (e.g. a prop to control which close triggers are active). If the Modal doesn't support restricting close to the button only, do not modify the Modal — document this gap in Developer Notes and confirm the approach.
- Compose sub-elements as needed, keeping each piece small and reusable.

---

# Component API Design

- Define a strongly-typed `RoomDetailProps` interface — no `any` types.
- Accept an `isOpen`/visibility prop and an `onClose` callback, controlled by the parent — consistent with the Room Rate API pattern.
- Accept all label/text props as translatable values (Sitecore dictionary keys or resolved translated strings, following the same pattern used in Room Rate).
- Props should mirror the shape of the Sitecore data source / API response as closely as possible to minimize mapping logic.

---

# Data Model

- Define the data model/type for Room Detail content based on the fields visible in Figma (e.g. room images/gallery, title, description, amenities, specifications, CTA, etc. — finalize exact fields after Figma inspection).
- All user-facing label fields (headings, button text, section labels, etc.) must be modeled as translatable fields, not literals.
- Confirm final field names/types against the actual Sitecore content type and/or API contract before finalizing.

---

# Sitecore Integration

- Component must be Sitecore-ready: accept a Sitecore field/data source shape as props, with clean mapping to internal component props.
- All static labels must be sourced via Sitecore dictionary/translation, not hardcoded — reuse the same translation approach established in Room Rate.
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

Match Figma exactly. Always refer back to Figma as the source of truth for every value — do not guess or approximate from memory.

Requirements:

- spacing
- sizing
- typography
- colors
- shadows
- radius
- alignment
- icon usage (use the icon Figma specifies; if unavailable in `DynamicIcon`, use a temporary placeholder with a code comment and note it per the Icons section)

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

If an icon used in the Figma design cannot be found in `DynamicIcon` / existing icon assets:

- A placeholder icon may be used temporarily so the component isn't blocked.
- Add an inline code comment at the exact usage site, e.g. `// TODO: missing icon — replace with DynamicIcon name="<expected-icon-name>" once added to icon set`, stating the expected icon name based on Figma's naming/intent.
- **Note it clearly** in a dedicated "Missing Icons" list (in the PR description and/or Developer Notes) with: the icon's location/usage in the component, its expected name, and a reference/screenshot from Figma if possible, so it can be added to the icon set afterward.

---

# Responsiveness

Respect Figma Auto Layout.

Prevent:

- layout shifts
- overflow
- stretched markers

Ensure modal behaves correctly across breakpoints (e.g. full-screen on mobile if specified in Figma, centered on desktop).

---

# Performance

Optimize rendering.

Avoid unnecessary rerenders.

Memoize where appropriate.

Avoid unnecessary rerendering.

Only mount/render Room Detail content when triggered/open.

---

# Error Handling

- Handle missing/undefined optional fields gracefully without breaking the modal layout.
- Handle the case where room detail data fails to load (if fetched asynchronously by the parent).

---

# Empty States

- Define how the component renders when optional data (e.g. certain sections, gallery images) is not provided.

---

# Accessibility

- Modal must be keyboard accessible (focus trap, focus return to trigger link on close) — rely entirely on whatever keyboard behavior the default Modal component already provides; do not modify the Modal to add this.
- Close button must be clearly labeled/accessible (aria-label), and is the primary way to close the modal.
- Proper semantic HTML/ARIA roles for dialog content.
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
- which default Modal component was reused as the base, and what customizations were made

---

# Storybook Stories

- Default open state
- Closed state
- With/without optional fields (e.g. no gallery, no description)
- Long text / truncation edge cases
- Any other variants visible in Figma

---

# Storybook Controls

- Expose all relevant props as controls (room detail data fields, isOpen, labels, etc.)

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
- Existing Architecture (Room Cards, Room Rate, default Modal component)

document them before implementation.

Also document:

- How `RoomDetail` consumes the default Modal component (which props/API were used, styling passed in) — the Modal component itself is not modified
- Any limitations found in the default Modal's existing API (e.g. if it cannot restrict close to the close-button only without being modified) — flag these rather than editing the Modal
- The chosen pattern for Sitecore label translation (should match Room Rate)

---

# Final Validation

Before finishing, verify:

- Figma matches implementation.
- Tailwind follows project conventions.
- Storybook covers all variants.
- Component is stateless (open/close/trigger state owned by parent).
- Sitecore integration is clean, including label translation.
- DynamicIcon is used correctly (icons sourced from existing assets only).
- No `any` types.
- No duplicated code — the existing default Modal component was reused as-is (consumed via its API), not rebuilt.
- The default Modal component's source and any other existing component were not modified.
- Modal closes only via the close button (confirm no unintended close triggers were left enabled).
- Missing icons use a temporary placeholder with a code comment (expected icon name + location) and are noted in a dedicated list.
- Code is production-ready.

---

# Success Criteria

The resulting component should:

- be pixel-perfect against the Figma design
- correctly trigger as a modal from the "View Room Detail" link on Room Cards, closing only via the close button
- integrate seamlessly into the project
- use Tailwind CSS
- be stateless
- be Sitecore-ready (props + API driven, with label translation support)
- use DynamicIcon for every icon, sourced only from existing icon assets
- maximize reuse of the existing default Modal component by consuming it as-is, without modifying it or any other existing component
- include complete Storybook documentation
- be scalable for future enhancements
- no unnecessary interaction states or visual variants are introduced
