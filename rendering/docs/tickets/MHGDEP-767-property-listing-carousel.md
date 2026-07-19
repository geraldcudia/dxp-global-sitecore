# Carousel Component Implementation (Figma MCP)

## Objective

Create a production-ready React Carousel component from the selected Figma design using Figma MCP.

The component must match the Figma design as closely as possible while following the project's existing architecture and coding conventions.

The component should be designed as a reusable, stateless design-system component that is ready for future Sitecore integration.

---

# Figma

Base component frame:
@https://www.figma.com/design/So0nWnnDqIiwBm6rl4UFMn/Design-Calibration?node-id=40000402-34925&m=dev

Variant frames:

- **Autoplay Overlay** — autoplay, overlay header, no arrows: @https://www.figma.com/design/So0nWnnDqIiwBm6rl4UFMn/Design-Calibration?node-id=40000154-82317&m=dev
- **Split** — split layout with counter (overview): @https://www.figma.com/design/So0nWnnDqIiwBm6rl4UFMn/Design-Calibration?node-id=40000154-82321&m=dev
- **Split** — split layout with counter (detail): @https://www.figma.com/design/So0nWnnDqIiwBm6rl4UFMn/Design-Calibration?node-id=40000154-82324&m=dev
- **Variable Width** — variable-width images with arrows: @https://www.figma.com/design/So0nWnnDqIiwBm6rl4UFMn/Design-Calibration?node-id=40000154-82322&m=dev
- **Spotlight** — spotlight layout with header and counter: @https://www.figma.com/design/So0nWnnDqIiwBm6rl4UFMn/Design-Calibration?node-id=40000154-82325&m=dev
- **Badge & Price Overlay** — autoplay badge overlay with price: @https://www.figma.com/design/So0nWnnDqIiwBm6rl4UFMn/Design-Calibration?node-id=40000609-13146&m=dev

**Build priority: Split and Spotlight (both handled by `CarouselSpotlight`) first.** Autoplay Overlay, Variable Width, and Badge & Price Overlay (`Carousel` grid) come after.

---

# Carousel Variants

The work covers **two separate components**, since Split's structure (2-column, single item at a time, arrow + counter navigation) differs fundamentally from the multi-card grid used by Autoplay Overlay, Variable Width, and Badge & Price Overlay. Inspect each frame individually via Figma MCP before implementation — the descriptions below are a starting reference, not a substitute for exact spacing, typography, and breakpoint values from Figma.

## `CarouselSpotlight` — single-item layouts with counter (Split & Spotlight)

A separate component from `Carousel`, since both layouts navigate one "current" item at a time via arrow + counter, rather than freely scrolling a multi-card grid. Exposes a `layout` prop for its two visual modes:

- `"split"` **(Split)**: only one card is ever rendered/visible at a time.
- `"spotlight"` **(Spotlight)**: multiple cards are visible at once, but only the current one is spotlighted/expanded — see below.

Build this component first (see Figma section).

### Split — `layout="split"`

**Features**: two-column layout, single item at a time, manual arrow + counter navigation anchored to the bottom of the text column, no autoplay.

- Two-column layout:
  - **Left**: card image. Size/aspect ratio is configurable per item.
  - **Right**: text column, made of two independent groups (not one single centered block):
    - **Content group** — title at the top, then a description block with two lines of differing emphasis (one large line and one small line — a heading + supporting line, not a single plain paragraph), then a link. This group is vertically centered as a unit within the space above the navigation.
    - **Navigation group** — left arrow, numeric counter (e.g. `1/3`), right arrow. Pinned to the very bottom of the column, centered horizontally. This is separate from the content group above and is NOT part of its vertical centering — it always stays at the bottom regardless of how tall the content group is.
- Single item shown at a time.
- Navigation lives inside the right (text) column, at the bottom — it is NOT centered under the whole two-column block/carousel, and it is NOT vertically centered alongside the title/description/link.
- No autoplay — navigation is manual via the arrows.

### Spotlight — `layout="spotlight"`

**Features**: multi-card row with one center card enlarged/spotlighted and its neighbors peeking at the edges, manual arrow + counter navigation, no autoplay.

Three cards are visible at once: the spotlighted (active) card in the center, and one neighboring card partially visible ("peeking") on each side.

- **Peek cards (left & right neighbors)**: only partially visible — roughly half of each card shows, cut off at the container edge. The visible portion shows only the large heading/title line and the smaller subtitle (e.g. hotel name); no image enlargement, no description, no link, no icon.
- **Spotlighted (active, center) card**: fully visible, and the image enlarges **downward only** — the top edge of the card stays aligned/fixed with the peek cards' top edge (all cards share the same top line), and only the bottom extends further down, giving a "dropping down" impression rather than growing upward or from the center. The full content stack appears:
  - Large heading/title text
  - Smaller subtitle text (e.g. hotel name)
  - Description
  - Link
  - A small triangle/pointer indicator icon below the link

Additional structure:

- **Header** (shared across the whole `CarouselSpotlight` instance, not per-item): two-line header — smaller line on top, larger line below — plus a link (e.g. "See all"), positioned above the row of cards.
- Navigation sits below the row, centered: left arrow, numeric counter, right arrow. The counter's denominator is the **total number of items** (e.g. `1/5` for 5 total items), not the number of cards visible at once (which is fixed at 3). Arrows move which card is spotlighted (next/previous); since the spotlighted card is always centered, this effectively shifts the whole row so the new active card lands in the center.
- No autoplay.

**Confirm via Figma MCP**: exact easing/duration for the downward-enlarge transition between spotlighted/peek states, and how the row re-centers (animates or snaps) when the active card changes.

### Icon note

The small triangle/pointer icon in Spotlight's active card should come from the project's existing dynamic icon system if one exists. **Before implementing, check whether a matching icon already exists in that system — if not, stop and flag it so a custom icon can be generated, rather than approximating with a generic icon or an inline SVG guess.**

## `Carousel` — multi-card grid (Autoplay Overlay, Variable Width & Badge & Price Overlay)

Shares one component with a `variant` prop, since all three are the same horizontal-scroll, multi-card grid shape and differ only in autoplay/navigation/overlay-content/image-width behavior.

### Autoplay Overlay — `variant="autoplay-overlay"`

**Features**: autoplay, no arrows, no pagination, two-line eyebrow+title section header, text overlaid on each card image.

- Two-line section header: a smaller eyebrow/label line above a larger title line (likely an `h1`-level heading), laid out horizontally.
- Portrait, fixed-aspect-ratio card images with a gap between cards.
- Text is overlaid directly on each card image: a smaller line near the top (e.g. property/item count) and a larger line near the bottom (e.g. title/description).
- Autoplay is enabled.
- No arrow navigation and no visible pagination controls.

### Variable Width — `variant="variable-width"`

**Features**: manual arrow navigation (no autoplay), non-uniform/variable image widths per card.

- Visually similar to Autoplay Overlay (portrait images, gap between cards), but image widths are NOT fixed/uniform — some cards are wider than others rather than a standard portrait rectangle.
- Left/right arrow navigation controls are placed below the image row.
- No autoplay.

### Badge & Price Overlay — `variant="badge-price-overlay"`

**Features**: autoplay, no arrows, customizable badge label overlay, price line with per-item value/currency.

- Same navigation model as Autoplay Overlay: autoplay enabled, no arrow buttons, no visible pagination.
- Overlay text on each card image, top: a small badge/label (e.g. "Most Popular"). This label must be customizable per item, not hardcoded to "Most Popular" — that's just the default/example value.
- Overlay text on each card image, bottom: a large subtitle line (roughly `h2`-level) — e.g. the hotel/property title.
- Below the subtitle, a price line, e.g. `From 12,500 THB / night`:
  - `"From"` and `"/ night"` can be defaulted as static text.
  - The price value and currency are props (per item), not hardcoded.

## Cross-component implications

- Keep the underlying scroll/index-management logic reusable where it genuinely overlaps (e.g. a shared `useCarouselNavigation`-style hook or shared arrow-button component), even though `Carousel` and `CarouselSpotlight` are separate components with separate layouts.
- Within `CarouselSpotlight`, share the arrow+counter navigation UI and index logic between `split` and `spotlight` layouts — only the content block (2-column vs multi-card-with-spotlight) differs.
- Confirm exact autoplay interval, arrow styling, counter formatting, and the header/link behavior in Spotlight per frame via Figma MCP — these are not specified in Figma at a level of detail that can be assumed from description alone.

---

## Scope

Focus ONLY on the Carousel component.

Do NOT implement:

Page layout
Hotel details page
Search
Filters
Booking flow
Other surrounding sections

Implement only:

Carousel section
Header section
Carousel layout
Card rendering
Carousel navigation (if defined in Figma)

---

# Working Process

Work incrementally instead of generating everything immediately.

Follow this order:

Inspect the existing project.
Inspect the Figma using Figma MCP.
Identify reusable existing components.
Plan the component architecture.
Report any missing assets or assumptions.
Implement the Carousel component.
Implement Storybook.
Perform a final review against Figma.

Do not skip any step.

If anything is missing, stop and report it instead of making assumptions.

---

# Scope

Focus ONLY on the Carousel component.

Do NOT implement:

- Page layout
- Navigation
- Search
- Filters
- Hotel detail page
- Other surrounding sections

Implement only:

- Section header
- Horizontal carousel
- Cards

---

# Project Analysis

Before writing code, inspect the project and determine:

- Framework
- Styling conventions
- Folder structure
- Design system
- Existing reusable components
- Existing Card components
- Existing Carousel implementation
- Existing Property Card component
- Existing Header/Section Title component
- Existing Typography component
- Existing Storybook conventions
- Utility functions

Follow the existing project architecture.

Do NOT introduce a new styling approach.

---

# Component Location

Create the components under:

atoms/
Carousel/
atoms/
CarouselSpotlight/

Do NOT import or reference anything from /ui.

The /ui folder is deprecated and will be removed.

---

# Technology

Use:

- React
- TypeScript
- Tailwind CSS

Reuse existing project dependencies whenever possible.

---

# Component Architecture

Prioritize maintainability.

Avoid placing everything inside a single component.

Suggested structure:

atoms/
Carousel/
├── Carousel.tsx
├── Carousel.types.ts
├── Carousel.stories.tsx
├── mockData.ts
└── index.ts

atoms/
CarouselSpotlight/
├── CarouselSpotlight.tsx
├── CarouselSpotlight.types.ts
├── CarouselSpotlight.stories.tsx
├── mockData.ts
└── index.ts

If the project already follows another convention, follow that instead.

`Carousel` handles the multi-card grid variants (Autoplay Overlay, Variable Width, Badge & Price Overlay) via a `variant` prop. `CarouselSpotlight` is a separate component handling the Split and Spotlight layouts via a `layout` prop, since their structure (single/centered item at a time) is fundamentally different from the grid layout.

Both should be implemented as generic layout components that are independent of any specific content type.

They should accept their content through composition (e.g. `children`) rather than being coupled to Property Cards or any specific data type, where practical.

Extract any genuinely shared logic (e.g. index/navigation state management, the arrow-button control) into a shared hook or component rather than duplicating it between `Carousel` and `CarouselSpotlight`.

The components should be reusable across multiple experiences within the design system.

Leverage existing reusable components wherever possible, including:

- Section Header
- Property Card
- Existing navigation controls (if available)

Avoid duplicating functionality that already exists within the design system.

The Carousel section should be composed by combining the reusable `Carousel` or `CarouselSpotlight` layout component with existing components such as the Section Header and Property Card, rather than embedding those implementations inside the layout component itself.

---

# Reusability

Maximize reuse of existing design system components.

Prefer composing existing components rather than rebuilding UI from scratch.

Examples include:

- Typography
- Section Header
- Carousel
- Card
- Image
- Button
- Link

Only create new components when an appropriate reusable component does not already exist.

---

# Component Layout

The Carousel section contains:

- Header Title
- Horizontal carousel of cards

The Header Title should reuse the project's existing heading component whenever possible.

---

# Carousel Layout

This section applies to the `Carousel` component (multi-card grid: Autoplay Overlay, Variable Width, and Badge & Price Overlay). For the single/centered-item layouts, see `CarouselSpotlight` under Carousel Variants.

Implement a horizontally scrollable carousel.

Number of visible cards must be configurable, not hardcoded — expose a `visibleCards` prop (number, default `3` to match Figma). Consumers can override it for other experiences within the design system.

Default layout:

- `visibleCards` defaults to 3 on desktop, unless Figma specifies otherwise per breakpoint
- Cards centered within the container
- Equal left and right margins matching the Figma
- 24px spacing between cards
- Horizontal scrolling
- Respect Figma Auto Layout

Autoplay Overlay and Badge & Price Overlay use fixed/uniform card widths; Variable Width uses variable card widths per Figma.

Match the Figma layout as closely as possible for each variant.

---

# Responsive Behavior

Define carousel behavior across breakpoints (do not assume 3 cards at every viewport):

- Desktop: `visibleCards` defaults to 3, as defined above, but is consumer-configurable
- Tablet: adjust default visible card count per Figma (e.g. 2 cards, or partial-peek of the next card)
- Mobile: adjust default visible card count per Figma (e.g. 1 card, or partial-peek of the next card)

If per-breakpoint `visibleCards` needs to be independently configurable (not just the desktop default), confirm that requirement — it changes `visibleCards` from a single number into a per-breakpoint config object.

If breakpoint behavior is not defined in Figma, stop and report it instead of assuming.

Maintain consistent spacing and margins at every breakpoint — do not let spacing collapse or scale arbitrarily.

---

# Navigation & Interaction

## `Carousel` (Autoplay Overlay, Variable Width & Badge & Price Overlay)

- **Autoplay Overlay**: autoplay enabled, no arrow buttons, no visible pagination.
- **Variable Width**: manual navigation only — left/right arrow buttons below the image row. No autoplay.
- **Badge & Price Overlay**: autoplay enabled, no arrow buttons, no visible pagination — same navigation model as Autoplay Overlay.

Baseline rules:

- Drag / swipe support on touch devices
- Native horizontal scroll with scroll-snap as a fallback/baseline where arrows are present
- Arrow buttons should be disabled (not hidden) at the start and end of the carousel
- Autoplay (Autoplay Overlay and Badge & Price Overlay) must be pausable on hover/focus and must not run when the component is off-screen
- Do not add autoplay or arrows that a given variant doesn't call for — each variant's navigation model is intentional per Figma, not interchangeable

## `CarouselSpotlight`

- Manual navigation only — left arrow, numeric counter, right arrow. No autoplay.
- **`split` layout**: navigation sits at the bottom of the right text column, centered within that column — not spanning the full two-column block, and not vertically centered alongside the title/description/link.
- **`spotlight` layout**: navigation sits below the full row of cards, centered. Counter denominator reflects total item count, not visible card count.
- Drag / swipe support on touch devices
- Arrow buttons should be disabled (not hidden) at the start and end of the item list

---

# Card Layout

Reuse the existing Card component if available.

Do not recreate a card that already exists in the project.

Each card should match the Figma for its variant.

The card image should:

- Use a portrait aspect ratio (Autoplay Overlay, Badge & Price Overlay) or variable width per Figma (Variable Width)
- Be vertically elongated
- Maintain the exact aspect ratio(s) defined in Figma per variant
- Preserve image quality without stretching or cropping beyond the intended design

Variant-specific card content:

- **Autoplay Overlay (`Carousel`)**: text is overlaid directly on the image — a smaller line near the top (e.g. item/property count) and a larger line near the bottom (e.g. title/description). Ensure sufficient contrast/scrim behind overlaid text for readability and accessibility.
- **Variable Width (`Carousel`)**: same treatment as confirmed in Figma, with variable image widths.
- **Badge & Price Overlay (`Carousel`)**: text overlaid directly on the image — a small customizable badge/label near the top (default example: "Most Popular"), a large subtitle near the bottom, and a price line below the subtitle (`From {price} {currency} / night`, with "From" and "/ night" defaulted and price/currency as props). Same contrast/scrim requirement as Autoplay Overlay.
- **Split (`CarouselSpotlight`)**: image and text are separate (not overlaid) — image on the left, text column (title, description, link, navigation) on the right. This content block belongs to `CarouselSpotlight`, not `Carousel`.

Reuse existing typography and spacing tokens.

Define a fallback/placeholder for the image when `imageUrl` fails to load or is not provided. Do not let a broken image collapse the card layout.

---

# Component API Design

Design the component as a reusable design-system component.

The public API should be:

- simple
- declarative
- reusable
- scalable

Avoid APIs tightly coupled to a single page.

Receive all content through props.

---

# Data Model

Create strong TypeScript interfaces.

Example:

```ts
// Carousel — multi-card grid (Autoplay Overlay, Variable Width & Badge & Price currency Overlay)
type CarouselVariant =
  | "autoplay-overlay"
  | "variable-width"
  | "badge-price-overlay";

interface CarouselItem {
  id: string;
  title: string;
  imageUrl: string;
  href?: string;
  description?: string; // used by the Autoplay Overlay variant
  overlayLabel?: string; // small top-overlay text, e.g. property/item count — used by the Autoplay Overlay variant

  // "badge-price-overlay" variant
  badgeLabel?: string; // small top overlay text, e.g. "Most Popular" (customizable, not hardcoded)
  price?: number; // used in the price line
  currency?: string; // e.g. "THB", used in the price line
  priceLabelPrefix?: string; // default "From", overridable
  priceLabelSuffix?: string; // default "/ night", overridable
}

interface CarouselProps {
  variant: CarouselVariant;
  title: string;
  items: CarouselItem[];
  visibleCards?: number; // default 3, per-breakpoint override may also be needed — confirm with Figma MCP
}

// CarouselSpotlight — single/centered-item layouts with counter (Split & Spotlight)
type CarouselSpotlightLayout = "split" | "spotlight";

interface CarouselSpotlightItem {
  id: string;
  title: string;
  imageUrl: string;
  href?: string;

  // "split" layout
  imageWidth?: number;
  imageHeight?: number;
  descriptionHeading?: string; // large description line
  descriptionSubtext?: string; // small description line

  // "spotlight" layout
  subtitle?: string; // e.g. hotel name
  description?: string;
}

interface CarouselSpotlightProps {
  layout: CarouselSpotlightLayout;
  items: CarouselSpotlightItem[];
  // "spotlight" layout only — shared header above all items, not per-item
  eyebrow?: string;
  sectionTitle?: string;
  sectionLink?: { label: string; href: string };
}
```

Confirm exact field names/shape with the Sitecore content model owner before finalizing — the shapes above are a starting point based on the described variants, not a confirmed contract.

Avoid using `any`.

---

# Sitecore Integration

The component should be completely stateless with respect to business/content data.

Assume all business data comes from Sitecore.

Receive everything through props.

Examples include:

- title
- items
- images
- links
- variant

Do not fetch data inside the component.

Local UI-only state (e.g. current slide index, autoplay timer) is acceptable and expected — "stateless" here means no data-fetching and no ownership of business/content data, not that the component can't manage its own internal presentation state.

---

# Responsiveness

Respect the Figma Auto Layout.

Prevent:

- layout shifts
- image stretching
- uneven spacing
- overflow issues

Maintain the intended card proportions across breakpoints.

---

# Styling

Use Tailwind CSS.

Reuse existing spacing, typography, colors, and tokens whenever possible.

Do not introduce new styling patterns.

---

# Assets

Export images and assets directly from Figma when required.

Maintain:

- dimensions
- aspect ratio
- quality

For icons (e.g. the triangle/pointer indicator in `CarouselSpotlight`'s spotlight layout), check the project's existing dynamic icon system first. If no matching icon exists there, stop and report it instead of approximating — a custom icon will need to be generated separately.

---

# Accessibility

Support:

- semantic HTML
- keyboard navigation
- accessible links
- meaningful alt text
- ARIA labels where appropriate

Follow the WAI-ARIA carousel pattern:

- `aria-roledescription="carousel"` on the container
- Arrow key navigation to move between slides when the carousel is focused
- Proper focus management when navigating (focus should not get lost or trapped)
- If autoplay is ever introduced, pause it on focus/hover and announce slide changes via a live region

---

# Performance

- Lazy-load card images (e.g. native `loading="lazy"`, or the project's existing image component if it handles this)
- Avoid layout shift while images load — reserve space using the defined aspect ratio
- Avoid rendering offscreen cards eagerly if the item list can be large

---

# Storybook

Create a complete Storybook implementation.

Treat Storybook as developer documentation.

Document:

- component purpose
- prop descriptions
- expected Sitecore data shape
- accessibility
- implementation notes

For each variant/layout, the Storybook description should clearly state its distinguishing features (navigation model, overlay content, layout shape) — e.g. "Badge & Price Overlay: autoplay, no arrows, customizable badge label, per-item price line" — so it's clear at a glance what sets it apart from the others.

---

# Storybook Stories

Create stories for:

## Carousel

- Default
- Autoplay Overlay — autoplay, no arrows, eyebrow + title overlay on image
- Variable Width — manual arrow navigation, non-uniform image widths
- Badge & Price Overlay — autoplay, customizable badge label + price line
- Single item
- Multiple items
- Empty state

## CarouselSpotlight

- Default (Split layout)
- Split — single item
- Split — multiple items with counter navigation
- Split — custom image size (ref: node-id=40000154-82324)
- Spotlight — with header and link
- Spotlight — multiple items with counter navigation and peek cards on both sides
- Empty state

---

# Storybook Controls

Expose controls for:

**Carousel**

- variant
- title
- items
- visibleCards

**CarouselSpotlight**

- layout
- items
- eyebrow, sectionTitle, sectionLink (spotlight layout)

---

# Mock Data

Create reusable mock data for both `Carousel` and `CarouselSpotlight` (both layouts).

Do not hardcode values inside stories.

Include:

- id
- title
- description / descriptionHeading / descriptionSubtext (per variant/layout)
- subtitle (CarouselSpotlight spotlight layout)
- overlayLabel (Carousel Autoplay Overlay variant)
- eyebrow (CarouselSpotlight spotlight layout header)
- badgeLabel, price, currency, priceLabelPrefix, priceLabelSuffix (Carousel Badge & Price Overlay variant)
- imageUrl, imageWidth, imageHeight (CarouselSpotlight split layout)
- href

---

# Code Quality

Production-ready.

Strong typing.

Reusable.

Readable.

Maintainable.

No duplicated logic.

---

# Developer Notes

If there are inconsistencies between:

- Figma
- Existing components
- Design System
- Project architecture

Document them before implementation.

Prioritize reusing existing components over creating new ones.

---

# Final Validation

Before finishing, verify:

- Matches the Figma.
- Existing reusable components are reused wherever possible.
- Tailwind follows project conventions.
- Storybook covers all variants.
- Component is stateless.
- Sitecore integration is clean.
- No `any` types.
- No duplicated code.
- Production-ready.

---

# Definition of Done

- [ ] Lint passes with no errors or warnings
- [ ] No console errors or warnings in Storybook or the app
- [ ] Storybook builds successfully and all stories render correctly
- [ ] Responsive behavior verified at desktop, tablet, and mobile breakpoints
- [ ] Keyboard navigation and screen reader behavior manually verified
- [ ] Image fallback/placeholder verified for broken/missing `imageUrl`
- [ ] No autoplay unless explicitly required and agreed upon
- [ ] Visual review against Figma completed (spacing, aspect ratio, typography)
- [ ] No `any` types, no duplicated logic
- [ ] PR reviewed and approved

---

# Success Criteria

The resulting components should:

- Match the Figma as closely as possible, for each variant/frame.
- Reuse existing project components whenever available.
- Provide `Carousel` supporting Autoplay Overlay (autoplay, overlay text, no arrows), Variable Width (variable-width images with arrows), and Badge & Price Overlay (autoplay badge overlay with customizable label and price line) via a single `variant` prop.
- Provide `CarouselSpotlight` supporting Split (2-column, single item at a time, arrows + counter anchored to the bottom of the text column) and Spotlight (multi-card row with center card enlarged/spotlighted, peek cards on both sides, arrows + counter) via a single `layout` prop.
- Share genuinely common logic (e.g. navigation/index state, arrow-button control) between the two components rather than duplicating it.
- Display a centered horizontal carousel for `Carousel`.
- Maintain 24px spacing between cards for `Carousel`.
- Include a reusable section header.
- Use portrait-oriented images matching the Figma (fixed for Autoplay Overlay, variable for Variable Width).
- Be fully stateless with respect to business/content data, while allowing local UI state for slide position/autoplay.
- Be Sitecore-ready.
- Include complete Storybook documentation covering both components and all variants.
- Be scalable for future enhancements.
