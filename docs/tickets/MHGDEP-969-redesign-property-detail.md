# Task: Add Mobile Web Responsive Support to Property Detail Components

## Objective

The Property Detail feature currently only has a desktop web layout. Add a
responsive **mobile web** layout using Tailwind CSS breakpoints, without
changing or regressing the existing desktop experience.

**Stack:** Next.js + Tailwind CSS
**Approach:** Keep desktop markup/behavior as-is. Layer in mobile styles using
Tailwind responsive prefixes (mobile-first additions, gated so desktop is
untouched above the breakpoint).

---

## Entry Point / Files to Inspect First

Start here — this container renders every component listed below:

```
src/mh-web-core/ui-kit/src/components/molecules/PropertyDetailContainer/property-detail-container.tsx
```

Open this file and trace its children to find the actual component files for:

- Overall property layout
- `PropertyDetailSummary`
- `RoomCards`
- All Amenities Modal
- Room Details (modal)
- Room Rates

Before writing any code, list out the actual file paths for each component
found via the container, and confirm the current breakpoint convention already
used in this codebase (check `tailwind.config.*` for custom `screens`, since
the team may already use non-default breakpoint names).

---

## Figma References

> Note: these are Figma design links, not accessible to me directly. If you
> (the agent) have Figma MCP/plugin access, open these nodes for exact
> spacing, type scale, and component states on mobile. Otherwise, flag to the
> user that mobile visual specs (spacing/sizing per breakpoint) need to be
> confirmed from Figma manually before implementation, since only the
> desktop layout is currently in code.

| Component             | Link                                                                                      |
| --------------------- | ----------------------------------------------------------------------------------------- |
| Overall layout        | https://www.figma.com/design/vERAdOLYJQxvTpoWtF1g5w/Design-Drops?node-id=2060-68276       |
| PropertyDetailSummary | https://www.figma.com/design/vERAdOLYJQxvTpoWtF1g5w/Design-Drops?node-id=2060-68278       |
| RoomCards             | https://www.figma.com/design/vERAdOLYJQxvTpoWtF1g5w/Design-Drops?node-id=2060-68279       |
| All Amenities Modal   | https://www.figma.com/design/vERAdOLYJQxvTpoWtF1g5w/Design-Drops?node-id=1458-22109       |
| Room Details          | https://www.figma.com/design/vERAdOLYJQxvTpoWtF1g5w/Design-Drops?node-id=1458-22117       |
| RoomRates             | https://www.figma.com/design/So0nWnnDqIiwBm6rl4UFMn/Design-Calibration?node-id=3327-55519 |

---

## Component-by-Component Requirements

### 1. Overall Layout

- Desktop layout stays unchanged.
- On mobile, sections (summary, room cards, etc.) should stack vertically,
  full width, with mobile-appropriate padding/margins per Figma.
- Confirm with Figma whether any desktop-only elements (e.g. side rails,
  multi-column grids) should be hidden, reordered, or collapsed into
  accordions/tabs on mobile.

### 2. PropertyDetailSummary

- **Key interaction:** on mobile, the amenities row is the only horizontally
  scrollable element in this component — scrolling it left/right is how the
  user reaches the **"All Amenities"** button at the end of the row.
- Implementation notes:
  - Use a horizontally scrollable flex container (`overflow-x-auto`,
    `flex`, `gap-*`, hide scrollbar if that matches Figma) scoped to mobile
    breakpoints only — desktop keeps its current (presumably non-scrolling
    or differently laid out) amenities display.
  - Ensure touch scrolling is smooth (`-webkit-overflow-scrolling: touch`
    equivalent via Tailwind/CSS if needed) and scroll-snap if the Figma spec
    shows snapping cards.
  - "All Amenities" button remains the same trigger as desktop — it opens
    the All Amenities Modal.

### 3. RoomCards

- Desktop: unchanged.
- Mobile: confirm from Figma whether cards go single-column stacked,
  or remain horizontally scrollable like a carousel. Implement accordingly.
- "View Room Details" link inside each card must continue to trigger the
  Room Details bottom sheet on mobile as well as desktop.

### 4. All Amenities Modal

- Reachable from the "All Amenities" button at the end of the amenities
  scroll row (see #2).
- On mobile, confirm modal presentation from Figma — likely full-screen or
  bottom-sheet style rather than a centered desktop dialog. Match existing
  modal/bottom-sheet patterns already in the codebase if one exists (see
  Room Details behavior below, which is explicitly a bottom sheet).

### 5. Room Details (Modal)

**Trigger:** "View Room Details" link inside a Room Card, in the Explore
Property section. Available to any user.

**Content:** dimensions, capacity, highlights, full amenity list for a single
room type.

**Interaction constraint:** nothing inside this modal is clickable except the
**"X" close button**. Do not add any other tappable affordances on mobile —
this is intentional, not an oversight to "fix."

**Animation/transition (applies to both desktop and mobile per current spec,
verify mobile matches):**

- Modal enters as a bottom sheet, sliding up from the bottom of the screen.
- Height is dynamic — sized to fit the content, not a fixed viewport
  fraction. On mobile, cap max-height appropriately (e.g. respect safe-area
  and leave a visible dismiss/drag area) and make internal content scrollable
  if it exceeds available height.

**Developer notes carried over from design (must be respected in implementation):**

1. There are **3 configurable icons** in the highlights section — content team
   (Minor) decides which 3 highlights/icons are shown. Implement as a
   data-driven prop (array of max 3 icon+label items), not hardcoded.
2. Room size must display in **both sqm and sqft**. Confirm with PO whether
   display logic should be locale-based (e.g. show sqft first for
   en-US-like locales, sqm first elsewhere) or always show both in a fixed
   order — do not assume, this needs PO confirmation before hardcoding.
3. **Max occupancy validation:** the room's max occupancy must match the
   guest count set earlier in the search flow. This modal should not be
   shown (or should show a blocked/adjusted state) if the current search's
   guest count exceeds the room's max occupancy — validate this before
   rendering, on both desktop and mobile.

### 6. RoomRates

**Note:** this component is in a different Figma file (`Design-Calibration`,
node `3327-55519`) from the rest — treat it as its own inspection pass, its
component/state structure may not match the others.

**Step 1 — Inspect before changing anything.** Before writing code, the
agent must locate the actual `RoomRates` component in the codebase (likely
also rendered via `PropertyDetailContainer`, or a related container — trace
imports) and document, for its own reference and the PR description:

- Current typography setup: what text elements exist (rate labels, price
  values, per-night/per-stay qualifiers, rate plan names, etc.), what
  Tailwind text size/weight classes each currently uses, and whether sizes
  are hardcoded or already token/variable-driven.
- The **dynamicIcons** implementation: how icons are selected/rendered
  (props, config map, etc.) — reuse this exact mechanism for mobile, do not
  build a parallel icon system.
- The **label system**: the user has confirmed there is a set of label
  variables used together with fallback values (e.g. a rate label falls
  back to a default string if a specific promo/rate-plan label isn't
  provided). Find where these are defined and preserve the same
  variable+fallback resolution logic for mobile — only the _presentation_
  (typography/layout) should change for mobile, not which label content
  wins.

**Step 2 — Mobile presentation:**

- On mobile web, RoomRates opens as a **full-screen modal** with a close
  ("X") button, per the Figma design — this differs from Room Details,
  which is a bottom sheet, so don't reuse the bottom-sheet component here.
  Confirm from the Figma node whether desktop also uses a modal, or if
  desktop is inline and only mobile is modal-based; do not assume.
- Reuse an existing full-screen modal primitive from the ui-kit if one
  exists; otherwise flag that a new full-screen modal variant is needed and
  check with the team whether Room Details' bottom-sheet component can be
  extended with a "full-screen" mode instead of creating a new component.

**Step 3 — Responsive typography (explicit requirement from the user):**

- Rate/label text must **not overflow, clip, or cover other UI** at smaller
  viewport widths. This is the primary risk area since labels combine
  variable content + fallback strings, which can vary a lot in length.
- Required behavior:
  - Use responsive Tailwind text size utilities (e.g. step font size down
    at `sm`/mobile vs desktop — exact scale should match Figma's mobile
    type spec for this node) rather than keeping desktop font sizes fixed
    on mobile.
  - Long labels must wrap or truncate gracefully (e.g. `truncate` with a
    `title`/tooltip fallback, or `line-clamp-*` for multi-line labels)
    rather than forcing horizontal overflow or pushing sibling elements
    (price, icons, CTA buttons) off-screen.
  - Test explicitly with the **longest realistic label + fallback string**
    combination, not just short sample data — this is the scenario the user
    is specifically concerned about.
  - Icons (from dynamicIcons) and price values should keep a fixed/min
    width where appropriate so label text is the flexible element that
    wraps/truncates, not the layout-breaking one.
- Do not change desktop typography sizing — this responsive adjustment is
  mobile-only (`< md` per the breakpoint convention confirmed in Technical
  Guidelines below).

---

## Technical Guidelines

- Use Tailwind's responsive prefixes (`sm:`, `md:`, `lg:`, etc.) — confirm
  actual breakpoint values against `tailwind.config.*` before assuming
  Tailwind defaults (640/768/1024/1280px).
- Default assumption unless the config says otherwise: treat `< md` (< 768px)
  as the mobile web target for this task.
- Prefer additive mobile classes over restructuring desktop JSX/logic —
  goal is zero visual/behavioral regression on desktop.
- If a component needs materially different DOM structure for mobile
  (e.g. scroll container only exists on mobile), gate with a responsive
  wrapper rather than duplicating the whole component, unless the existing
  codebase pattern already favors separate mobile components.
- Reuse any existing bottom-sheet/modal primitives in the codebase rather
  than building new ones — check for a shared `Modal`/`Sheet`
  component in the ui-kit first.
- Test at common mobile widths: 360px, 390px, 414px, and the `md` boundary.

---

## Acceptance Criteria

- [ ] Desktop layout and behavior are unchanged (visual + interaction diff).
- [ ] Mobile layout stacks/adapts per Figma for: overall layout, summary,
      room cards, amenities modal, room details.
- [ ] On mobile, only the amenities row scrolls horizontally within
      PropertyDetailSummary, revealing the "All Amenities" button.
- [ ] Room Details opens as a bottom sheet with dynamic height on both
      desktop and mobile; only the "X" button is clickable inside it.
- [ ] Highlights section renders a data-driven, max-3-icon list (not
      hardcoded).
- [ ] Room size renders in both sqm and sqft (locale logic confirmed with PO
      before merging, or clearly flagged as TODO/pending confirmation).
- [ ] Max occupancy is validated against search guest count before the room
      details/room card is shown as available.
- [ ] No horizontal scroll/overflow bugs on mobile outside the intentional
      amenities row.
- [ ] RoomRates opens as a full-screen modal with a close button on mobile;
      desktop behavior is unchanged.
- [ ] RoomRates label+fallback resolution logic is untouched — only
      typography/layout is responsive.
- [ ] RoomRates dynamicIcons mechanism is reused as-is for mobile, not
      duplicated.
- [ ] RoomRates text (rate labels, price, qualifiers) never overflows,
      clips, or overlaps other elements at mobile widths, including with
      long label/fallback strings.

---

## Open Items Needing Confirmation Before/During Implementation

1. Exact mobile breakpoint value used by this codebase.
2. Locale-based sqm/sqft display order — needs PO sign-off.
3. Whether RoomCards become a single column or a horizontal carousel on
   mobile (not specified in the notes provided — check Figma node
   `2060-68279`).
4. Whether the All Amenities Modal should be full-screen or bottom-sheet on
   mobile (check Figma node `1458-22109`).
5. Whether RoomRates is a modal on desktop too, or inline-on-desktop /
   modal-on-mobile only (check Figma node `3327-55519`).
6. Exact mobile type scale for RoomRates labels/prices — pull from Figma
   node `3327-55519` rather than guessing step sizes.
7. Whether a full-screen modal primitive already exists in the ui-kit, or
   needs to be built/extended from the existing bottom-sheet component.
