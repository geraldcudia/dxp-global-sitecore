# PropertyDetailContainer Component Implementation (Figma MCP)

## Objective

Implement `PropertyDetailContainer`, a new molecule component that assembles the full Property Detail page section, combining a shared Header/SearchPanel (reused from `PropertyListingContainer`) with new Property Detail-specific content: summary, room filter, and room listing (with Room Detail and Room Rate modals).

---

# Figma

Design Calibration file:
https://www.figma.com/design/So0nWnnDqIiwBm6rl4UFMn/Design-Calibration?node-id=40000686-16295&m=dev

Node: `40000686-16295`

---

# Working Process

1. Inspect the Figma node via Figma MCP (see "Figma Inspection" below) — no screenshots. Pay particular attention to the exact Auto Layout gap/spacing between `RoomCards` items — must be pulled from Figma directly, not assumed.
2. Cross-reference existing `PropertyListingContainer` implementation for Header and SearchPanel — reuse the **exact same implementation pattern** used there (same composition approach), do not rebuild or introduce a new pattern.
3. Review existing atom components — `RoomCards`, `RoomDetail`, `RoomRate`, `RoomDetailFilter` — located at `rendering/src/mh-web-core/ui-kit/src/components/atoms`. Confirm their current props/data contracts before designing `PropertyDetailContainer`'s data model.
4. Identify and document any structural or token differences between Figma and the existing architecture before writing code (see "Developer Notes").
5. Build `PropertyDetailContainer` following the section order defined in "Component Architecture".
6. Wire up `RoomCards` to `RoomDetail` and `RoomRate` modals.
7. Build `mock-data.json` for local/Storybook data.
8. Write Storybook stories covering all states/variants, including the empty state.
9. Run through "Final Validation" checklist before considering the task complete.
10. If anything is ambiguous or not covered by Figma/existing architecture, **stop and confirm before implementing.**

---

# Scope

In scope:

- New `PropertyDetailContainer` molecule component.
- Reuse of existing Header and SearchPanel from `PropertyListingContainer` (no duplication of logic/markup).
- New sub-sections: `PropertyDetailSummary`, `PropertyListingFilter` (RoomDetailFilter variant), `RoomCards` list.
- Integration of `RoomCards` with `RoomDetail` modal and `RoomRate` modal overlay.
- `mock-data.json` for the component.
- Storybook documentation.

Out of scope:

- Any changes to `/ui` (deprecated, do not import/reference).
- Rebuilding Header/SearchPanel logic — reuse only.
- New icons not present in `DynamicIcon`.

---

# Project Analysis

- Reference implementation: `PropertyListingContainer` (existing molecule) — reuse Header and SearchPanel from here directly.
- Divergence from `PropertyListingContainer` is isolated to: top content (`PropertyDetailSummary`), filter (`PropertyListingFilter` using the `RoomDetailFilter` variant), and the listing itself (`RoomCards` instead of property listing cards).
- **Header/SearchPanel reuse pattern: mirror exactly how `PropertyListingContainer` currently implements/composes Header and SearchPanel.** Follow the existing convention as-is — no new wrapper/pattern introduced.
- `RoomCards`, `RoomDetail`, `RoomRate`, and `RoomDetailFilter` already exist as atom components in:
  ```
  rendering/src/mh-web-core/ui-kit/src/components/atoms
  ```
  These are to be reused/composed, not rebuilt. Review their existing prop contracts first and conform `PropertyDetailContainer`'s data model to them (rather than inventing new shapes).

---

# Component Location

Create the component under:

```
DDSEA-MH-POC/rendering/src/mh-web-core/ui-kit/src/components/molecules/PropertyDetailContainer
```

Do NOT import or reference anything from `/ui`.

The `/ui` folder is deprecated and will be removed.

---

# Technology

- React + TypeScript
- Tailwind CSS (reuse existing design tokens)
- Storybook for documentation
- Sitecore JSS integration (component authorable via Sitecore where applicable)

---

# Component Architecture

`PropertyDetailContainer` renders, top to bottom:

1. **Header** — reused from `PropertyListingContainer` (identical behavior/markup).
2. **SearchPanel** — reused from `PropertyListingContainer` (identical behavior/markup).
3. **PropertyDetailSummary** — new section, top content area specific to Property Detail (per Figma).
4. **PropertyListingFilter** — using the `RoomDetailFilter` variant.
5. **RoomCards** — list of room cards. Cards must have consistent spacing between each card (not just the first card styled/spaced — every card in the list follows the same spacing rule).

Modals triggered from within `RoomCards`:

- **RoomDetail** — modal, triggered via the "View Room Details" link on each room card.
- **RoomRate** — modal overlay, triggered via the "Show Room Rate" button on each room card.

Component must remain stateless where possible (state for modal open/close and filter selection may live locally in the container or be lifted per existing project conventions — confirm if unclear).

---

# Component API Design

To be defined once Figma inspection and existing `RoomCards`/`RoomDetail`/`RoomRate`/`PropertyListingFilter` (RoomDetailFilter variant) prop shapes are confirmed. At minimum, `PropertyDetailContainer` should accept:

- Sitecore datasource/fields for Header, SearchPanel, and PropertyDetailSummary content.
- Room listing data (array) to render `RoomCards`.
- Filter configuration/options for `PropertyListingFilter` (RoomDetailFilter variant).

Confirm final prop typing against existing `PropertyListingContainer` prop patterns to stay consistent.

---

# Data Model

Data shape driven by `mock-data.json` located at:

```
.../molecules/PropertyDetailContainer/mock-data.json
```

Must include:

- Property detail summary content.
- Filter options (RoomDetailFilter variant).
- Room list — each room item with the fields required by `RoomCards`, `RoomDetail`, and `RoomRate`.

Exact schema to be finalized after Figma inspection and after reviewing existing `RoomCards` / `RoomDetail` / `RoomRate` data contracts (if they already exist elsewhere in the codebase — reuse those shapes rather than inventing new ones).

---

# Sitecore Integration

Follow the same Sitecore integration pattern as `PropertyListingContainer` (fields/datasource structure), applied to the new sections (`PropertyDetailSummary`, `PropertyListingFilter`, `RoomCards`). Confirm field names/datasource template once available.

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

---

# Assets

Export assets directly from Figma.

Maintain:

- dimensions
- aspect ratio
- quality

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

Room card spacing must remain consistent across breakpoints.

---

# Performance

Optimize rendering.

Avoid unnecessary rerenders.

Memoize where appropriate.

Avoid unnecessary rerendering.

Modal state (RoomDetail/RoomRate) should not trigger rerender of the full room list.

---

# Error Handling

- Handle empty/missing room data gracefully (see "Empty States").
- Handle missing filter options without breaking the filter UI.
- Modal open/close failures should not break the underlying page.

---

# Empty States

- When `RoomCards` has no data (no rooms at all, or no results after filtering): do **not** simply render nothing — show an explicit empty state so the user understands the result rather than seeing a blank/broken-looking section.
- Recommended default (if Figma has no explicit empty-state design for this node): a simple centered message inside the listing area, e.g. **"No rooms available"** (or **"No data to display"**), optionally with a supporting line like "Try adjusting your filters." No illustration/icon unless Figma specifies one — keep it minimal and consistent with other empty states already used elsewhere in the design system, if any exist.
- Check Figma for whether an empty-state variant already exists for this node; if yes, follow it exactly. If not, use the recommended default above and flag it in "Developer Notes" as a defaulted decision (not from Figma) for design review.

---

# Accessibility

- Modals (`RoomDetail`, `RoomRate`) must trap focus, be dismissible via keyboard (Esc), and restore focus to the trigger element on close.
- "View Room Details" link and "Show Room Rate" button must be accessible via keyboard and screen reader with clear labeling.
- Filter controls must be keyboard-navigable with proper labeling.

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

At minimum:

- Default (full page composition: Header + SearchPanel + PropertyDetailSummary + PropertyListingFilter + RoomCards).
- RoomCards with multiple rooms (verifying spacing between cards).
- RoomDetail modal open state.
- RoomRate modal open state.
- Empty state (no rooms).

---

# Storybook Controls

Expose controls for:

- Room list data (via `mock-data.json`).
- Filter options (RoomDetailFilter variant).
- Toggling modal open states for RoomDetail/RoomRate (for documentation/testing purposes).

---

# Mock Data

Location:

```
.../molecules/PropertyDetailContainer/mock-data.json
```

Must cover all fields consumed by `PropertyDetailSummary`, `PropertyListingFilter` (RoomDetailFilter), `RoomCards`, `RoomDetail`, and `RoomRate`.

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
- Existing Architecture

document them before implementation.

Confirmed decisions:

1. Header/SearchPanel: reuse the same implementation approach as `PropertyListingContainer` — no new pattern.
2. `RoomCards`, `RoomDetail`, `RoomRate`, `RoomDetailFilter` already exist as atoms at `rendering/src/mh-web-core/ui-kit/src/components/atoms` — reuse them, do not rebuild.
3. Empty state: show a "No rooms available" / "No data to display" style message when `RoomCards` has no data, rather than rendering nothing (see "Empty States"). Treated as a default decision pending Figma/design confirmation of an explicit empty-state variant.

Still to be checked directly in Figma during inspection (not assumed):

1. Exact spacing/gap value between room cards (Auto Layout gap).
2. Whether an explicit empty-state design exists for the `RoomCards` section in this node.

---

# Final Validation

Before finishing, verify:

- Figma matches implementation.
- Tailwind follows project conventions.
- Storybook covers all variants.
- Component is stateless.
- Sitecore integration is clean.
- DynamicIcon is used correctly.
- No `any` types.
- No duplicated code.
- Missing icons are reported.
- Header and SearchPanel are reused identically from `PropertyListingContainer` (no duplicated markup/logic).
- Room cards have consistent spacing across the full list.
- "View Room Details" correctly triggers the `RoomDetail` modal.
- "Show Room Rate" correctly triggers the `RoomRate` modal overlay.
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
- be scalable for future enhancements
- reuse Header and SearchPanel from `PropertyListingContainer` without duplication
- correctly integrate `RoomDetail` and `RoomRate` modals into `RoomCards`
- no unnecessary interaction states or visual variants are introduced
