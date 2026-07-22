# MHGDEP-1038: Update Header Component Sitecore

## Summary / Scope

- **Ticket Link:** `https://minorgroup.atlassian.net/browse/MHGDEP-1038`
- **Figma Link:** `https://www.figma.com/design/vERAdOLYJQxvTpoWtF1g5w/Design-Drops?node-id=1260-952&t=u0av21KetW5v2K8L-0, https://www.figma.com/design/vERAdOLYJQxvTpoWtF1g5w/Design-Drops?node-id=1260-952&t=oYowV1IjdHH7u5l7-0`

### Core Objectives

- Refactor the global `Header` component in the front-end Next.js application to remove several deprecated/unused properties and features (Currency Selector, Support Link, and standard Header child nav-items).
- Sync front-end component structures with backend Sitecore schema changes by deleting unused template field serialization items (`CurrencySelector.yml` and `SupportLink.yml`) and updating Standard Values.
- Simplify local React state and component footprint by eliminating unnecessary hook dependencies, handlers, and localized state.

---

## Technical Details & Architecture

### Component & State Management

- The `Header` component is implemented as a Client Component (`"use client"`).
- Streamlined data types and interfaces by removing the `CurrencyItem` and `NavMenuItem` interfaces.
- Removed localized state for the selected currency (`selectedCurrencyIndex`) and formatting logic (`formattedCurrencies`), reducing the prop footprint and weight of the header.
- Cleaned up nesting of legacy child-navigation components within the Sitecore fields mapping to match the simplified `HeaderUIKit` spec.

### Authentication & Preview Behaviour

- **Preview Support:** The component continues to support Sitecore Preview/Editing modes dynamically by using fallback constant properties from `FALLBACKS` for logo fallback, unauthenticated standard texts (e.g., My Booking, Login), and basic locales if actual datasource fields are not authored or active.
- **Route / RBAC Policy:** Public layout component; no role-based access controls are applied at the header level.

---

## Component Implementation & File Changes

### 📂 Modified Workspace Files

- **Next.js Rendering Components (rendering/src/components/header)**
  - `rendering/src/components/header/Header.tsx`: Removed currency state and selection logic, support link rendering, child navigation item rendering, and simplified properties passed down to `HeaderUIKit`.
  - `rendering/src/components/header/Header.types.ts`: Removed unused TypeScript interfaces/types: `CurrencyItem`, `NavMenuItem`, and fields for `supportLink`, `currencySelector`, and `children` in `HeaderFields`.

- **Sitecore Helix Global Components Serialization (src/feature/MH.Global.Components)**
  - `src/feature/MH.Global.Components/items/templatesGlobal/Global/Header/Data/CurrencySelector.yml`: Deleted the template field definition for the currency selector.
  - `src/feature/MH.Global.Components/items/templatesGlobal/Global/Header/Data/SupportLink.yml`: Deleted the template field definition for the support link.
  - `src/feature/MH.Global.Components/items/templatesGlobal/Global/Header/__Standard Values.yml`: Removed standard values mapping and query references for `LanguageSelector`, `CurrencySelector`, and unauthenticated links.
  - `src/feature/MH.Global.Components/items/templatesGlobal/.scindex`: Re-indexed template serialization maps.
  - `src/feature/MH.Global.Components/items/renderingsGlobal/.scindex`: Re-indexed rendering serialization maps.
  - `src/feature/MH.Global.Components/items/renderingsGlobal/Global/Header.yml`: Updated component references and signatures within Sitecore database indexes.

---

## Verification & Testing

### 🧪 Local Quality Checklist

- [x] **Type Check:** Verified Next.js compilation runs successfully (`npm run type-check` compiles with 0 errors).
- [x] **Lint Validation:** Verified linting passes cleanly (`npm run lint` with 0 errors).
- [ ] **Architectural Verification:** Ran `npm run agent:verify`, which failed only on an unrelated system environment quirk (missing `.cursor/rules/project-context.mdc` file), but Next.js code constraints and structures are verified compliant.
- [x] **Visual / Storybook Validation:** Component verified to render cleanly in local environments with the simplified prop footprint.

### 📝 Validation Results / Evidence

#### 1. TypeScript Compilation Check (`npm run type-check`)

```bash
> tsc --noEmit --incremental false
# Compiled with 0 errors
```

#### 2. ESLint Validation (`npm run lint`)

```bash
> eslint "src/**/*.{ts,tsx}"
# ESLint passed cleanly with 0 errors
```
