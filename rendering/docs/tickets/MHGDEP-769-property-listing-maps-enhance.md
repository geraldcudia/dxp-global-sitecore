# Maps Component — Expanded Marker Addendum

This document extends `Maps Component Implementation (Figma MCP)` with the **Expanded Marker** feature discovered in the lo-fi flow. Follow the same Working Process (inspect → plan → report gaps → implement → Storybook → final review) using this addendum as the source of truth for the new behavior.

---

## New Figma Reference

https://www.figma.com/design/vERAdOLYJQxvTpoWtF1g5w/Design-Drops?node-id=126-7729&m=dev

Scope: **map only**. Ignore all other elements in this file (page chrome, listing, etc).

---

## Objective

Add a second marker state — **Expanded Marker** — that appears as a popover/tooltip card anchored to the same lat/lng as the Compact Marker it was opened from, triggered by a 2-step click interaction, on both mobile and desktop.

---

## User Story

> 2-step click for both Mobile and Desktop:
>
> 1. First click on a Compact Marker → show the Expanded Marker (tooltip card). Clicking outside dismisses it and reverts to the Compact Marker.
> 2. Clicking **"View Room Rate"** inside the card triggers navigation to the Room Rate page. Clicking outside the card also dismisses it.

Confirmed decisions for this iteration:

- **State ownership:** `Maps` owns `activeMarkerId` as **internal** local state. Not controlled/exposed via props. Only one marker can be expanded at a time.
- **Image carousel:** reuse the **image + arrow behavior from the existing "Property Card" component** in the codebase — do not build a new carousel pattern from scratch. Locate this component during the inspection step (exact name/path TBD — search the design system / molecules / cards folder for something like `PropertyCard`, `HotelCard`, or similar) and either reuse its internal image-carousel sub-component directly, or extract/mirror its exact interaction pattern (arrow style, positioning, transition, disabled-state-at-ends behavior) if it's not cleanly extractable as a standalone unit.
- **View Room Rate navigation:** handled via a callback prop, e.g. `onViewRoomRate(markerId: string)`. The component does **not** perform routing itself — Sitecore/parent owns navigation. Component stays fully stateless w.r.t. data and side effects.

---

## Interaction Flow (updated)

1. All markers render as **Compact Marker** by default.
2. Click/tap a Compact Marker →
   - `Maps` sets `activeMarkerId` to that marker's id.
   - That marker's Compact Marker is replaced by its **Expanded Marker**, anchored at the same coordinate.
   - (Only one marker expanded at a time — clicking a different Compact Marker while another is expanded switches `activeMarkerId` directly to the new one.)
3. Click anywhere outside the Expanded Marker (map background, another non-marker area) →
   - `Maps` clears `activeMarkerId`.
   - The marker reverts to Compact Marker.
   - No close (X) button exists on the card — outside-click is the only dismiss affordance.
4. Click **"View Room Rate"** inside the Expanded Marker →
   - Fires `onViewRoomRate(markerId)` (or equivalent payload — see Data Model) so Sitecore/parent can navigate.
   - Recommend also collapsing back to Compact Marker on this action (confirm visually against Figma prototype if it shows a transition state).
5. Same behavior on mobile and desktop — no separate touch-specific interaction pattern; "click" = "tap" here.

**Implementation note:** outside-click detection should use a single top-level listener (or `useOnClickOutside`-style hook) scoped to the expanded card's DOM node, not per-marker listeners, to avoid rerender/perf issues at scale.

---

## Component Architecture (additions)

```
atoms/
  Maps/
    Maps.tsx                 // now owns activeMarkerId state
    Maps.types.ts            // extended types
    MapMarker.tsx
    CompactMarker.tsx         // + optional hotelName prop
    ExpandedMarker.tsx        // NEW
    MarkerImageCarousel.tsx   // NEW — sub-component of ExpandedMarker
    ZoomControls.tsx
    mockData.ts               // extended with images[], hotelName
    Maps.stories.tsx
    ExpandedMarker.stories.tsx  // NEW
    index.ts
```

If the project's actual folder convention differs (confirm during inspection step), mirror that instead — same rule as the base task.

---

## Data Model (updates)

Extend `MapMarker` / `RoomListing`-equivalent model:

```ts
interface MapMarkerData {
  id: string;
  latitude: number;
  longitude: number;
  rate: number;
  currencyCode: string;
  isNew?: boolean;
  hotelName?: string; // NEW — optional, used by both Compact and Expanded
  images?: MarkerImage[]; // NEW — optional; drives ExpandedMarker image section
  rating?: number | string; // NEW — optional; drives the skyblue rating badge on ExpandedMarker's image (type TBD — confirm with Figma whether it's numeric score, e.g. 4.5, or a formatted label)
}

interface MarkerImage {
  id: string;
  url: string;
  alt?: string;
}
```

`Maps` props addition:

```ts
interface MapsProps {
  // ...existing props
  onViewRoomRate?: (markerId: string) => void; // NEW
}
```

Avoid `any`. Both new fields are optional so existing Compact-only usage keeps working unchanged.

---

## CompactMarker (update)

- Add one new **optional** prop: `hotelName?: string`.
- **Now visually displayed** inside the marker box, above the rate.
- Styling: `text-[20px] font-normal leading-[26px] text-white/80`, truncated at `max-w-[160px]` with `truncate` (single line, ellipsis overflow).
- Spaced from rate below via `mb-1` margin.
- Also used in `aria-label` for accessibility: `"${hotelName}, ${currencyCode} ${rate}"`.
- Rate font bumped to `text-[16px] font-semibold` for better visual hierarchy when hotel name present.
- `isNew` (brass badge) remains unchanged and independent.

---

## ExpandedMarker (new component)

### Anchor

- Same anchor requirement as Compact Marker: **precise**, tip of anchor = exact lat/lng, not the card's visual center.
- Card pops out **above** the anchor point (typical tooltip/popover behavior) — confirm exact vertical offset and anchor style against Figma (capsule pointer vs. simple triangle — do not assume it matches Compact Marker's anchor shape, verify independently).
- Anchor must stay visually centered under the card regardless of card width (e.g. varying hotel name / rate length).

### Structure (top → bottom)

> Note: `isNew` (brass badge) stays specific to **Compact Marker** only, as defined in the base spec. **Expanded Marker** does not show the New badge — its image overlay badge is the separate **rating badge** (`rating` field, `semantic/highlight/skyblue`), unrelated to `isNew`. A marker could theoretically have both `isNew: true` (shown while compact) and a `rating` (shown once expanded) — these are independent, not mutually exclusive.

1. **Image section**
   - Static image(s) at the top of the card, rounded top corners matching card radius.
   - **Badge overlay** pinned to the top-right corner of the image — this is a **rating badge** (e.g. hotel star/review rating), not the "New" badge from Compact Marker. Color token: `semantic/highlight/skyblue` (or the project's equivalent Tailwind/design-token mapping — confirm exact token name during inspection). Do not reuse Compact Marker's New badge styling for this.
   - **Two image-count variants:**
     - **1 image:** render static, no arrows, no carousel controls.
     - **2+ images:** render as a carousel with left/right arrow buttons, matching the **Property Card's** existing image carousel behavior exactly (arrow icon via `DynamicIcon`, positioning, index state kept local to `MarkerImageCarousel`, not lifted to `Maps`).
   - **Interaction on hover:** slight zoom-in effect on the image — match the **same hover-zoom treatment Property Card already uses** (`transition-transform` + scale value — copy the exact scale/timing from Property Card rather than guessing a new one). Desktop-only affordance unless Property Card/Figma shows a touch equivalent.
   - Missing images: if `images` is empty/undefined, fall back gracefully (see Error Handling below) — do not render a broken image or empty carousel.

2. **Hotel name**
   - Single line, `text-overflow: ellipsis` (`truncate` in Tailwind) if it exceeds card width — do not wrap to multiple lines unless Figma shows otherwise.

3. **Rate**
   - Format: `{rate} {currencyCode} / night` — e.g. `12,500 THB / night`.
   - Confirm exact typography/weight/casing against Figma (likely reuses similar type scale to Compact Marker's rate, but verify — this card is larger).
   - Confirm whether "/ night" is a fixed string or should be a prop (e.g. for non-nightly rate types in the future) — flag as an open question if Figma doesn't clarify.

4. **"View Room Rate" link**
   - Not a close button — purely an action trigger.
   - On click: calls `onViewRoomRate(marker.id)` and stops propagation (must NOT also trigger the outside-click dismiss logic before the callback fires).
   - Style/typography per Figma (likely a text link with icon, or button — verify).

### No close button

- Confirmed: no explicit close/X affordance anywhere on the card.
- Dismissal is **only** via outside click, per user story.

---

## State Management Summary

| State                | Owner                                       | Notes                                                                                                                    |
| -------------------- | ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `activeMarkerId`     | `Maps` (internal `useState`)                | Not exposed via props in this iteration. Determines which marker renders as Expanded vs Compact.                         |
| Carousel image index | `MarkerImageCarousel` (internal `useState`) | Resets when a different marker's Expanded card mounts (component remounts naturally since only one is active at a time). |

Both `CompactMarker` and `ExpandedMarker` themselves remain **presentational/stateless** — they receive `isActive`/data via props and emit events (`onClick`, `onViewRoomRate`) upward. All business/session state lives in `Maps`.

---

## Error Handling (additions)

- `images` empty or undefined → render card without image section, or a neutral placeholder block (confirm which against Figma — do not fabricate a stock photo).
- `hotelName` missing → omit the hotel name line gracefully (don't render empty space that breaks layout) or fall back to a neutral label — confirm with design/PM if this is a valid real-world case or should never happen from Sitecore.
- `rate`/`currencyCode` missing on the marker whose card is expanded → same fallback rule as already defined for Compact Marker in the base spec.

---

## Storybook (additions)

### ExpandedMarker

- Default (1 image, no badge)
- Multiple images (carousel, arrows visible)
- With rating badge (skyblue) on image
- Long hotel name (truncation)
- Missing images (fallback state)
- Missing hotel name (fallback state)

### Maps

- New story: "Marker click → expand → view room rate" interaction story (using Storybook `play` function if the project's Storybook version supports interaction testing) demonstrating the full 2-step flow, including outside-click dismiss.

Wire `onViewRoomRate` in stories to a Storybook `action()` logger so devs can see the callback firing without real navigation.

---

## Open Questions / Assumptions to Verify During Figma Inspection

Flag these explicitly in the "Developer Notes" step of the base task — do not silently assume:

1. Exact anchor shape/offset for Expanded Marker (may differ from Compact Marker's anchor).
2. Exact rating badge content/format (e.g. numeric score like "4.5", star icon + number, text label) and confirm the `semantic/highlight/skyblue` token maps to the project's existing Tailwind color scale.
3. Exact hover-zoom scale/timing and touch behavior — pull these values directly from the **Property Card** component's implementation, don't re-derive from Figma alone.
4. Whether "/ night" is a fixed suffix or should be a prop.
5. Whether clicking "View Room Rate" should also collapse the card back to Compact, or leave it expanded until an actual navigation/outside-click occurs.
6. Exact carousel indicator style (arrows only, or arrows + dots) when 2+ images.
7. Card max-width / behavior at map edges (does the card reposition/flip if it would overflow the viewport near map boundaries?).
8. Exact name/path of the **Property Card** component and whether its image-carousel is already a standalone extractable sub-component, or embedded inline (determines whether `MarkerImageCarousel` can import/wrap it directly vs. needing to mirror its logic).

---

## Final Validation (additions to base checklist)

- Only one marker can be expanded at a time.
- Outside-click reliably dismisses on both mouse and touch, with no close button present.
- `onViewRoomRate` fires with the correct marker id and doesn't leak DOM event objects into the public API.
- Carousel only renders controls when `images.length > 1`.
- Anchor tip precisely matches lat/lng for both Compact and Expanded states — no visual "jump" when switching between them.
- `hotelName` prop on `CompactMarker` is optional and doesn't break existing usages that omit it.
