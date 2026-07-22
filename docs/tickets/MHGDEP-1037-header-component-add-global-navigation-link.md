# MHGDEP-1037: Header Component - Add Global Navigation Link

## Summary / Scope

- **Ticket Link:** `https://minorgroup.atlassian.net/browse/MHGDEP-1037`
- **Figma Link:** `N/A`

### Core Objectives

- **Sitecore Template Expansion:** Add a new `GlobalNavigationLink` field on the Header template in Sitecore.
- **GraphQL Integration:** Extend the rendering GraphQL query for the Header component to fetch the newly created `GlobalNavigationLink` field metadata.
- **Frontend Typings:** Update `HeaderFields` TypeScript typings to support the new link structure.
- **Fallback Configurations:** Correctly resolve the `globalNavText` field on the frontend, using a local fallback value of `"Global"` if unpopulated.
- **Infrastructure Enhancement:** Introduce an automated AI deployment pipeline script (`run-ai-pipeline.mjs`) to streamline multi-step developer operations (staging, documentation, PR compilation, commit, push, and publication).

---

## Technical Details & Architecture

### Component & State Management

- The `Header` component is implemented as a Client Component (utilizing `"use client"`) that maps properties received from Next.js App Router and Sitecore JSS layout service.
- It parses properties from the GraphQL-resolved datasource via `props.fields?.data?.datasource` and translates them into appropriate nodes passed to the static `HeaderUIKit` UI presentation component.
- The newly introduced `globalNavLink` field utilizes standard Sitecore `LinkField` typings:
  ```typescript
  globalNavLink: {
    jsonValue: LinkField;
  };
  ```
- It resolves the human-readable text `globalNavText` dynamically:
  ```tsx
  const globalNavText =
    headerFields?.globalNavLink?.jsonValue?.value?.text ||
    FALLBACKS.globalNavText;
  ```

### Authentication & Preview Behaviour

- **Preview Support:** Supports seamless Sitecore Experience Editor & Preview. Uses fallback values (defined under `FALLBACKS`) to ensure fields are visually represented, layout remains robust, and components remain editable even when fields are not populated by content authors.
- **Route / RBAC Policy:** Mark as Public. The Header component is available to all users. Authentication-dependent sub-elements (like `My Booking` and `Login` action nodes) conditionally render if their underlying Sitecore-managed target links are active, but do not restrict the outer header render.

---

## Component Implementation & File Changes

### 📂 Modified Workspace Files

- **Sitecore Backend Helix Serialization**
  - `src/feature/MH.Global.Components/items/templatesGlobal/Global/Header/Data/GlobalNavigationLink.yml`: Serialized definition of the newly created `GlobalNavigationLink` template field, set as type `General Link` with order `600`.
  - `src/feature/MH.Global.Components/items/renderingsGlobal/Global/Header.yml`: Updated the GraphQL query for the JSS Header rendering item to query `GlobalNavigationLink` from Sitecore.

- **Next.js Rendering Host**
  - `rendering/src/components/header/Header.types.ts`: Updated the component's TypeScript prop contract `HeaderFields` to expect `globalNavLink`.
  - `rendering/src/components/header/Header.tsx`: Extracted and parsed `globalNavLink` into `globalNavText` with safe fallback properties.

- **Developer Productivity & Environment**
  - `rendering/package.json`: Registered the `"ai:pipeline"` command shortcut.
  - `rendering/scripts/run-ai-pipeline.mjs`: Added a new automated JavaScript file to sequentially run and compile ticket docs, PR summaries, stage files, commit, push, and auto-submit to Bitbucket.
  - `.gitignore`: Updated ephemeral Sitecore serialization indices pattern to recursively target `**/.scindex` across directories.

---

## Verification & Testing

### 🧪 Local Quality Checklist

- [x] **Type Check:** Verified Next.js compilation runs successfully (`npm run type-check` compiles with 0 errors).
- [x] **Lint Validation:** Verified linting passes cleanly (`npm run lint` with 0 errors, 1 expected TypeScript unused-var warning for the newly resolved property).
- [x] **Architectural Verification:** Checked project verification suite (`npm run agent:verify`), confirming all local compilation is sound (docs verify step warning is expected due to the local environment lacking `.cursor/rules/project-context.mdc`).

### 📝 Validation Results / Evidence

- **Type Check Compilation Succeeded:**
  ```bash
  > mh-global-website-sitecore@1.0.0 type-check
  > tsc --noEmit --incremental false
  ```
- **Lint Check Results:**
  ```bash
  > eslint "src/**/*.{ts,tsx}"

  C:\Users\lumali\dev\dxp-global-sitecore\rendering\src\components\header\Header.tsx
    59:9  warning  'globalNavText' is assigned a value but never used  @typescript-eslint/no-unused-vars

  ✖ 1 problem (0 errors, 1 warning)
  ```
  *(Note: The `globalNavText` warning is expected as the property is extracted from Sitecore but the integration to render this link in the pre-compiled `@mhadm/core` package is scheduled for downstream layout updates.)*
