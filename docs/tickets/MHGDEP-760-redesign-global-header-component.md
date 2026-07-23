# MHGDEP-760: Redesign Global Header Component

## Summary / Scope

- **Ticket Link:** `https://minorgroup.atlassian.net/browse/MHGDEP-760`
- **Figma Link:** `https://www.figma.com/design/V5Cd0l2pg6viGoQw7F0kWI/Design-System?node-id=6009-240&p=f&m=dev`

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

### Authentication & Preview Behaviour

- **Preview Support:** Operates seamlessly under Sitecore Preview/Editing mode. Accepts default parameters and fallbacks to render gracefully when session data is absent or being edited.
- **Route / RBAC Policy:** Publicly exposed component at the UI Kit level, with session and profile mappings resolved higher up in layout or wrapper levels, keeping this atom presentational and highly reusable.

---

## Component Implementation & File Changes

### 📂 Modified Workspace Files

- **Design System Specs**
  - `rendering/docs/specs/design-system.md`: Comprehensive rewrite establishing the authoritative Minor Hotels Design System workflow, specifications, and definition of done.

- **Figma/Workspace Integration**
  - `.gemini/settings.json`: Configured standard personal access token definitions for the Figma Developer MCP server integration.

- **Component Registry & Client Imports**
  - `rendering/.sitecore/import-map.client.ts`: Registered `DEFAULT_LABELS` mapping for the UI Kit workspace.
  - `rendering/src/mh-web-core/ui-kit/src/components/atoms/index.ts`: Exported the newly implemented `Header` component as `HeaderAtom` and its props shape.

- **Header Component Implementation (New Files)**
  - `rendering/src/mh-web-core/ui-kit/src/components/atoms/Header/Header.tsx`: Core presentational and interactive header element layout.
  - `rendering/src/mh-web-core/ui-kit/src/components/atoms/Header/Header.stories.tsx`: Storybook stories demonstrating image/video backgrounds and auth states.
  - `rendering/src/mh-web-core/ui-kit/src/components/atoms/Header/Header.test.tsx`: Complete suite of unit tests verifying all rendering pathways and interactive selectors.
  - `rendering/src/mh-web-core/ui-kit/src/components/atoms/Header/index.ts`: Simple package entrypoint.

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
Exhaustive tests cover interactive menus, language selector toggles, responsive breakpoints, mock logo overrides, and profile badge state logic:
```bash
$ npx jest src/mh-web-core/ui-kit/src/components/atoms/Header
Test Suites: 1 passed, 1 total
Tests:       15 passed, 15 total
Snapshots:   0 total
Time:        0.761 s, estimated 1 s
Ran all test suites matching src/mh-web-core/ui-kit/src/components/atoms/Header.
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
ℹ duration_ms 505.178875

ℹ tests 9
ℹ suites 0
ℹ pass 9
ℹ fail 0
ℹ duration_ms 1824.625583
```
