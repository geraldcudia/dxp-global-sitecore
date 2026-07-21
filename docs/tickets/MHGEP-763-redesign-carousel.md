```markdown
# Carousel & Carousel Spotlight – Mobile Web Implementation Spec

Stack: React + Next.js
Reference (desktop) implementation:

- Carousel: rendering/src/mh-web-core/ui-kit/src/components/atoms/Carousel/Carousel.tsx
- Carousel Spotlight: rendering/src/mh-web-core/ui-kit/src/components/atoms/CarouselSpotlight/CarouselSpotlight.tsx

---

## 1. Carousel

Component path: `rendering/src/mh-web-core/ui-kit/src/components/atoms/Carousel/Carousel.tsx`

| #   | Variant key           | Human-readable name     | Description                     | Original label      | Figma link                                                                                               |
| --- | --------------------- | ----------------------- | ------------------------------- | ------------------- | -------------------------------------------------------------------------------------------------------- |
| 1   | `autoplay-overlay`    | Discovery Carousel      | High-level inspiration          | Autoplay overlay    | https://www.figma.com/design/vERAdOLYJQxvTpoWtF1g5w/Design-Drops?node-id=1511-29091&t=LXm0HEjgRbm0zJwX-4 |
| 2   | `variable-width`      | Destination Showcase    | Individual hotel properties     | Variable Width      | https://www.figma.com/design/vERAdOLYJQxvTpoWtF1g5w/Design-Drops?node-id=1268-7345&t=LXm0HEjgRbm0zJwX-4  |
| 3   | `badge-price-overlay` | Offers Showcase         | Special deals & booking         | Badge Price Overlay | https://www.figma.com/design/vERAdOLYJQxvTpoWtF1g5w/Design-Drops?node-id=1268-7345&t=BH1jRtw2XpbvsAtN-4  |
| 4   | `things-to-do`        | Activity Guide Carousel | Local experiences & sightseeing | things to do        | https://www.figma.com/design/vERAdOLYJQxvTpoWtF1g5w/Design-Drops?node-id=1565-36634&t=BH1jRtw2XpbvsAtN-4 |

> Links above are the ones you shared, is pointing to the the mobile frames.

---

## 2. Carousel Spotlight

Component path: `rendering/src/mh-web-core/ui-kit/src/components/atoms/CarouselSpotlight/CarouselSpotlight.tsx`

| #   | Variant key        | Human-readable name                             | Original label                        | Figma link                                                                                              |
| --- | ------------------ | ----------------------------------------------- | ------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| 1a  | `split-header`     | Split Spotlight – Header                        | Split (header)                        | https://www.figma.com/design/vERAdOLYJQxvTpoWtF1g5w/Design-Drops?node-id=1268-7343&t=BH1jRtw2XpbvsAtN-4 |
| 1b  | `split-body`       | Split Spotlight – Body                          | Split (body)                          | https://www.figma.com/design/vERAdOLYJQxvTpoWtF1g5w/Design-Drops?node-id=1268-7344&t=BH1jRtw2XpbvsAtN-4 |
| 1c  | `split-colored-bg` | Split Spotlight – Colored Background (No Image) | Split without image, background color | https://www.figma.com/design/vERAdOLYJQxvTpoWtF1g5w/Design-Drops?node-id=1268-7347&t=BH1jRtw2XpbvsAtN-4 |
| 2   | `full-spotlight`   | Full Spotlight                                  | Spotlight                             | https://www.figma.com/design/vERAdOLYJQxvTpoWtF1g5w/Design-Drops?node-id=1268-7348&t=BH1jRtw2XpbvsAtN-4 |

---

## 3. General Requirements

- Build with **React + Next.js**.
- Provide **mobile web view** for every variant above, based on the linked design.
- Layout must be **responsive** (fluid/adaptive across mobile breakpoints, not a fixed-width scaled-down desktop view).
- Support **dark and light theme**:
  - Dark theme → text color white.
  - Light theme → text color uses ink color from typography tokens.
- **Pixel perfect** against Figma.
- Use **implemented typography** tokens (no ad-hoc font sizes/weights).
- Alignment, color, and spacing must match Figma **exactly**.
- Icons must come from the **dynamic icon** component/system (no hardcoded SVGs).

## 4. Component Props / API

- Reuse the existing prop interface from the desktop `Carousel.tsx` / `CarouselSpotlight.tsx` as the base — do not redesign the API from scratch.
- Extend it only where needed for mobile (e.g. `mobileItemsPerView`, `enableSwipe`) and for Sitecore labels (see Section 10).
- Document the final prop interface per component (name, type, required/optional, default value) in a `*.types.ts` file, consistent with existing sibling components.
- Variant selection should be driven by a single `variant` prop using the variant keys defined in Sections 1 & 2 (e.g. `variant="autoplay-overlay"`), not separate boolean flags per variant.

## 5. Breakpoints

- Mobile web range: **360px – 767px** viewport width (confirm against the design system's existing breakpoint tokens rather than hardcoding new values).
- Tablet/desktop breakpoints stay as already defined in the existing desktop implementation — do not modify those.
- Any breakpoint-dependent value (items visible, gutter, card width) must come from the design token / theme system, not inline magic numbers.

## 6. Accessibility (a11y)

- Carousel container uses appropriate ARIA role (e.g. `role="region"` with `aria-roledescription="carousel"`) and `aria-label` sourced from a Sitecore label.
- Next/Prev controls (if present on mobile) must have descriptive `aria-label`s (translatable, not hardcoded English), and be keyboard-operable (Tab/Enter/Space).
- Each slide should expose its position to assistive tech (e.g. `aria-label="Slide 2 of 5"`), respecting live-region behavior for autoplay variants.
- Autoplay variants must respect `prefers-reduced-motion` and provide a way to pause (do not autoplay indefinitely without a pause affordance).
- Images require meaningful `alt` text sourced from Sitecore field data, not empty or generic strings.

## 7. Interaction / Gesture Spec

- Support native touch **swipe/drag** to navigate between slides on mobile (check what gesture library, if any, the existing desktop `Carousel.tsx` already uses and stay consistent with it rather than introducing a new dependency).
- Swipe should feel native: momentum/inertia scroll, snap to nearest item on release.
- Autoplay Overlay variant: swipe interaction should pause autoplay while the user is actively dragging, and resume after a short idle delay.
- Variable Width variant: partial next-item peek at the edge to signal scrollability.
- Carousel transitions horizontally with a smooth slide animation (approximately 300–500ms). Images should load progressively to minimise layout shifts.
- carousel spotlight mobile version: Image size expands upon hover

## 8. Empty / Loading / Error States

- Define a loading state (skeleton/placeholder) matching the card shape of each variant while data is being fetched.
- Define an empty state (no items returned) — hide the component or show a Sitecore-driven empty-state message, per existing repo convention.
- Define an image-load-failure fallback (placeholder image/background) so broken images don't break card layout.

## 9. Image Handling

- Use `next/image` for all imagery (no raw `<img>` tags), with responsive `sizes` matching each variant's mobile card width.
- Lazy-load offscreen slides; only the first visible slide(s) should be prioritized/eager-loaded.
- Maintain the exact aspect ratio per variant as defined in Figma at each breakpoint.

## 10. Sitecore Integration – Labels

- Inspect the current source of `Carousel.tsx` and `CarouselSpotlight.tsx` (desktop implementation, listed above) and find every **static/hardcoded string** (titles, CTA text, badge text, aria-labels, alt text, empty-state text, etc.).
- Convert each one into a **label field/prop** sourced from Sitecore instead of a literal string, following the existing `useSitecoreContext` / field-props pattern already used elsewhere in this repo (do not invent a new pattern — match the convention used by sibling components).
- Labels must be **translatable** (Sitecore Text/Rich Text field type).
- Output a table mapping `current static string -> new label field name -> component prop name` for each variant, and update the component prop types accordingly.
- Do not remove non-text/behavioral props (autoplay speed, breakpoints, etc.) — only literal display strings become Sitecore label fields.
- Add an **`isDynamic`** flag/field (per existing Sitecore convention in this repo) to indicate whether the carousel/spotlight items are dynamically sourced (e.g. from a datasource/personalization/API-driven list) vs manually curated by the content editor. This flag should drive whether the component renders editor-entered items or fetches items dynamically at runtime, and must be reflected in the component prop types and Storybook stories (one story per `isDynamic: true/false` state).

## 11. Sitecore Component Registration

- Register/update the rendering definition for each variant in Sitecore (rendering item, variant/placeholder definitions) so content editors can pick a variant from the existing variant-selector pattern used by other multi-variant components in this repo.
- Ensure new label fields are added to the corresponding Sitecore template with correct field types and are exposed in the appropriate Experience Editor rendering variant.

## 12. Analytics / Tracking

- Follow the existing tracking pattern already used by the desktop `Carousel.tsx` / `CarouselSpotlight.tsx` (same event names/taxonomy) — do not introduce a new schema.
- Track, at minimum: carousel impression, item click, swipe/navigation interaction, and (for autoplay) autoplay pause/resume.
- Include `variant` key (from Sections 1 & 2) as an event property so analytics can differentiate between e.g. Discovery Carousel vs Offers Showcase.

## 13. Storybook Stories

- Add `.stories.tsx` for each variant listed above (mobile viewport), covering:
  - Light theme / Dark theme
  - Default state + edge cases (e.g. long text, missing image, single item)
  - Loading and empty states (see Section 8)
  - Mocked Sitecore label field values (since labels now come from Sitecore, not hardcoded strings)
- File location follows existing convention next to the component (e.g. `Carousel.stories.tsx`, `CarouselSpotlight.stories.tsx`).
- Use the existing Storybook setup/decorators already configured in the repo (theme switcher, viewport addon for mobile) — do not add a new Storybook config.

## 14. Definition of Done / Acceptance Criteria

- [ ] Matches Figma pixel-for-pixel at mobile breakpoint(s): spacing, color, typography, alignment, icons.
- [ ] Works correctly in both light and dark theme.
- [ ] Swipe/drag interaction feels native, no jank, snaps correctly.
- [ ] All static strings replaced by Sitecore labels; content editors can edit/translate every visible text without a code change.
- [ ] Passes basic a11y checks (keyboard nav, screen reader labels, reduced-motion respected).
- [ ] Loading, empty, and image-error states implemented.
- [ ] Analytics events fire correctly per variant.
- [ ] Storybook stories present and reviewed for every variant, both themes.
- [ ] Reviewed/signed off against this spec by design (Figma) and content (Sitecore) stakeholders.

## 15. Deliverables Checklist (for implementing agent)

- [ ] Mobile-responsive React + Next.js implementation for all 4 Carousel variants
- [ ] Mobile-responsive React + Next.js implementation for all 4 Carousel Spotlight variants (Split-Header, Split-Body, Split-Colored Background, Full Spotlight)
- [ ] Dark/light theme support per variant
- [ ] All static strings replaced with translatable Sitecore label props + mapping table
- [ ] Sitecore rendering/variant registration updated
- [ ] Analytics events wired per variant
- [ ] Storybook stories per variant (mobile viewport, both themes)
- [ ] Pixel-perfect check against the Figma links above (spacing, color, alignment, typography, icons via dynamic icon system)
```
