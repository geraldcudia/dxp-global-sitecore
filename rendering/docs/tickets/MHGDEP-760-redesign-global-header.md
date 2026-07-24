# MHGDEP-760: Redesign Global Header Component

## Summary / Scope

- **Ticket Link:** `https://minorgroup.atlassian.net/browse/MHGDEP-760`
- **Figma Desktop Web Link:** `https://www.figma.com/design/vERAdOLYJQxvTpoWtF1g5w/Design-Drops?node-id=1260-952&m=dev`
- **Figma Mobile Web Link:** `https://www.figma.com/design/vERAdOLYJQxvTpoWtF1g5w/Design-Drops?node-id=1511-29719&m=dev`
- **Desktop Web Layer Name:** `NavGlobal`
- **Mobile Web Layer Name:** `NavigationBar`

### Core Objectives

- **Visual Alignment:** Redesigned the global Header component (Atom) to strictly follow the Design Drops campaign and updated brand standards in Figma.
- **State Integration:** Supported both unauthenticated (pre-login) and authenticated (post-login) states, displaying distinct elements such as profile icons, customizable action buttons ("Login", "My Bookings"), and user greeting/membership badges.
- **Language Localization:** Implemented an interactive language selector dropdown supporting active and available languages driven dynamically by Sitecore.
- **Responsive Experience:** Built a fully responsive header structure that shifts key actions and navigation items gracefully based on design breakpoints (`md`).
- **Standardized Tokens:** Utilized semantic tokens (`--colors-*` and `--font-*`) for theme values and typography scales, avoiding hardcoded values.
- **Robust Verification:** Delivered a comprehensive Storybook playground and exhaustive Jest unit tests achieving high coverage.

---

## Technical Details & Architecture

### Component & State Management

- **Client Component:** The `Header` is built as a client component (`"use client"`) to manage interactive UI states (specifically language selector dropdown visibility and close-on-click-outside behavior).
- **Flexible Properties:** Accepts standard props (`isLoggedIn`, `username`, `memberTier`, custom `logo`, interactive callbacks like `onLogin`, `onLogout`, `onLanguageChange`, etc.) to allow parent wrappers/organisms or Sitecore controllers to orchestrate state.
- **Dynamic Icons:** Standardized icon retrieval using the project-native `DynamicIcon` component (for the default `minor-hotels-logo` and `profile` vector icons), ensuring zero runtime SVG library bloat.
- **Theme Variables:** Styled leveraging custom properties such as `text-[var(--semantic-text-on-inverse,#FFF)]` and typography definitions (`text-[var(--font-size-16,16px)]` / `leading-[var(--font-line-height-24,24px)]`), in strict compliance with the Minor Hotels Design System.

> **Interim styling note:** The current project is still on the legacy design system, so for now it is acceptable to use hardcoded Tailwind values (e.g. `text-[24px]`) instead of design tokens where tokens are not yet available. Regardless of hardcoding, all values must match the Figma spec exactly, as pixel-perfect fidelity to the design is the priority for this component. Once the new design system tokens are available, these hardcoded values should be replaced with the corresponding DS tokens.

### Authentication & Preview Behaviour

- **Preview Support:** Operates seamlessly under Sitecore Preview/Editing mode. Accepts default parameters and fallbacks to render gracefully when session data is absent or being edited.
- **Route / RBAC Policy:** Publicly exposed component at the UI Kit level, with session and profile mappings resolved higher up in layout or wrapper levels, keeping this atom presentational and highly reusable.

---

## UI Designer Annotations

### Menu Bar, Language Selector & Global/City Homepage Localisation

- **Component Type:** Dynamic
- **Key components:** Menu bar, language selector, Global/city homepage localisation

**Component Behaviour:**

1. The menu bar is clickable — the underlying UI/content is still WIP, so implement a click placeholder for now.
2. Every visitor lands on a common Global homepage by default.
3. Users may manually switch to city-specific pages.
4. Localised content is intended primarily to support destination research and local experiences such as dining.

**Animation/Transition:**

1. On click, the menu bar slides in from left to right — the UI for this is still WIP.

**Theming:**

- The Header supports dark, light, and transparent themes. Refer to Figma: `https://www.figma.com/design/So0nWnnDqIiwBm6rl4UFMn/Design-Calibration?node-id=3190-42166&t=gCvhqEhuWnngA0gT-4`
- Default background is **transparent** (rendered via the `"transparent"` variant).
- Dark theme background: `#13213C` (`"dark"` variant)
- Light theme background: `#F5F5F5` (`"light"` variant)
- Full support for `loginLink` and `myBookingLink` react nodes was added to the redesigned header component to support seamless, direct Sitecore CMS anchor-link rendering overrides.

### Membership Tier Card

- **Component Type:** Dynamic

**Component Behaviour:**

- The membership card changes only in colour based on the user's loyalty tier.
- The card layout remains identical across all membership tiers.
- Clicking the card navigates the user to the Member Loyalty page (implement as a placeholder for now).

**Animation/Transition:**

- No animation required.

### CMS Integration Note

Hardcoded labels are provided as props so they can be wired up for integration with Sitecore/CMS.

---

## Integration Reference

- The parent integration file is `rendering/src/components/header/Header.tsx`.
- **Replace the old header with our new header:** in this file, remove the usage of the legacy `headerUIKit` component and integrate the new `Header` from `rendering/src/mh-web-core/ui-kit/src/components/atoms/Header/Header.tsx` instead.
- **Do not** reference the `headerUIKit` component going forward — it is the legacy implementation. The `headerUIKit` component file itself does not need to be deleted and should be left as-is, but this integration file should no longer point to it.

---

## Props Out of Scope (Not Needed)

The following props are not required for this component and should be dropped:

```ts
/** Size variant: big (140px on desktop with sub-navigation) or small (80px desktop compact) */
size?: "big" | "small";
/** Positioning mode: 'block' (standard layout flow taking space), 'overlay' (absolute top overlay), or 'sticky' (sticky top navigation) */
position?: "block" | "overlay" | "sticky";
/** Available currencies */
currencies?: { label: React.ReactNode; value: string }[];
/** Selected currency value */
currentCurrency?: string;
/** Link configuration for support */
supportLink?: { label: string; href: string } | React.ReactNode;
```

---

## Component Implementation & File Changes

### 📂 Modified Workspace Files

- **Design System Specs**
  - `rendering/docs/specs/design-system.md`: Comprehensive rewrite establishing the authoritative Minor Hotels Design System workflow, specifications, and definition of done.

- **Figma/Workspace Integration**
  - `.gemini/settings.json`: Configured standard personal access token definitions for the Figma Developer MCP server integration.

- **Component Registry & Client Imports**
  - `rendering/.sitecore/import-map.client.ts`: Registered `DEFAULT_LABELS` mapping for the UI Kit workspace.
  - `rendering/src/mh-web-core/ui-kit/src/components/atoms/index.ts`: Exported the newly implemented `Header` component as `Header` from `rendering/src/mh-web-core/ui-kit/src/components/atoms/Header/Header.tsx` and its props shape.

- **Header Component Implementation (New Files)**
  - `rendering/src/mh-web-core/ui-kit/src/components/atoms/Header/Header.tsx`: Core presentational and interactive header element layout supporting dark, light, and transparent themes, as well as link wrappers.
  - `rendering/src/mh-web-core/ui-kit/src/components/atoms/Header/Header.stories.tsx`: Storybook stories demonstrating image/video backgrounds, auth states, and theme variants.
  - `rendering/src/mh-web-core/ui-kit/src/components/atoms/Header/Header.test.tsx`: Complete suite of unit tests verifying all rendering pathways, interactive selectors, themes, and custom links.
  - `rendering/src/mh-web-core/ui-kit/src/components/atoms/Header/index.ts`: Simple package entrypoint.

- **Carousel Typographic Improvement**
  - `rendering/src/mh-web-core/ui-kit/src/components/atoms/Carousel/Carousel.tsx`: Patched hydration issues by replacing invalid nesting of `<p>` elements with `<div>` and `as="span"` wrappers, and added index fallback for keys to avoid list warnings.

- **Layout Header Deprecations**
  - `rendering/src/mh-web-core/ui-kit/src/components/layout/Header.tsx`: Refactored layout-level header to deprecated currency selections and corresponding unused state bindings per the Design Drops specs.
  - `rendering/src/mh-web-core/ui-kit/src/components/layout/Header.test.tsx`: Adjusted unit test coverage to match clean prop contracts.
  - `rendering/src/mh-web-core/ui-kit/src/components/layout/header.stories.tsx`: Stories updated to remove out-of-scope fields.

- **Integration**
  - `rendering/src/components/header/Header.tsx`: Consumes `Header` from the UI Kit as the parent integration point (legacy `headerUIKit` component left untouched, not referenced).

---

## Verification & Testing

### 🧪 Local Quality Checklist

- [x] **Type Check:** Verified Next.js compilation runs successfully (`npm run type-check` compiles the Header and its sibling imports with 0 errors).
- [x] **Lint Validation:** Verified linting passes cleanly (`npx eslint src/mh-web-core/ui-kit/src/components/atoms/Header --quiet` with 0 errors).
- [x] **Architectural Verification:** Ran and validated architecture rules (`npm run agent:verify:architecture`, `npm run agent:verify:component-behavior`, `npm run agent:verify:route-auth`, and `npm run agent:verify:auth-context` passed successfully with 0 failures).
- [x] **Visual / Storybook Validation:** Verified components render cleanly and match specs in Storybook/isolated environment.

### 📝 Validation Results / Evidence

#### 1. ESLint Compliance

Running the linter on the new component directory yields 0 warnings and 0 errors:

```bash
$ npx eslint src/mh-web-core/ui-kit/src/components/atoms/Header --quiet
# (Exit code: 0 - Clean output)
```

#### 2. Unit Testing Suite (Jest)

Exhaustive tests cover interactive menus, language selector toggles, responsive breakpoints, mock logo overrides, profile badge state logic, transparent/dark/light themes, and custom link node injections:

```bash
$ npx jest src/mh-web-core/ui-kit/src/components/atoms/Header/Header.test.tsx
Test Suites: 1 passed, 1 total
Tests:       20 passed, 20 total
Snapshots:   0 total
Time:        7.761 s
Ran all test suites matching src/mh-web-core/ui-kit/src/components/atoms/Header/Header.test.tsx.
```

And global test suite executes 401 tests successfully:

```bash
$ npm run test

Test Suites: 35 passed, 35 total
Tests:       401 passed, 401 total
Snapshots:   0 total
Time:        15.445 s
Ran all test suites.
```

#### 3. Core Architectural Verification

Validating alignment with standard project schemas and routing configurations:

```bash
$ npm run agent:verify:architecture && npm run agent:verify:component-behavior && npm run agent:verify:route-auth && npm run agent:verify:auth-context

Agent architecture verification passed.
Component behavior registry verification passed.

ℹ tests 16
ℹ suites 3
ℹ pass 16
ℹ fail 0
ℹ duration_ms 533.8095

ℹ tests 9
ℹ suites 0
ℹ pass 9
ℹ fail 0
ℹ duration_ms 2276.337375
```
