# PropertyListingContainer — Maps & Featured Stays Integration (Figma MCP)

## Objective

Integrate two existing components — `Maps` (atom) and `Carousel` (variant `autoplay-overlay`) — into `PropertyListingContainer`, matching the Figma design pixel-perfectly. Maps needs new mock marker data derived from listing data, and Featured Stays needs the Carousel wired in with the correct wrapper background color per Figma.

---

# Figma

Design source: https://www.figma.com/design/So0nWnnDqIiwBm6rl4UFMn/Design-Calibration?node-id=40000615-48829&m=dev

Node: `40000615-48829`

Use Figma MCP to inspect this node before implementing — do not rely on screenshots or assumptions.

---

# Working Process

1. Study the existing `PropertyListingContainer` architecture: composition pattern, props, Sitecore data shape, how existing sections are wired in.
2. Inspect the Figma node via Figma MCP for both the **Map** section and the **Featured Stays** section (typography, spacing, auto layout, constraints, effects, colors, radius).
3. Extend `Maps` mock data with marker entries derived from listing data.
4. Wire `Maps` into `PropertyListingContainer` at the correct section, passing marker data mapped from listings.
5. Wire `Carousel` (variant `autoplay-overlay`) into `PropertyListingContainer` for the Featured Stays section.
6. Set the Featured Stays wrapper background color to match Figma exactly.
7. Update Storybook stories for `PropertyListingContainer` to reflect both new/updated sections.
8. Run through Final Validation and Success Criteria before considering the task done.

---

# Scope

**In scope**

- Wiring `Maps` into `PropertyListingContainer`, with marker mock data based on listings.
- Wiring `Carousel` (`autoplay-overlay` variant) into `PropertyListingContainer` for Featured Stays.
- Featured Stays wrapper background color per Figma.
- Storybook story updates for `PropertyListingContainer` covering both sections.

**Out of scope**

- Rebuilding internals of `Maps` or `Carousel` — reuse the existing implementations/variants as-is.
- Any changes to the deprecated `/ui` folder.
- New icon assets beyond what `DynamicIcon` already supports.

---

# Project Analysis

Before writing any code, study:

- Existing `PropertyListingContainer` structure, props, and Sitecore data shape.
- Existing `Maps` atom: current API, mock data shape, marker rendering capability.
- Existing `Carousel`: available variants, specifically `autoplay-overlay` — its props and expected slide data shape.
- How other sections are already integrated into `PropertyListingContainer`, to keep the pattern consistent.

---

# Component Location

Container:
`DDSEA-MH-POC/rendering/src/mh-web-core/ui-kit/src/components/molecules/PropertyListingContainer`

Maps atom:
`DDSEA-MH-POC/rendering/src/mh-web-core/ui-kit/src/components/atoms/Maps`

Carousel atom:
`DDSEA-MH-POC/rendering/src/mh-web-core/ui-kit/src/components/atoms/Carousel`

Carousel: existing component — confirm current location in the project and reuse as-is (no relocation).

Do NOT import or reference anything from `/ui`.
The `/ui` folder is deprecated and will be removed.

---

# Technology

- React + TypeScript
- Tailwind CSS
- Sitecore JSS
- Storybook

---

# Component Architecture

- `PropertyListingContainer` stays stateless and composed of existing section components.
- Add/wire a **Map section** rendering the `Maps` atom, fed with marker data mapped from listing data.
- Add/wire a **Featured Stays section** rendering `Carousel` with `variant="autoplay-overlay"`, populated with featured listing items.
- Data flows down via props only — no new global/local state introduced in the container for this integration.

---

# Component API Design

- No new public props on `Maps` or `Carousel` themselves — reuse their existing APIs as-is.
- If `PropertyListingContainer` needs new props to receive listing/featured-stays data, follow existing prop-typing conventions in the container (typed interfaces, no `any`).

---

# Data Model

**Maps marker mock data** — shape to match whatever `Maps` already expects (e.g. `id`, `lat`/`lng`, `price`, `title`). Only extend the mock dataset with listing-derived markers; do not change the marker type unless the current `Maps` API genuinely cannot support what's needed (document under Developer Notes if so).

**Featured Stays / Carousel slide data** — shape aligned to the existing `Carousel` `autoplay-overlay` slide item type (e.g. image, title, price, badge, link).

---

# Sitecore Integration

`PropertyListingContainer` consumes Sitecore-shaped listing data and maps it into `Maps` marker props and `Carousel` slide props. Sitecore-specific types/fields should not leak into `Maps` or `Carousel` themselves — mapping happens at the container level.

---

# Figma Inspection

Use Figma MCP on node `40000615-48829`.

Inspect specifically:

- **Featured Stays section:** wrapper background color, section spacing/padding, carousel card layout, overlay content styling.
- **Map section:** sizing, spacing, surrounding padding, any marker styling shown in the design.

Also inspect generally:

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

Match Figma exactly, in particular:

- Featured Stays wrapper background color
- Section spacing/padding around Maps and Carousel
- Carousel card sizing and overlay content alignment

Target: 1–2px tolerance.

---

# Styling

Use Tailwind CSS.

Reuse existing tokens where possible. Only introduce a new token/utility if it's genuinely missing from the current design system, and document it under Developer Notes.

---

# Assets

No new static assets expected — Carousel images are sourced from listing data (Sitecore media). Maintain dimensions, aspect ratio, and quality as provided.

---

# Icons

Render only through `DynamicIcon` (e.g. map pin icon, carousel navigation arrows).

If an icon required by the Figma design cannot be exported or is missing from `DynamicIcon`:

Stop. List all missing icons. Do not substitute placeholder icons.

---

# Responsiveness

Respect Figma Auto Layout for both the Map and Featured Stays sections across breakpoints.

Prevent:

- layout shifts
- overflow
- stretched markers/cards

---

# Performance

Memoize marker/slide data transformations where appropriate.

Avoid unnecessary re-renders when `PropertyListingContainer` re-renders.

---

# Error Handling

Handle missing/empty listing data gracefully for both sections without breaking layout (e.g. no markers, no featured items).

---

# Empty States

- Define what `Maps` renders when there are zero markers.
- Define what the Featured Stays section renders when there are zero featured listings — check whether the container already has a convention for hiding empty sections, and follow it.

---

# Accessibility

- **Carousel (`autoplay-overlay`):** pause-on-hover/focus, accessible nav controls, alt text on images.
- **Maps:** accessible labels on markers if they're interactive.

---

# Storybook

Create/update a complete Storybook implementation for `PropertyListingContainer` covering the new sections. Treat Storybook as developer documentation.

Document:

- component purpose
- prop descriptions
- Sitecore integration
- expected data shape for Maps markers and Carousel slides
- accessibility
- implementation notes

---

# Storybook Stories

- Update the default/main story to include populated Maps markers and Featured Stays carousel.
- Add a story for the empty state (no markers / no featured stays), if the container defines one.

---

# Storybook Controls

Expose any new relevant props as controls. If no new props were added, document Maps/Carousel data shape via args/description instead.

---

# Mock Data

- Extend the `Maps` mock data file with marker entries derived from listing mock data (coordinates + whatever fields `Maps` requires).
- Add/confirm Featured Stays mock items matching the Carousel `autoplay-overlay` slide shape.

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

Document here any inconsistencies found between:

- Figma vs. existing `Maps`/`Carousel` capabilities
- `DynamicIcon` availability vs. icons needed
- Existing `PropertyListingContainer` architecture vs. what's required for this integration

---

# Final Validation

Before finishing, verify:

- Figma (node `40000615-48829`) matches implementation.
- Featured Stays wrapper background color matches Figma exactly.
- Tailwind follows project conventions.
- Storybook covers Maps and Featured Stays, including empty states.
- `PropertyListingContainer` remains stateless.
- Sitecore integration is clean.
- `DynamicIcon` is used correctly for any icons.
- No `any` types.
- No duplicated code.
- Missing icons (if any) are reported.
- Code is production-ready.

---

# Success Criteria

The resulting integration should:

- be visually indistinguishable from the Figma (node `40000615-48829`)
- correctly render Maps markers based on listing mock data
- correctly render Featured Stays via the Carousel `autoplay-overlay` variant with the Figma-matched wrapper background color
- integrate seamlessly into `PropertyListingContainer`
- use Tailwind CSS
- be stateless
- be Sitecore-ready
- use `DynamicIcon` for every icon
- include complete, updated Storybook documentation
- be scalable for future enhancements
- introduce no unnecessary interaction states or visual variants
