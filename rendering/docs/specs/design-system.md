# Minor Hotels (Company B) — Design System Documentation

This document serves as the absolute source of truth for the Minor Hotels design system, defining developer constraints, styling rules, and semantic variable mappings.

All future UI development and component refactoring must strictly adhere to this specification.

---

## Core Developer & AI Rules

### Rule 1: Forbid Raw Primitives & Hex Codes

No raw Tailwind primitive color classes (e.g., `bg-blue-500`, `text-amber-300`) or hardcoded arbitrary hex values (e.g., `text-[#13213c]`, `bg-[#fbf8f1]`) are allowed in component files. Always use the specified **Semantic Design Tokens** to maintain theme consistency.

### Rule 2: Spacing Boundaries

- **Standard Tailwind Spacing:** Standard spacing utilities (`p-1`, `m-2`, `gap-3`) are **ONLY** permitted for minor, layout-agnostic micro-adjustments inside tight component containers.
- **Semantic Layout & Structure Spacing:** All major structural gaps, container paddings, block margins, and layout columns **MUST** use the new semantic variables (e.g., `p-padding-lg`, `gap-inline-md`, `my-margin-dsk-lg`). Redefining numeric spacing keys is strictly forbidden.

### Rule 3: Component Generation Alignment

All future component generations or styling refactoring must strictly bind elements to the Minor Hotels theme collections defined below.

### Rule 4: Component Reuse & Iconography

Always utilize existing standard UI components (e.g., `<Button/>`, `<Typography/>`) before attempting to construct custom DOM elements from scratch. For any iconography, you **MUST** use the `<DynamicIcon/>` component. If the exact requested icon is not available in the local library, you must fall back to the nearest semantic equivalent rather than omitting the icon, leaving a placeholder, or importing an external library.

---

## Semantic Tailwind Classes Cheat Sheet

### 1. Typography (Responsive Utility Classes)

These responsive utility classes automatically scale down for mobile viewports (`max-width: 992px`) to ensure flawless mobile readability:

| Utility Class                 | Typeface              | Desktop Font Size (LH) | Mobile Font Size (LH) | Tracking          | Primary Usage                              |
| :---------------------------- | :-------------------- | :--------------------- | :-------------------- | :---------------- | :----------------------------------------- |
| `typography-hero`             | Manuka Bold           | `170px` (`154px`)      | `96px` (`86px`)       | `0`               | Hero banner headings, splash pages         |
| `typography-h1`               | Manuka Bold           | `128px` (`116px`)      | `72px` (`64px`)       | `0`               | Primary page titles, major section headers |
| `typography-h2`               | Manuka Bold           | `96px` (`86px`)        | `54px` (`48px`)       | `0`               | Section headers                            |
| `typography-h3`               | Manuka Bold           | `72px` (`64px`)        | `40px` (`36px`)       | `0`               | Subsection headers, prominent callouts     |
| `typography-h4`               | Manuka Bold           | `56px` (`48px`)        | `30px` (`28px`)       | `0`               | Card titles, group labels                  |
| `typography-h5`               | Manuka Bold           | `40px` (`36px`)        | `30px` (`28px`)       | `0`               | Small card titles, widget headers          |
| `typography-subheading-sm`    | Plus Jakarta Sans SB  | `14px` (`20px`)        | `14px` (`20px`)       | `1.4px`           | Tags, badges, small labels                 |
| `typography-subheading-md`    | Plus Jakarta Sans SB  | `16px` (`24px`)        | `16px` (`24px`)       | `1.6px`           | Interactive labels, list headers           |
| `typography-subheading-lg`    | Plus Jakarta Sans SB  | `22px` (`30px`)        | `16px` (`24px`)       | `2.2px` / `1.6px` | Section subheadings                        |
| `typography-subheading-xl`    | Plus Jakarta Sans SB  | `30px` (`42px`)        | `22px` (`28px`)       | `3px` / `2.2px`   | Featured subheading blocks                 |
| `typography-subheading-2xl`   | Plus Jakarta Sans SB  | `40px` (`56px`)        | `30px` (`42px`)       | `4px` / `3px`     | Major section subheadings                  |
| `typography-body-xs`          | Plus Jakarta Sans Reg | `12px` (`18px`)        | `12px` (`18px`)       | `0`               | Legal footers, fine print, timestamps      |
| `typography-body-sm`          | Plus Jakarta Sans Reg | `14px` (`20px`)        | `14px` (`20px`)       | `0`               | Secondary descriptions, captions           |
| `typography-body-md`          | Plus Jakarta Sans Reg | `16px` (`24px`)        | `16px` (`24px`)       | `0`               | Default body text                          |
| `typography-body-lg`          | Plus Jakarta Sans Reg | `22px` (`30px`)        | `16px` (`24px`)       | `0`               | Feature highlight descriptions             |
| `typography-body-xl`          | Plus Jakarta Sans Reg | `30px` (`42px`)        | `22px` (`36px`)       | `0`               | Intro paragraphs, pull quotes              |
| `typography-body-2xl`         | Plus Jakarta Sans Reg | `40px` (`56px`)        | `30px` (`42px`)       | `0`               | Hero introductory text block               |
| `typography-button-sm`        | Plus Jakarta Sans Med | `14px` (`20px`)        | `14px` (`20px`)       | `0`               | Small action triggers, minor links         |
| `typography-button-md`        | Plus Jakarta Sans Med | `16px` (`24px`)        | `16px` (`24px`)       | `0`               | Default buttons                            |
| `typography-button-lg`        | Plus Jakarta Sans Med | `22px` (`28px`)        | `22px` (`28px`)       | `0`               | Prominent call-to-actions, hero CTAs       |
| `typography-button-wide-sm`   | Plus Jakarta Sans Med | `14px` (`20px`)        | `14px` (`20px`)       | `1.4px`           | Spaced action buttons (compact)            |
| `typography-button-wide-md`   | Plus Jakarta Sans Med | `16px` (`24px`)        | `16px` (`24px`)       | `1.6px`           | Spaced action buttons (standard)           |
| `typography-button-wide-lg`   | Plus Jakarta Sans Med | `22px` (`28px`)        | `22px` (`28px`)       | `2.2px`           | Spaced action buttons (large)              |
| `typography-caption`          | Plus Jakarta Sans Med | `12px` (`18px`)        | `12px` (`18px`)       | `0`               | Image captions, subtle metadata            |

### 2. Semantic Color Mappings

Reference these collections to apply colors contextually:

- **Surfaces & Backgrounds:**
  - `bg-base-sunken` (White surface)
  - `bg-base-surface` (White default background)
  - `bg-base-raised` (White raised surface)
  - `bg-base-brand` (Navy `#13213c` brand surface)
  - `bg-base-primary-lower` (Light gold `#fbf8f1` background)
  - `bg-base-secondary-lower` (Light neutral `#f5f5f5` background)
  - `bg-base-highlight-lower` (Soft gold `#e6dfce` highlight)
  - `bg-base-highlight-medium` (Sky Blue `#90cef1` highlight)
  - `bg-base-scrim-x-light` / `bg-base-scrim-light` / `bg-base-scrim-medium` / `bg-base-scrim-dark` (Standard modal overlay transparency ranges)

- **Semantic Text Mappings:**
  - `text-text-on-light-strong` (Navy `#13213c` on light surface)
  - `text-text-on-light-medium` (Navy `#323d5e` on light surface)
  - `text-text-on-light-subtle` (Neutral `#7a7a7a` on light surface)
  - `text-text-on-light-muted` (Neutral `#d4d4d4` on light surface)
  - `text-text-on-dark-strong` (White on dark/navy surface)
  - `text-text-on-dark-medium` (Gold `#f3eee2` on dark/navy surface)
  - `text-text-on-dark-subtle` (Neutral `#d4d4d4` on dark/navy surface)
  - `text-text-on-dark-muted` (Neutral `#5c5c5c` on dark/navy surface)

- **Semantic UI Mappings:**
  - `text-ui-brand-primary-dark` (Navy `#13213c`)
  - `text-ui-brand-primary-medium` (Navy `#323d5e`)
  - `text-ui-brand-primary-light` (Navy `#838dad`)
  - `text-ui-brand-primary-x-light` (Navy `#cacfe0`)
  - `text-ui-brand-primary-2x-light` (Navy `#e5e8f0`)

### 3. Spacing Mappings (Major Structure)

- **Inline Horizontal Spacing (`gap-inline-*`, `px-inline-*`):**
  - `gap-inline-xxs` (`2px`), `gap-inline-xs` (`4px`), `gap-inline-md` (`8px`), `gap-inline-lg` (`12px`), `gap-inline-xl` (`16px`), `gap-inline-2xl` (`20px`), `gap-inline-3xl` (`24px`), `gap-inline-4xl` (`32px`), `gap-inline-5xl` (`40px`), `gap-inline-6xl` (`56px`), `gap-inline-7xl` (`72px`)

- **Stack Vertical Spacing (`gap-stack-*`, `py-stack-*`):**
  - `gap-stack-xxs` (`2px`), `gap-stack-xs` (`4px`), `gap-stack-md` (`8px`), `gap-stack-lg` (`12px`), `gap-stack-xl` (`16px`), `gap-stack-2xl` (`20px`), `gap-stack-3xl` (`24px`), `gap-stack-4xl` (`32px`), `gap-stack-5xl` (`40px`), `gap-stack-6xl` (`48px`), `gap-stack-7xl` (`56px`), `gap-stack-8xl` (`64px`), `gap-stack-9xl` (`72px`)

- **Container Padding (`p-padding-*`):**
  - `p-padding-none` (`0px`), `p-padding-3xs` (`2px`), `p-padding-2xs` (`4px`), `p-padding-xs` (`8px`), `p-padding-md` (`12px`), `p-padding-lg` (`16px`), `p-padding-xl` (`20px`), `p-padding-2xl` (`24px`), `p-padding-3xl` (`32px`), `p-padding-4xl` (`40px`), `p-padding-5xl` (`48px`), `p-padding-6xl` (`64px`), `p-padding-7xl` (`72px`)

- **Page-Level Layout Margins (`mx-margin-dsk-*`, `mx-margin-mob-*`):**
  - Desktop: `mx-margin-dsk-none` (`0px`), `mx-margin-dsk-xs` (`12px`), `mx-margin-dsk-md` (`16px`), `mx-margin-dsk-lg` (`24px`), `mx-margin-dsk-xl` (`32px`), `mx-margin-dsk-2xl` (`40px`), `mx-margin-dsk-3xl` (`48px`)
  - Mobile (Standard layout padding): `mx-margin-mob-none` (`0px`), `mx-margin-mob-xs` (`12px`), `mx-margin-mob-md-3xl` (`16px`)

### 4. Corner Radius (`rounded-*`):

- `rounded-none` (`0px`)
- `rounded-xs` (`4px`)
- `rounded-sm` (`6px`)
- `rounded-md` (`8px`)
- `rounded-lg` (`16px`)
- `rounded-xl` (`24px`)
- `rounded-full` (`999px`)

### 5. Border Widths (`border-*`):

- `border-xs` (`0.5px`)
- `border-sm` (`1px`)
- `border-md` (`2px`)
- `border-lg` (`2px`)
