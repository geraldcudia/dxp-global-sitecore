# Brand Design System Specification

This document serves as the absolute technical source of truth for the brand identity transition. It captures colors, typography, global effects, and mappings from the Figma Design Direction into the application codebase. Always get the color, size from variable. Never define inline random/other variables. 

---

## 1. Brand Color System

The brand color palette consists of Main/Primary Colors, Secondary/Accent Colors, full Tonal Scales, and Functional Colors. These are mapped directly to custom CSS properties (`--colors-*`) and Tailwind v4 themes (`--color-*`).

### 1.1 Main Colors (Core Brand Identity)

These primary brand colors establish the premium, high-contrast, and luxury tone of the visual design.

| Brand Name | Concept Role | Figma Token | CSS Custom Property | Hex Value | Core Intent & Placement |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Ink** | Primary Dark | `Navy 1000` | `--colors-brand-1000` | `#0E1934` | Background of major brand sections, dark header blocks, high-contrast hero layouts. |
| **Slate** | Primary Muted | `Navy 700` | `--colors-brand-700` | `#323D5E` | Subheadings, secondary buttons, outline borders, dark interactive elements. |
| **Misty** | Primary Light | `Navy 200` | `--colors-brand-200` | `#CACFE0` | Decorative cards, subtle dividers, accent frames, soft brand backgrounds. |
| **Linen** | Warm Neutral | `Gold 200` | `--colors-gold-secondary-200` | `#F2EBD9` | Core text background of light-mode sections, premium cards, container borders. |

*Note: Swatch swatch values map exactly to `Navy 1000`, `Navy 700` (`#2F4061` in block Swatch, `#323D5E` in Tonal Scale), `Navy 200`, and `Gold 200` respectively.*

### 1.2 Secondary & Highlight Accent Colors

| Brand Name | Role | Figma Token | CSS Custom Property | Hex Value | Core Intent & Placement |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Sand** | Secondary Warm | `Gold 300` | `--colors-gold-secondary-300` | `#E8DCBC` | Subtle highlights, section borders, button hovers, gold-neutral grids. |
| **Brass** | Accent Metallic | `Gold 600` | `--colors-gold-secondary-600` | `#B0A078` | Special call-to-actions, hero text highlights, active state rings, stars/achievements. |
| **Lagoon** | Primary Highlight | `Sky Blue 400` | `--colors-sky-400` | `#90CEF1` | Brand highlights, special status pills, high-visibility UI components, user benefits indicators. |

---

### 1.3 Full Brand Tonal Scales

Tonal scales enable consistent shading, interaction hover effects, and programmatic focus states.

#### Navy (Primary Brand / `--colors-brand-*`)
Used as the foundational scaling for UI components (cards, text, buttons, frames).
- `100` : `#E5E8F0`
- `200` : `#CACFE0` (Misty)
- `300` : `#A8B0C9`
- `400` : `#838DAD`
- `500` : `#626D90`
- `600` : `#475377`
- `700` : `#323D5E` (Slate)
- `800` : `#202B47`
- `900` : `#161F38`
- `1000`: `#0E1934` (Ink)

#### Gold (Secondary / `--colors-gold-secondary-*`)
Provides the luxury warm-neutral accent and background layering.
- `100` : `#FBF8F1`
- `200` : `#F2EBD9` (Linen)
- `300` : `#E8DCBC` (Sand)
- `400` : `#D8C89B`
- `500` : `#C4B286`
- `600` : `#B0A078` (Brass)
- `700` : `#998B68`
- `800` : `#7E7355`
- `900` : `#5D5640`
- `1000`: `#3E3A2C`

#### Sky Blue (Accent / Highlight / `--colors-sky-*`)
Used for refreshing highlight highlights and interactive triggers.
- `100` : `#EAF5FC`
- `200` : `#CFE8F7`
- `300` : `#AEDAF2`
- `400` : `#90CEF1` (Lagoon)
- `500` : `#6BB4DE`
- `600` : `#4A95C4`
- `700` : `#2F77A6`
- `800` : `#1F5E89`
- `900` : `#15486B`
- `1000`: `#0E3551`

#### Neutral / Gray Scale (`--colors-gray-neutral-*`)
Used for generic borders, structural content copy, and standard dark background states.
- `100` : `#F5F5F5`
- `200` : `#E8E8E8`
- `300` : `#D4D4D4`
- `400` : `#B8B8B8`
- `500` : `#9A9A9A`
- `600` : `#7A7A7A`
- `700` : `#5C5C5C`
- `800` : `#404040`
- `900` : `#2A2A2A`
- `1000`: `#171717`

#### Base Elements
- **White** : `#FFFFFF`
- **Black** : `#000000`

---

### 1.4 Functional / Alert Colors

Functional states map to system validation, inline messaging, banner notifications, and field errors.

#### Information (`--colors-blue-*`)
- `100` : `#E5F0FF` | `500` : `#2E7EDE` | `1000`: `#08234A`

#### Success (`--colors-success-*`)
- `100` : `#E5F8EF` | `500` : `#1FA56A` | `1000`: `#052C1D`

#### Warning (`--colors-yellow-*` or `--colors-warning-*`)
- `100` : `#FFF3E5` | `500` : `#E4881A` | `1000`: `#3F2204`

#### Error (`--colors-error-*`)
- `100` : `#FDEAEA` | `500` : `#D43838` (RED) | `1000`: `#380B0B`

---

## 2. Typography System

Our typography system operates on a **1.333 / Perfect Fourth** scale with clear, distinct roles assigned to headers, subheaders, body text, and caption labels.

### 2.1 Core Font Families

| Role | Font Name | Styling Intent | CSS Variable Mapping |
| :--- | :--- | :--- | :--- |
| **Display / Headlines** | `Manuka` | Condensed, confident, and unmistakable. Handled exclusively in **Bold**. Used to anchor hero moments and give our brand its signature premium voice. | `var(--font-family-display)` |
| **Subheadings & UI** | `Plus Jakarta Sans` | Clean geometry with friendly curves. Workhorse of all main interfaces, subheadings, navigation components, copy body, and buttons. | `var(--font-family-body)` |
| **Fallback Approach** | `Noto Sans` | Geometrically balanced curves, supporting global locales (Arabic, SC, TC, JP, KR, Thai). | `var(--font-family-secondary)` |

---

### 2.2 Complete Type Scale Specs

Sizes are specified in pixels with exact relative `rem` conversions (using `16px` baseline):

#### Hero & Page Headers (Manuka)
- **Hero** : `170px` (10.625rem) / line-height: `154px` (9.625rem) | letter-spacing: `0%` | Weight: **Bold**
- **Heading 1**: `128px` (8.0rem) / line-height: `116px` (7.25rem) | letter-spacing: `0%` | Weight: **Bold**
- **Heading 2**: `96px` (6.0rem) / line-height: `86px` (5.375rem) | letter-spacing: `0%` | Weight: **Bold**
- **Heading 3**: `72px` (4.5rem) / line-height: `64px` (4.0rem) | letter-spacing: `0%` | Weight: **Bold**
- **Heading 4**: `54px` (3.375rem) / line-height: `48px` (3.0rem) | letter-spacing: `0%` | Weight: **Bold**
- **Heading 5**: `40px` (2.5rem) / line-height: `36px` (2.25rem) | letter-spacing: `0%` | Weight: **Bold**

#### Subheadings (Plus Jakarta Sans — Uppercase)
- **Subheading 1**: `40px` (2.5rem) / line-height: `56px` (3.5rem) | letter-spacing: `20%` (0.5rem) | Weight: **Medium**
- **Subheading 2**: `30px` (1.875rem) / line-height: `42px` (2.625rem) | letter-spacing: `20%` (0.375rem) | Weight: **Medium**
- **Subheading 3**: `22px` (1.375rem) / line-height: `30px` (1.875rem) | letter-spacing: `20%` (0.275rem) | Weight: **Medium**
- **Subheading 4**: `16px` (1.0rem) / line-height: `24px` (1.5rem) | letter-spacing: `20%` (0.2rem) | Weight: **Medium**

#### Body Text & General Copy (Plus Jakarta Sans)
- **Body L** : `22px` (1.375rem) / line-height: `30px` (1.875rem) | letter-spacing: `0%` | Weight: **Regular**
- **Body M** : `16px` (1.0rem) / line-height: `24px` (1.5rem) | letter-spacing: `0%` | Weight: **Regular**
- **Body S** : `14px` (0.875rem) / line-height: `20px` (1.25rem) | letter-spacing: `0%` | Weight: **Regular**
- **Caption**: `12px` (0.75rem) / line-height: `18px` (1.125rem) | letter-spacing: `0%` | Weight: **Regular**

---

### 2.3 Interactive Element Scales (Buttons)

Button scales ensure readable, clickable boundaries with proper tracking. All fonts leverage `Plus Jakarta Sans` with **Medium (500)** weights.

#### Uppercase Buttons
- **Button L (Uppercase)**: `22px` (1.375rem) / line-height: `28px` (1.75rem) | letter-spacing: `10%` (0.137rem)
- **Button M (Uppercase)**: `16px` (1.0rem) / line-height: `24px` (1.5rem) | letter-spacing: `10%` (0.1rem)
- **Button S (Uppercase)**: `14px` (0.875rem) / line-height: `20px` (1.25rem) | letter-spacing: `10%` (0.087rem)

#### Standard Case Buttons
- **Button L**: `22px` (1.375rem) / line-height: `28px` (1.75rem) | letter-spacing: `0%`
- **Button M**: `16px` (1.0rem) / line-height: `24px` (1.5rem) | letter-spacing: `0%`
- **Button S**: `14px` (0.875rem) / line-height: `20px` (1.25rem) | letter-spacing: `0%`

---

## 3. Global Structural Styles & Effects

Global effects establish consistent spatial depth, hierarchy, and focal blurs in modal layering, dropdown systems, headers, and container blocks.

### 3.1 Depth & Elevation (Shadows)

The bright visual layout establishes **three tiers** of spatial elevation depending on component scale and function.

| Tier Name | Box Shadow Value | RGBA/Alpha Channel | CSS Value | Core Use Case |
| :--- | :--- | :--- | :--- | :--- |
| **High** | `0px 28px 40px 0px` | `rgba(0, 0, 0, 0.25)` | `0 28px 40px rgba(0,0,0,0.25)` | Modals, major popups, global overlays, floating premium frames. |
| **Medium** | `0px 10px 30px 0px` | `rgba(0, 0, 0, 0.25)` | `0 10px 30px rgba(0,0,0,0.25)` | Large hover lists, megamenus, desktop sidebar overlays. |
| **Low** | `0px 5px 10px 4px` | `rgba(0, 0, 0, 0.25)` | `0 5px 10px 4px rgba(0,0,0,0.25)`| Tooltips, button focus states, interactive small-card hover boundaries. |

### 3.2 Acrylic & Translucency (Blurs)

Used to build overlays, frosted-glass header banners, and drawer background blur systems.

- **Heavy Backdrop Blur**: `20px` (utility: `backdrop-blur-xl`)
- **Light Backdrop Blur**: `8px` (utility: `backdrop-blur-md`)

---

## 4. Technical Integration Guide (How to Modify)

This design system is programmatically powered by Next.js and Tailwind CSS v4 in the `rendering/` host.

### 4.1 Modifying Theme Variables

1. Go to `rendering/src/mh-web-core/ui-kit/src/themes/design-tokens.css`.
2. Locate the color block you wish to update (e.g. `Brand Colors - Navy` or `Gold Secondary Colors`).
3. Modify the hex value inside the `:root` pseudo-class:
   ```css
   /* Example: Updating Linen Primary Background Color */
   --colors-gold-secondary-200: #F2EBD9; /* New Brand Linen Color */
   ```

### 4.2 Tailwind Utility Configuration

Tailwind v4 theme values map directly using the `@theme` directive in `rendering/src/mh-web-core/ui-kit/src/themes/tailwind-theme.css`:
```css
@theme {
  /* This wires CSS Custom Property into tailwind utility "bg-brand-1000" */
  --color-brand-1000: var(--colors-brand-1000);
}
```
Any changes made in `design-tokens.css` propagate automatically throughout the entire system via these bindings. No recompilation or build configuration edits are required.

## Component Generation Rules

When generating code:

1. Never use icons directly from libraries.
2. Always use `DynamicIcon`.
3. Reuse existing design-system components before creating new ones.
4. New design tokens must be added to the global token collection.
5. Every new component must include:
   - Component file
   - Storybook story
   - Documentation
6. Components should follow Atomic Design:
   - Atom
   - Molecule
   - Organism
7. Avoid page-specific components unless reuse is impossible.