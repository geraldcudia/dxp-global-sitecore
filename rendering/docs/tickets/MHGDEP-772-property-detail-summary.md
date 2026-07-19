# Property Detail Summary Component Implementation (Figma MCP)

## Objective

Implement a pixel-perfect, stateless, Sitecore-driven **Property Detail Summary** component based on the referenced Figma design, reusing existing atoms/utilities from the design system (no duplication, no new/unnecessary components), and documented fully in Storybook.

This component now includes the **hero image slider section** at the top (image slider, hotel icon overlay, hotel name, hotel star rating, photo-library and share icon triggers) as a single, unified component together with the existing Left/Divider/Right summary content — they are one component because they belong to the same section as a whole.

---

# Figma

Property Detail Summary (Left/Divider/Right content) reference:
https://www.figma.com/design/So0nWnnDqIiwBm6rl4UFMn/Design-Calibration?node-id=40000615-50778&m=dev

Hero image slider (top of section) reference:
https://www.figma.com/design/So0nWnnDqIiwBm6rl4UFMn/Design-Calibration?node-id=40000615-50764&m=dev

All Amenities modal reference:
https://www.figma.com/design/So0nWnnDqIiwBm6rl4UFMn/Design-Calibration?node-id=40000694-54243&m=dev

Horizontal layout reference:
https://www.figma.com/design/So0nWnnDqIiwBm6rl4UFMn/Design-Calibration?node-id=40000732-57531&m=dev

Vertical layout reference:
https://www.figma.com/design/So0nWnnDqIiwBm6rl4UFMn/Design-Calibration?node-id=40000694-17941&m=dev

## Layout Variants

The component supports two layout variants via the `layout` prop (`"horizontal"` | `"vertical"`, default `"horizontal"`).

**Horizontal (default) — Figma `40000732:57531`:**

- Root: `flex flex-col` (vertical stacking)
- Hero: full width, fixed `h-[400px]`
- Content: below hero, `flex` row with `gap-[48px]`
  - Left column (`w-[327px]`): location + rating
  - Vertical divider (`h-3/4`)
  - Right column (`flex-1`): amenities, description (full text), expand/collapse, features, policies

**Vertical — Figma `40000694:17941`:**

- Root: `flex` row (side-by-side)
- Hero: `flex-[1_0_0]` with `aspect-[720/480]` (ratio-based, no fixed height)
- Content: `flex-[1_0_0]`, `flex-col`, `justify-center`, `p-[48px]`
  - Single stacked column (no left/right split)
  - Horizontal divider between rating and amenities
  - Description: truncated at `h-[60px]` with `overflow-hidden text-ellipsis`
  - Expand/collapse: still supported

Both layouts share the same hero overlay (logo, name, stars, action buttons) and the same All Amenities modal.

High-level layout from Figma:

- **Top: Hero image slider.** A multi-item slideable image gallery, likely similar in structure to the existing **Hero** component's "multiple items slider" variant — reuse that pattern/primitive if it already exists rather than building a new slider from scratch. On top of the image (as an overlay), from top to bottom, centered:
  - `hotelIcon` at the top
  - `hotelName` in the middle, sized as an **H1**
  - `hotelStar` directly below `hotelName`
  - Bottom-left corner: a `photo-library` icon (opens/triggers a photo gallery view — see Developer Notes for confirming exact behavior expected).
  - Bottom-right corner: a `share` icon (triggers share action — exact behavior confirmed as a callback prop, see Component API Design).
  - Follow Figma exactly for alignment/positioning of the icon overlays and the centered text block — do not eyeball this, inspect the actual node via Figma MCP for spacing/position/z-index of each overlay element.
- **Below the hero, the existing summary content** is split into two columns: a narrower **Left column** and a wider **Right column**.
- A **vertical divider line** separates the two columns. The divider is **not full-height** — it is vertically centered between the two columns (does not touch the top/bottom edges of the component).
- Use Figma MCP to inspect the exact node for spacing, typography, colors, and the divider's height/position — do not estimate visually.

> **⚠️ Do NOT hardcode a 30% / 70% split.** That ratio was only an assumption made while writing this spec, not a confirmed Figma value. **Pull the actual column widths/ratio (and whether it's a fixed percentage, fixed px, or content-driven auto layout) directly from the Figma MCP inspection of the referenced node** before implementing. If Figma defines it as fixed-width auto layout rather than a percentage split, implement it that way instead of forcing a percentage.

---

# Working Process

1. Inspect the Figma frames via Figma MCP — both the hero image slider node and the Left/Right summary node (typography, spacing, auto layout, constraints, effects, colors, radius, icons, assets).
2. Review the existing **Hero** component, specifically its "multiple items slider" variant — reuse its slider mechanism/primitive if suitable, rather than building a new one. Do not modify the Hero component itself; consume it via its existing API/composition if reused, or replicate the same underlying primitive if Hero isn't directly composable for this use case.
3. Cross-reference existing atoms under `ui-kit/src/components/atoms` — reuse before building new.
4. Review `PropertyFilter` (or equivalent) component to confirm the existing pattern for Sitecore `Field<T>`-based labels/translations — replicate the same pattern here (no hardcoded strings).
5. Confirm all required icons exist in `DynamicIcon` / Storybook icon assets, including `hotelIcon`, `photo-library`, and `share`. If any are missing, follow the Icons section (placeholder + code comment + note, do not block implementation).
6. Build the component structure: Hero image slider with overlays, then Left column, divider, Right column, expandable section.
7. Implement Storybook stories covering all states/variants, including the hero slider.
8. Run Final Validation checklist before considering the task complete.

---

# Scope

**In scope:**

- **Hero image slider**: multi-image slideable gallery at the top of the component, reusing the Hero component's multi-item slider pattern where possible.
- **Hero overlay content**: `hotelIcon` (top), `hotelName` (H1, centered), `hotelStar` (below hotelName, centered) — all Sitecore-driven, positioned per Figma.
- **Hero corner triggers**: `photo-library` icon (bottom-left) and `share` icon (bottom-right), each with a callback prop.
- Layout: Left / divider / Right structure, with exact column sizing taken from Figma MCP inspection (do not hardcode the earlier 30% / 70% assumption).
- Left column: location link + rating.
- Right column: amenities list (max 4 icons) + "ALL AMENITIES" trigger + Figma-aligned amenities modal + description + expandable Features/Policies section.
- Click handler placeholder for location link click. The "ALL AMENITIES" trigger opens the built-in simple amenities modal.
- Expand/Collapse ("READ MORE" / "READ LESS") behavior for Features + Policies.
- Sitecore field integration for all text/labels, including hero content.

**Out of scope:**

- Rich/custom amenities modal behavior beyond the Figma modal structure documented here.
- Any routing logic for the location link (only the click handler placeholder is provided; actual navigation is external).
- The actual photo-library gallery view UI and the actual share sheet/mechanism — this component only exposes trigger points (icons + callback props); the resulting behavior is handled by the parent/consumer.
- Modifying the existing Hero component itself.

**Reusability requirement:**

- This component (and its internal pieces, including the hero slider) should be built to be as reusable/composable as possible — favor small, focused, reusable sub-parts over a single monolithic component, and reuse existing shared atoms/molecules (including the Hero slider primitive) instead of duplicating logic or styling.

---

# Project Analysis

Before implementation, review:

- **`Hero`** component — confirm its "multiple items slider" variant API/props/internal primitive, and whether it can be reused directly (as a wrapped/composed child) or only its underlying slider mechanism can be reused. Do not modify Hero itself.
- **`PropertyFilter`** component (or equivalent) — confirm the pattern used for Sitecore `Field`-based labels so translated labels are not hardcoded here.
- **`DynamicIcon`** — confirm available icon names, especially: `marker-pin-01`, `trip-advisory` (or its actual registered name), `hotelIcon` (or its actual registered name), `photo-library`, `share`, and amenity icons (e.g. `beach`).
- **Existing divider/separator atom** — check if a partial-height vertical divider atom already exists before creating new styling for it.
- **Existing expandable/collapsible atom or hook** (e.g. accordion/disclosure pattern) — reuse if one already exists in the design system instead of building a new expand/collapse mechanism.
- **Storybook wrapper and modal shell patterns** — use a tidy Storybook preview frame and reuse the existing design-system modal/dialog approach where practical. The Property Detail Summary modal content should stay simple: header, close button, and body.

> **TODO / Verify:** exact prop/field naming conventions used in `PropertyFilter` for label `Field<string>` types — mirror the same shape here.

> **TODO / Verify:** exact registered `DynamicIcon` names for `hotelIcon`, `photo-library`, and `share` — naming may differ slightly in the icon set (see Icons section).

---

# Component Location

Create the component under:

DDSEA-MH-POC/rendering/src/mh-web-core/ui-kit/src/components/atoms

Do NOT import or reference anything from `/ui`.

The `/ui` folder is deprecated and will be removed.

---

# Technology

- React (functional components only).
- TypeScript, strong typing, no `any`.
- Tailwind CSS for styling (reuse existing design tokens).
- Sitecore JSS `Field<T>` types for all editable/translatable content.

---

# Component Architecture

```
PropertyDetailSummary
├── HeroSlider                  (reuses Hero's multi-item slider pattern)
│   ├── SlideImages              (array of images, slideable)
│   └── HeroOverlay              (absolutely positioned over the slider)
│       ├── HotelIconBadge       (top, centered)
│       ├── HotelName            (H1, centered, middle)
│       ├── HotelStar            (centered, directly below HotelName)
│       ├── PhotoLibraryTrigger  (bottom-left corner icon button)
│       └── ShareTrigger         (bottom-right corner icon button)
├── LeftColumn (width ratio TBD — confirm via Figma MCP, do not hardcode 30%)
│   ├── LocationLink        (marker-pin-01 icon + address/location link)
│   └── RatingInfo          (trip-advisory icon + bold rating from props + "(review count + translated reviews label)")
├── Divider                 (vertical, partial height, centered)
└── RightColumn (width ratio TBD — confirm via Figma MCP, do not hardcode 70%)
    ├── AmenitiesRow        (up to 4 icon+label items, space-between, "ALL AMENITIES >" trigger)
    ├── AmenitiesModal      (modalTitle, close, "AMENITIES YOU'LL ENJOY", partial-width separator, "MORE AMENITIES")
    ├── Description
    └── ExpandableSection   (READ MORE / READ LESS)
        ├── Features        (bullet list)
        └── Policies        (check-in / check-out, two-column)
```

**Reusability is a priority for this component:**

- Reuse existing atoms wherever equivalents already exist (icon+label item, link, divider, expand/collapse control, and especially the Hero slider primitive) instead of re-implementing.
- Design each sub-piece (`HeroSlider`, `HeroOverlay`, `LocationLink`, `RatingInfo`, `AmenitiesRow`, `ExpandableSection`, `Policies`) so it _could_ be composed/reused independently elsewhere if a similar pattern exists — avoid tightly coupling internal logic to this specific component when a more generic shared atom/molecule would do.
- Prefer composing this component from smaller existing/shared pieces over writing one large monolithic component — this keeps it reusable and keeps future changes isolated.
- Avoid one-off styling values; use existing Tailwind tokens/utilities so the component stays consistent and swappable with the rest of the design system.
- If a generic `TwoColumnWithDivider` (or similar) layout primitive already exists in the atoms/molecules folder, reuse it instead of building the column/divider layout from scratch here.

**Hero slider behavior:**

- Multiple images, slideable — reuse the Hero component's "multiple items slider" mechanism/primitive rather than building new slide/carousel logic.
- The overlay content (hotelIcon, hotelName, hotelStar, photo-library icon, share icon) sits on top of the slider and does **not** slide with the images — it stays fixed in position across all slides, per Figma.
- Do not modify the Hero component's own source; if it can be composed/wrapped, do so. If only the underlying slider primitive is reusable, replicate using that primitive rather than writing new carousel logic from scratch.

**Photo-library and share triggers:**

- Both are icon-only buttons positioned per Figma (bottom-left / bottom-right respectively), rendered via `DynamicIcon`.
- Each exposes a callback prop (`onPhotoLibraryClick`, `onShareClick`) — this component does not implement the resulting gallery/share behavior itself, only the trigger and the callback hook.
- Both must have accessible labels (see Accessibility section) since they are icon-only.

**Expand/collapse behavior:**

- Default state is **collapsed** — only Amenities row + Description are visible on initial render.
- Clicking **"READ MORE"** expands the section to reveal Features + Policies.
- Clicking **"READ LESS"** collapses it back to the default (Amenities + Description only).
- This is purely local UI state (no data/business logic involved), toggled by the user — it does not need to come from Sitecore or be controlled by a parent by default.

**All Amenities modal behavior:**

- Clicking **"ALL AMENITIES"** opens a simple local modal inside this component.
- Modal content follows the Figma modal reference node `40000694-54243`.
- Header uses a dedicated translatable `modalTitle` label. Figma label: "All Amenities".
- Body section 1 title uses a translatable `amenitiesYoullEnjoyTitleLabel`. Figma label: "AMENITIES YOU'LL ENJOY".
- Body section 1 renders the same 4 top amenities shown in the summary row.
- A horizontal separator appears between body section 1 and body section 2. The separator is not full width; inspect exact inset/width from Figma MCP instead of stretching it edge-to-edge.
- Body section 2 title uses a translatable `moreAmenitiesTitleLabel`. Figma label: "MORE AMENITIES".
- Body section 2 renders `moreAmenities` as a grid/list where each row contains 4 icon + label items, then wraps to the next row for additional items.
- Close button must close the modal locally and use a translatable/accessibility label from props.
- Reuse the existing design-system modal/dialog approach where practical: existing `Modal` atom, dark translucent/blurred backdrop, centered white panel, sticky header, custom close icon button, and scrollable body. This component's modal content is simpler: header, close button, and body only. Do not add footer/actions/controls unless the Figma modal requires them.
- Do not modify the Modal component itself — consume it as-is via its existing props/API.

---

# Component API Design

All content comes from Sitecore props. Labels that require translation must be typed as `Field<string>`, not hardcoded — following the same pattern as `PropertyFilter`.

> **TODO / Verify against actual PropertyFilter prop shape before finalizing.** Draft shape below:

```ts
interface PropertyDetailSummaryProps {
  fields: {
    hero: {
      hotelName: Field<string>; // rendered as H1
      hotelStarLabel: Field<string>; // e.g. accessible/translatable label describing the star rating, if needed alongside a numeric value
      photoLibraryLabel: Field<string>; // accessible label for the photo-library icon trigger
      shareLabel: Field<string>; // accessible label for the share icon trigger
    };
    location: {
      addressLabel: Field<string>; // e.g. hotel address text (link label)
    };
    rating: {
      value: Field<string>; // e.g. Figma shows "4.8/5" — from props, not hardcoded
      reviewsCount: Field<string>; // e.g. Figma shows "248" — from props as a raw count, not hardcoded
      reviewsLabel: Field<string>; // translatable "reviews" word/label, composed with reviewsCount client-side
    };
    description: Field<string>;
    readMoreLabel: Field<string>;
    readLessLabel: Field<string>;
    allAmenitiesLabel: Field<string>;
    modalTitle: Field<string>;
    amenitiesYoullEnjoyTitleLabel: Field<string>;
    moreAmenitiesTitleLabel: Field<string>;
    closeLabel: Field<string>;
    featuresTitleLabel: Field<string>;
    policiesTitleLabel: Field<string>;
    checkInLabel: Field<string>;
    checkOutLabel: Field<string>;
  };
  heroImages: Array<{
    src: string;
    altText: Field<string>;
  }>;
  hotelStarRating: number; // e.g. 5 — number of stars to render for hotelStar, not hardcoded
  amenities: Array<{
    icon: string; // DynamicIcon name
    label: Field<string>;
  }>;
  moreAmenities: Array<{
    icon: string; // DynamicIcon name
    label: Field<string>;
  }>;
  features: Array<{
    label: Field<string>;
  }>;
  policies: {
    checkInTime: Field<string>;
    checkOutTime: Field<string>;
  };
  layout?: "horizontal" | "vertical"; // default "horizontal"
  onLocationClick?: () => void;
  onPhotoLibraryClick?: () => void;
  onShareClick?: () => void;
}
```

> Expand/collapse (`READ MORE` / `READ LESS`) is handled as **internal local state** (e.g. `useState`, defaulting to collapsed) inside the component — it is intentionally **not** part of the props above, since it's presentational-only state, not data from Sitecore. See "Expand/collapse behavior" in Component Architecture and the resolved note in Developer Notes.

> The All Amenities modal open/close state is also internal local UI state. The component does not need an external `onAllAmenitiesClick` callback unless the final implementation discovers an existing analytics/modal integration pattern that requires one.

> The active slide index of the hero slider is also internal local UI state, unless the reused Hero slider primitive already manages/exposes this itself — follow whatever pattern Hero already uses rather than introducing a new one.

---

# Data Model

- `heroImages`: array of images for the hero slider, each with a translatable `altText` for accessibility. Order reflects slide order.
- `hotelStarRating`: numeric star rating (e.g. `5`) used to render the `hotelStar` visual (e.g. 5 filled star icons) — not a preformatted string, so the star icons can be rendered dynamically based on the number.
- `amenities`: array of top amenities. Rendered left-to-right in the summary, **only first 4** displayed inline. The same first 4 items are also shown in the modal body section 1 under "AMENITIES YOU'LL ENJOY".
- `moreAmenities`: array for modal body section 2 under "MORE AMENITIES". Render in rows of 4 icon + label items and continue wrapping to additional rows as needed.
- `features`: array of bullet items, rendered only when section is expanded.
- `policies`: fixed shape with `checkInTime` / `checkOutTime`.
- `rating`: composed from `value` (Figma example: "4.8/5") and `reviewsCount` (Figma example: "248"), both from props, combined with a translatable `reviewsLabel` ("reviews") — rendered as e.g. "4.8/5 (248 reviews)". The count and rating must not be hardcoded, and `reviewsLabel` must remain a label field so Sitecore/localization can translate it.

---

# Sitecore Integration

- Use Sitecore JSS `Field<T>` components/helpers consistent with `PropertyFilter` for every user-facing label and translatable string, including all hero overlay labels (`hotelName`, `hotelStarLabel`, `photoLibraryLabel`, `shareLabel`).
- No hardcoded English strings anywhere in the component (including "READ MORE", "READ LESS", "ALL AMENITIES", "All Amenities", "AMENITIES YOU'LL ENJOY", "MORE AMENITIES", "Close", "Check-in", "Check-out", the "reviews" label, and any hero-related accessible labels).
- Do not model rating display as one preformatted Sitecore string. Keep `rating.value`, `rating.reviewsCount`, and `rating.reviewsLabel` as separate props/fields so the Figma example can render as "4.8/5 (248 reviews)" while still supporting translated labels.
- `hotelStarRating` is a plain numeric prop (not a `Field<string>`), used purely to control how many star icons render — confirm with existing patterns whether numeric non-editable values like this are typically passed as plain props or wrapped, and align accordingly.
- Confirm whether `heroImages`/`amenities`/`features` arrays come from a Sitecore field collection (e.g. multilist/repeater) or a custom data source — align with existing similar components' integration pattern.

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

Specific measurements confirmed from design description (verify exact px via Figma MCP inspection, do not assume):

- Hero overlay: exact vertical stacking/spacing between `hotelIcon`, `hotelName`, and `hotelStar` — confirm via Figma MCP, do not assume equal spacing.
- Hero overlay: exact corner inset/positioning for `photo-library` (bottom-left) and `share` (bottom-right) icons.
- Hero overlay: confirm whether there's a scrim/gradient behind the overlay content for legibility against slide images — inspect via Figma MCP rather than assuming a flat dark overlay.
- Left/Right column width ratio: **do not assume 30%/70% — confirm exact value (and whether it's percentage-based or fixed-width auto layout) via Figma MCP inspection of the node.**
- Divider: vertical, **partial height**, vertically centered (not full top-to-bottom).
- Left column content: top-right aligned text/icon rows, **48px margin** from edges.
- Gap between location row and rating row: **24px**.
- Gap between amenities/description block and description/read-more block: **16px** each (see below).

---

# Pixel Perfect

Match Figma exactly. Always refer back to Figma as the source of truth for every value — do not guess or approximate from memory, including for the hero overlay's alignment and icon positioning.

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

Hero slide images are provided via props (`heroImages`) as real content — no need to export static Figma sample images beyond visual reference during development.

---

# Icons

Render only through `DynamicIcon`.

Required icons identified so far:

- `hotelIcon` (or its actual registered name — verify) — hero overlay top icon
- `photo-library` — hero overlay bottom-left trigger
- `share` — hero overlay bottom-right trigger
- `marker-pin-01` (location)
- `trip-advisory` (rating source)
- star icon(s) for `hotelStar` (verify exact registered name, e.g. `star`/`star-filled`)
- amenity icons (dynamic, e.g. `beach`, etc. — driven by `amenities` data)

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

Confirm hero slider and overlay behavior across breakpoints (e.g. whether overlay content resizes/repositions on mobile vs desktop) via Figma MCP inspection of any responsive variants provided.

---

# Performance

Optimize rendering.

Avoid unnecessary rerenders.

Memoize where appropriate.

Avoid unnecessary rerendering.

Lazy-load/optimize hero slide images where the reused Hero slider primitive already supports it; don't introduce a separate image-loading strategy if Hero already handles this.

---

# Error Handling

- Missing/empty `heroImages` array → confirm fallback behavior (e.g. hide slider controls if only one or zero images) rather than rendering a broken/empty slider — mirror whatever fallback the reused Hero slider primitive already provides.
- Missing `hotelStarRating` → hide the `hotelStar` row rather than rendering zero stars or "undefined".
- Missing/empty `amenities` array → hide amenities row entirely (see Empty States).
- Missing `rating` value → hide rating row rather than rendering "undefined".
- Missing icon in `DynamicIcon` → use a temporary placeholder with a code comment and note it per the Icons section (do not block implementation).
- Missing `description` → hide description block and, if there's nothing left to expand (no features/policies), hide the READ MORE trigger too.

---

# Empty States

- **Collapsed state (default):** only Amenities list + Description are visible (hero section is always shown above, independent of expand/collapse).
- **Single hero image:** if only one image is provided, confirm whether slider controls (arrows/dots) should hide automatically — mirror the reused Hero slider primitive's existing behavior for a single-item case.
- **No amenities and no more amenities:** hide the amenities row (and "ALL AMENITIES" trigger) without leaving empty spacing; do not render/open the amenities modal because there is no modal body content.
- **No top amenities but has more amenities:** hide the summary amenities row if needed, but the modal may still render the "MORE AMENITIES" section when triggered by an owning integration that exposes the trigger.
- **No more amenities:** omit the "MORE AMENITIES" section and separator if only top amenities exist.
- **No features:** omit the FEATURES block when expanded (don't render an empty heading).
- **No policies / no check-in-out data:** omit the POLICIES block when expanded.
- **No description and nothing to expand:** hide the READ MORE control entirely.

---

# Accessibility

- Hero slider must be keyboard navigable (mirror whatever accessibility pattern the reused Hero slider primitive already provides) and each slide image must have a meaningful `altText`.
- `hotelName` must render as a real `<h1>` element (or the appropriate heading level if this component is nested under another `<h1>` on the page — confirm heading hierarchy with existing page templates before finalizing).
- `hotelStar` must be exposed to screen readers as a readable phrase (e.g. "Rated 5 out of 5 stars") rather than a row of unlabeled icons; star icons themselves should be `aria-hidden`.
- `photo-library` and `share` trigger buttons are icon-only — both must have accessible names via `photoLibraryLabel` / `shareLabel` (`aria-label` or visually-hidden text), not rely on the icon alone.
- Location link must be a real focusable, keyboard-accessible link/button element with an accessible name (not icon-only).
- "READ MORE" / "READ LESS" control must be a `<button>` (not a styled `<span>`), with `aria-expanded` reflecting current state and `aria-controls` pointing to the expandable region.
- "ALL AMENITIES" trigger must be a `<button>` that opens an accessible dialog/modal.
- Amenities modal must include dialog semantics, a labelled header, keyboard-accessible close button, Escape-to-close behavior, focus management, and restored focus to the "ALL AMENITIES" trigger when closed — following whatever the shared Modal component already provides (do not modify Modal to add this).
- Amenity icons must have accessible labels (via the icon's adjacent text label — icons themselves should be `aria-hidden`).
- Rating info should be exposed to screen readers as a single readable phrase composed from the rating value, review count, and the translatable `reviewsLabel` (e.g. "Rated 4.8 out of 5 based on 248 reviews" when English labels are supplied) — not just visually adjacent fragments read separately.
- Maintain sufficient color contrast per existing design system tokens, including overlay text against hero slide images (confirm scrim/gradient treatment from Figma).

---

# Storybook

Create a complete Storybook implementation.

Treat Storybook as developer documentation.

Storybook visual wrapper:

- Use a tidy preview frame so the component sits inside a clean white bordered canvas instead of floating directly on the Storybook background.
- Use the wrapper only in stories; do not bake this outer frame into the production component.
- Recommended wrapper shape:

```tsx
const PropertyDetailSummaryStoryFrame = ({
  children,
}: {
  children: React.ReactNode;
}) => (
  <div className="w-full max-w-[1120px] p-6 bg-white border border-gray-100 shadow-sm rounded-md">
    {children}
  </div>
);
```

- Each story should render the component through this frame, for example:

```tsx
const renderInFrame = (args: PropertyDetailSummaryProps) => (
  <PropertyDetailSummaryStoryFrame>
    <PropertyDetailSummary {...args} />
  </PropertyDetailSummaryStoryFrame>
);

export const Default: Story = {
  render: renderInFrame,
  args: { ...mockPropertyDetailSummaryFields },
};
```

Document:

- component purpose
- prop descriptions
- Sitecore integration
- expected data shape
- accessibility
- implementation notes
- which parts reuse the Hero slider primitive, and how

---

# Storybook Stories

At minimum, include stories for:

- **HorizontalDefault** — collapsed, all fields populated, hero slider with multiple images
- **HorizontalExpanded** — Features + Policies visible (initial `isExpanded`/args set to expanded, if a controlled prop is used — see Developer Notes)
- **VerticalDefault** — side-by-side layout, all fields populated
- **VerticalSingleHeroImage** — vertical layout with one hero image
- **VerticalNoRating** — vertical layout without rating
- **VerticalLongDescription** — vertical layout with long description (verifies truncation)
- **SingleHeroImage** — hero slider with only one image, confirming slider controls hide/adapt appropriately
- **NoRating** — rating fields empty, row hidden
- **NoAmenities** — amenities array empty, row hidden
- **MoreThanFourAmenities** — confirms only first 4 render inline + "ALL AMENITIES" trigger appears
- **AllAmenitiesModal** — clicks "ALL AMENITIES", verifies modal title, "AMENITIES YOU'LL ENJOY", partial separator, "MORE AMENITIES", and grid rows appear, then closes it
- **AllAmenitiesModalTopOnly** — modal with the top amenities section only, omitting separator and "MORE AMENITIES" when `moreAmenities` is empty
- **AllAmenitiesModalManyMoreAmenities** — verifies more amenities wrap in rows of 4 icon + label items
- **LongDescription** — verifies text wrapping / no overflow
- **LongHotelName** — verifies H1 hotel name wraps/truncates correctly per Figma without breaking overlay layout
- **PartialExpandedData** — expanded state with missing Features or missing Policies (confirms each block hides independently)
- **MissingIconDocumented** — a story (or MDX note) documenting that missing `DynamicIcon` entries use a placeholder + code comment and must be listed, not silently substituted without a note

---

# Storybook Controls

Expose controls for:

- `fields.*` text values (including hero labels)
- `heroImages` array (src + altText)
- `hotelStarRating` number
- `amenities` array (icon + label pairs)
- `moreAmenities` array (icon + label pairs)
- `features` array
- `policies.checkInTime` / `checkOutTime`
- `onLocationClick` / `onPhotoLibraryClick` / `onShareClick` (actions/logging in Storybook)

---

# Mock Data

Provide mock data as a **separate file** (`PropertyDetailSummary.mock.ts`, sitting next to the component), so Storybook stories can import it directly — matching the `mockPropertyDetailSummaryFields` import used in the Storybook Stories section above. Keep it in the same folder as the component for discoverability, following the pattern of other atoms in this folder (verify naming convention against an existing atom's mock file).

```ts
// PropertyDetailSummary.mock.ts
import { PropertyDetailSummaryProps } from "./PropertyDetailSummary.types";

export const mockPropertyDetailSummaryFields: PropertyDetailSummaryProps = {
  fields: {
    hero: {
      hotelName: { value: "Ocean Drive Resort & Spa" },
      hotelStarLabel: { value: "Rated" },
      photoLibraryLabel: { value: "View photo gallery" },
      shareLabel: { value: "Share this hotel" },
    },
    location: {
      addressLabel: { value: "123 Ocean Drive, Miami, FL" },
    },
    rating: {
      value: { value: "4.8/5" },
      reviewsCount: { value: "248" },
      reviewsLabel: { value: "reviews" },
    },
    description: {
      value:
        "A beachfront hotel offering stunning ocean views, direct beach access, and modern amenities for a relaxing getaway.",
    },
    readMoreLabel: { value: "READ MORE" },
    readLessLabel: { value: "READ LESS" },
    allAmenitiesLabel: { value: "ALL AMENITIES" },
    modalTitle: { value: "All Amenities" },
    amenitiesYoullEnjoyTitleLabel: { value: "AMENITIES YOU'LL ENJOY" },
    moreAmenitiesTitleLabel: { value: "MORE AMENITIES" },
    closeLabel: { value: "Close" },
    featuresTitleLabel: { value: "FEATURES" },
    policiesTitleLabel: { value: "POLICIES" },
    checkInLabel: { value: "Check-in" },
    checkOutLabel: { value: "Check-out" },
  },
  heroImages: [
    { src: "/mock/hero-1.jpg", altText: { value: "Hotel exterior at sunset" } },
    {
      src: "/mock/hero-2.jpg",
      altText: { value: "Pool overlooking the ocean" },
    },
    { src: "/mock/hero-3.jpg", altText: { value: "Deluxe room interior" } },
  ],
  hotelStarRating: 5,
  amenities: [
    { icon: "beach", label: { value: "Beachfront" } },
    { icon: "wifi", label: { value: "Free WiFi" } },
    { icon: "parking", label: { value: "Free Parking" } },
    { icon: "restaurant", label: { value: "On-site Restaurant" } },
  ],
  moreAmenities: [
    { icon: "pool", label: { value: "Pool" } },
    { icon: "gym", label: { value: "Gym" } },
    { icon: "spa", label: { value: "Spa" } },
    { icon: "bar", label: { value: "Bar" } },
    { icon: "laundry", label: { value: "Laundry" } },
    { icon: "airport-transfer", label: { value: "Airport Transfer" } },
    { icon: "meeting-room", label: { value: "Meeting Room" } },
    { icon: "room-service", label: { value: "Room Service" } },
  ],
  features: [
    { label: { value: "Free cancellation available" } },
    { label: { value: "Pet friendly" } },
    { label: { value: "Non-smoking rooms" } },
    { label: { value: "24-hour front desk" } },
  ],
  policies: {
    checkInTime: { value: "03:00 PM" },
    checkOutTime: { value: "12:00 PM" },
  },
};
```

Guidelines for the mock data file:

- Types must come from the real component's exported prop types (`PropertyDetailSummary.types.ts` or equivalent) — do not duplicate/re-declare shapes inline in the mock, to avoid drift.
- Keep amenity/icon names in the mock aligned with **actual confirmed `DynamicIcon` names** (see Icons section) — do not invent icon names here that don't exist in the icon set.
- Provide the mock as the single source of truth reused across all Storybook stories (via spreading/overriding, as shown in the Storybook Stories example) rather than each story redefining its own literal data — keeps stories DRY and consistent with the "no duplicated logic" code quality requirement.
- If useful for other consumers (e.g. unit tests), export the mock so it can be reused there too instead of tests defining their own separate fixture.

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

Open items to confirm before/while implementing:

- Exact `Field` prop pattern used in `PropertyFilter` (mirror it, don't invent a new shape).
- ~~Whether expand/collapse local UI state is acceptable within a "stateless" component~~ **Resolved:** expand/collapse is internal local UI state, default **collapsed**, opened via "READ MORE" click and closed via "READ LESS" click. It is not a Sitecore/data-driven prop. This is still considered acceptable for a "stateless" component since it's presentational-only, not business/data state.
- ~~Whether the All Amenities modal should be separate/out of scope~~ **Resolved:** include it in this component/ticket. Open/close state is internal local UI state. The body follows the Figma modal node with top amenities, a partial-width separator when both sections exist, and `moreAmenities` rendered 4 items per row.
- Exact registered `DynamicIcon` names for `marker-pin-01`, `trip-advisory`, `hotelIcon`, `photo-library`, `share`, and the star icon used for `hotelStar` (naming may differ slightly in the icon set).
- ~~Whether reviews count is a pre-formatted string field or should be composed client-side from a raw number + translated "reviews" label~~ **Resolved:** Figma shows rating info as `4.8/5 (248 reviews)`. `4.8/5` comes from `rating.value`, `248` comes from `rating.reviewsCount`, and `reviews` is `rating.reviewsLabel` so it can be translated. Do not pass or render one preformatted `"(248 reviews)"` field.
- Whether the Hero component's "multiple items slider" variant can be directly composed/wrapped as-is, or whether only its underlying slider primitive/hook is reusable — confirm before implementation and document the chosen approach here. Do not modify the Hero component itself either way.
- Exact expected behavior when `onPhotoLibraryClick` / `onShareClick` are not provided (e.g. hide the trigger vs. render a disabled/no-op button) — confirm with design/product if not obvious from Figma.
- Confirm heading hierarchy on the page(s) where this component is used, to ensure `hotelName` as `<h1>` doesn't conflict with another `<h1>` on the same page.

---

# Final Validation

Before finishing, verify:

- Figma matches implementation, including the hero slider and its overlay content/positioning.
- Tailwind follows project conventions.
- Storybook covers all variants, including hero slider states.
- Storybook stories render inside a tidy white bordered wrapper frame.
- Component is stateless.
- Hero slider reuses the existing Hero component's multi-item slider pattern/primitive rather than duplicating carousel logic, and the Hero component itself was not modified.
- Sitecore integration is clean, including hero overlay labels.
- Modal shell follows the existing design-system modal pattern where practical, with only header, close button, and body content for this component; the Modal component itself was not modified.
- Amenities modal opens, closes, restores focus, renders the top amenities section, conditionally renders the partial-width separator, and renders `moreAmenities` in rows of 4.
- DynamicIcon is used correctly.
- No `any` types.
- No duplicated code.
- Missing icons use a temporary placeholder with a code comment (expected icon name + location) and are noted in a dedicated list.
- Code is production-ready.

---

# Success Criteria

The resulting component should:

- be pixel-perfect against the Figma design, including the hero slider section
- integrate seamlessly into the project
- use Tailwind CSS
- be stateless
- be Sitecore-ready
- use DynamicIcon for every icon
- include complete Storybook documentation
- be scalable for future enhancements
- be composed of small, reusable, composable sub-parts (not a monolithic component) and reuse existing shared atoms wherever possible, including the Hero slider primitive
- no unnecessary interaction states or visual variants are introduced
