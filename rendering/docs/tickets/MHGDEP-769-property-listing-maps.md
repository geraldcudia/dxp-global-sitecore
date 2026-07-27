# Maps Component Implementation (Figma MCP)

## Objective

Create a production-ready React Maps component from the selected Figma design using **Figma MCP**.

The component must match the Figma design as closely as possible while following the project's existing architecture and coding conventions.

---

# Figma

https://www.figma.com/design/So0nWnnDqIiwBm6rl4UFMn/Design-Calibration?node-id=40000402-33107&m=dev

---

# Working Process

Work incrementally instead of generating everything immediately.

Follow this order:

1. Inspect the existing project.
2. Inspect the Figma using Figma MCP.
3. Plan the component architecture.
4. Report any missing assets or assumptions.
5. Implement the Maps component.
6. Implement reusable subcomponents.
7. Implement Storybook.
8. Perform a final review against Figma.

Do not skip any step.

If anything is missing, stop and report it instead of making assumptions.

---

# Scope

Focus ONLY on the Maps component.

Do NOT implement:

- Search bar
- Filters
- Hotel listing
- Cards
- Any surrounding UI

Implement only:

- Google Map
- Custom markers
- Zoom controls
- Marker overlays
- Map styling
- Marker variants
- Map variants

---

# Project Analysis

Before writing code, inspect the project and determine:

- Framework
- Styling solution
- Folder structure
- Design system
- Existing reusable components
- DynamicIcon implementation
- Icon registry
- Utility functions
- Existing Storybook conventions

Follow the existing project architecture.

Do NOT introduce a new styling approach.

---

# Component Location

Create the component under:

DDSEA-MH-POC/rendering/src/mh-web-core/ui-kit/src/components/atoms

Do NOT import or reference anything from `/ui`.

The `/ui` folder is deprecated and will be removed.

---

# Technology

Use:

- React
- TypeScript
- Tailwind CSS
- @vis.gl/react-google-maps

Do not replace the Google Maps library with another one.

---

# Component Architecture

Prioritize maintainability.

Avoid placing everything inside a single component.

Split responsibilities appropriately.

Suggested structure:

atoms/
Maps/
Maps.tsx
Maps.types.ts
MapMarker.tsx
CompactMarker.tsx
ZoomControls.tsx
mockData.ts
Maps.stories.tsx
index.ts

If the project already follows another convention, follow that instead.

---

# Component API Design

Design this component as a reusable design-system component.

The public API should be:

- simple
- declarative
- reusable
- scalable

Avoid APIs tightly coupled to one page.

Only the Compact Marker is supported in the current implementation.

The component should remain stateless and receive all data through props.

Design an intuitive public API that follows the project's existing React conventions.

---

# Data Model

Create strong TypeScript interfaces.

Example models:

- MapMarker
- RoomListing
- MapCenter
- MapVariant
- MarkerVariant

Avoid using `any`.

---

# Sitecore Integration

The component should be completely stateless.

Assume all business data comes from Sitecore.

Receive everything through props.

Examples include:

- apiKey
- mapId
- markers
- map center
- zoom
- latitude
- longitude
- callbacks

For local development, the component may temporarily fall back to values from `.env.local` when `apiKey` or `mapId` are not provided.

This fallback is intended only as a temporary development placeholder and can be removed once Sitecore integration is finalized.

Do not fetch data inside the component.

---

# Marker

Create a reusable Compact Marker component.

Displays:

- room rate (plain number, no symbol)
- currency code (uppercase, e.g. THB)
- optional NEW badge (overlapping, z-index above rate box)
- bottom anchor

The rate and currency code are shown in a single rounded rectangle: rate in 14px semibold, currency code in 12px normal uppercase, right-aligned.

Example:

5,000 THB

---

## Marker Anchor

Marker variants must include a bottom anchor (pointer) that precisely indicates the marker's geographic location on the map.

Requirements:

- Compact Marker must use the same anchor behavior.
- The anchor should remain centered regardless of marker size.
- The latitude/longitude should align with the tip of the anchor, not the center of the marker body.
- The anchor should visually match the Figma design.
- If the Figma uses a rounded capsule with a pointer, reproduce it exactly.
- Do not use the default Google Maps pin.
- The anchor should scale naturally with the marker without becoming distorted.

---

# Marker States

Only implement the states defined in the Figma.

Supported states:

- Default (ink background, white text, white anchor)
- NEW (optional brass badge overlapping the top of the rate box)

Do not introduce additional marker states such as:

- selected
- active
- pressed
- focused
- hover

unless they explicitly exist in the Figma.

---

# NEW / New Badge

Markers optionally display a badge above the rate.

Casing differs by variant:

- Compact marker: `New` (sentence case, brass bg, black text)

Controlled through the `isNew` prop.

---

# Marker Variants

Support the following marker variant:

### Compact Marker

The default marker displayed on the map.

Displays:

- room rate (plain number, e.g. "5,000")
- currency code (uppercase, e.g. "THB")
- optional New badge
- bottom anchor

The Compact Marker is rendered as a custom Google Maps marker that matches the Figma design.

Additional marker variants may be introduced in the future without requiring major architectural changes.

---

# Marker Shape

The marker body should be a rounded rectangle.

Requirements:

- Do NOT use a capsule or pill shape.
- Do NOT use the default Google Maps pin.
- Use the exact border radius defined in Figma.
- Maintain a rectangular appearance with rounded corners.
- The marker should resemble a floating card with a bottom anchor.
- The bottom anchor should point to the exact latitude/longitude.

---

# Marker Interaction

Marker behavior should follow the interaction shown in the Figma.

Interaction flow:

1. Render all markers as Compact Markers by default.

---

# Future Marker Variants

Architecture should support future variants such as:

- hotel
- cluster
- priceOnly

without major refactoring.

---

# Map Variants

Support:

- light
- dark

Expose this via props.

---

# Zoom Controls

Create custom zoom in/out controls.

Implementation:

- Dark ink pill container (`rounded-full`, `bg-base-brand`, `px-1.5 py-2`)
- Two white circle buttons (`h-7 w-7`, `rounded-full`, `bg-white`)
- Plus/minus icons rendered via DynamicIcon (`h-3 w-3`, `text-base-brand`)
- `gap-1.5` between buttons
- Positioned via `<MapControl position={ControlPosition.RIGHT_BOTTOM}>` with `mb-6 mr-6` offset
- Uses `useMap()` from @vis.gl/react-google-maps to programmatically adjust zoom

Requirements:

- bottom-right
- match Figma exactly
- disable Google default controls (`zoomControl={false}`)

---

# Environment Configuration

The Maps component should support two configuration sources for local development and Sitecore integration.

Priority order:

1. `apiKey` and `mapId` passed via component props (Sitecore).
2. Fallback to `.env.local` during development.

Example:

```env
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
NEXT_PUBLIC_GOOGLE_MAP_ID=your_google_map_id
```

Requirements:

- Do not hardcode credentials.
- Prefer values passed through props.
- Use `.env.local` only as a temporary development fallback.
- The environment fallback can be removed once Sitecore integration is finalized.

---

# Google Maps Setup

Use `@vis.gl/react-google-maps`.

The component should support both:

- `apiKey` provided via props
- `mapId` provided via props

For local development only, both values may temporarily fall back to:

```env
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=...
NEXT_PUBLIC_GOOGLE_MAP_ID=...
```

The component should automatically use:

- props when available
- otherwise `.env.local`

This fallback exists only as a temporary placeholder until Sitecore integration is completed.

Do not hardcode credentials.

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

Export SVG icons.

Register every icon inside DynamicIcon.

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

---

# Performance

Optimize rendering.

Avoid unnecessary rerenders.

Memoize where appropriate.

Avoid unnecessary map rerendering.

---

# Error Handling

Gracefully handle:

- invalid coordinates
- empty marker list
- missing image
- missing room rate

---

# Empty States

Support:

- no markers
- invalid location
- no hotels

---

# Accessibility

Support:

- keyboard navigation
- focus states
- ARIA labels
- semantic HTML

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

Storybook should automatically provide the Google Maps `apiKey` and `mapId` using the same fallback logic (props first, then `.env.local`) so the component can be tested without additional configuration.

---

# Storybook Stories

Create stories for:

## Maps

- Light variant
- Dark variant
- Single hotel
- Multiple hotels
- Empty (no markers)
- Missing API key (fallback)
- Invalid center

## CompactMarker

- Default
- Compact + NEW

## ZoomControls

- Default (isolated with decorator)

---

# Storybook Controls

Expose controls for:

- variant (light / dark)
- rate
- currencyCode
- isNew
- zoom
- center
- markers

---

# Mock Data

Create reusable mock data.

Do not hardcode values inside stories.

Include:

- id
- latitude
- longitude
- rate
- currencyCode
- imageUrl (optional)
- title (optional)
- description (optional)
- isNew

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

---

# Final Validation

Before finishing, verify:

- Figma matches implementation.
- Tailwind follows project conventions.
- Storybook covers all variants.
- Component is stateless.
- Sitecore integration is clean.
- DynamicIcon is used correctly.
- Google Maps follows best practices.
- No `any` types.
- No duplicated code.
- Missing icons are reported.
- Code is production-ready.

---

# Success Criteria

The resulting Maps component should:

- be visually indistinguishable from the Figma
- integrate seamlessly into the project
- use Tailwind CSS
- use @vis.gl/react-google-maps
- be stateless
- be Sitecore-ready
- support multiple map themes
- use DynamicIcon for every icon
- include complete Storybook documentation
- be scalable for future enhancements
- marker shape matches the rounded rectangular design from Figma
- only the marker states defined in Figma are implemented
- no unnecessary interaction states or visual variants are introduced
- supports only the Compact Marker defined in the Figma
- Google Maps `apiKey` and `mapId` can be provided via props
- `.env.local` acts as a temporary fallback for local development
- Storybook automatically provides the required `apiKey` and `mapId` so the component can be tested locally

```

```
