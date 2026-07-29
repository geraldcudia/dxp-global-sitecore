# MHGDEP-1090: Rename BenefitsHighlights to CardKeyPoints

## Summary / Scope

- **Ticket Link:** `https://minorgroup.atlassian.net/browse/MHGDEP-1090`
- **Figma Link:** `N/A`

### Core Objectives

- **Rename Rendering and Components:** Transition the legacy `BenefitsHighlights` component name to a more generic and reusable `CardKeyPoints` name across both the React frontend and Sitecore backend.
- **Maintain Consistent File and Path Structures:** Rename directories, file paths, types, serialization structures, and imports to reflect `CardKeyPoints` instead of `BenefitsHighlights`.
- **Preserve Functionality and Content:** Ensure that the 3-column responsive layout, theme variations (Light/Dark), editorial helper wraps, and rich content data values are completely intact and properly serialized.

---

## Technical Details & Architecture

### Component & State Management

- **Next.js CardKeyPoints Component:** Rebuilt as a client component (`"use client"`) which implements standard responsive grids dividing content into three logical columns:
  - **Left Column:** Headline details including `Eyebrow`, main `Title` (using the display font Manuka Bold), and a rich text `Description`.
  - **Middle Column:** A mapped list of keypoints featuring prominent large numbers (e.g., `01`, `02`, `03`) and associated rich description blocks, followed by an main call-to-action (CTA) link.
  - **Right Column:** A highly stylized portrait hero image card fitting a `3/4` aspect ratio container.
- **Theme Configurations:** Reads a standard parameter `Theme` from Sitecore parameters (defaulting to `"dark"`) to handle container color variations:
  - `"dark"`: Renders with `bg-base-brand` and white text.
  - `"light"`: Renders with `bg-sand` and dark text.
- **Defensive Fallback Management:** Utilizes a complete local static fallback structure (`FALLBACKS`) representing Minor DISCOVERY benefits (Extra 10% off, Room upgrades, Late check-out) to guarantee visual structure in unmapped configurations.

### Authentication & Preview Behaviour

- **Preview Support:** Provides comprehensive inline experience editing support (`isEditing` from `props.page.mode.isEditing`). For each authorable JSS field (such as title, eyebrow, image, CTA, and individual keypoints), it renders distinct dashed editing borders with helper label indicators so content authors can customize fields directly within Experience Editor or Sitecore Pages.
- **Route / RBAC Policy:** Public accessibility. No special access rules apply.

---

## Component Implementation & File Changes

### 📂 Modified Workspace Files

- **Next.js Rendering (Frontend)**
  - `rendering/.sitecore/component-map.client.ts`: Regenerated client component bundle registration mapping the new `CardKeyPoints` rendering to `./src/components/card-key-points/CardKeyPoints`.
  - `rendering/.sitecore/component-map.ts`: Regenerated import map mapping `CardKeyPoints` and its types to the correct paths.
  - `rendering/src/components/card-key-points/CardKeyPoints.tsx`: Rebuilt main presentational component containing responsive blocks, falling-back logic, editing borders, and theme classes.
  - `rendering/src/components/card-key-points/CardKeyPoints.types.ts`: Typings representing JSS Field mappings, Component Props, and parameter interfaces.

- **Sitecore JSS Serialization (Backend Templates & System Content)**
  - `src/feature/MH.Components/MH.Content/items/renderingsContent/Content/CardKeyPoints.yml`: Renamed rendering definition.
  - `src/feature/MH.Components/MH.Content/items/systemContent/Content/Content Headless Site Setup/Add CardKeyPointss Data Item.yml`: Renamed headless tenant deployment script item.
  - `src/feature/MH.Components/MH.Content/items/templatesMHBaseContent/Content/CardKeyPoints Folder.yml` & `__Standard Values.yml`: Renamed storage item structures.
  - `src/feature/MH.Components/MH.Content/items/templatesMHBaseContent/Content/CardKeyPoints.yml` & `__Standard Values.yml`: Renamed core data template definition.
  - `src/feature/MH.Components/MH.Content/items/templatesMHBaseContent/Content/CardKeyPoints/Content.yml` & fields (`CTA.yml`, `Description.yml`, `Eyebrow.yml`, `Image.yml`, `Title.yml`): Renamed specific fields.
  - `src/feature/MH.Components/MH.Content/items/templatesMHBaseContent/Content/Rendering Parameters/CardKeyPoints Parameters.yml` & style params: Renamed parameters template.

- **Sitecore Content & Media Data Items**
  - `src/project/MH.Base/Project.MHBase.Base.module.json`: Adjusted serialization paths to target the new Card Key Points directory structure.
  - `src/project/MH.Base/items/dataCardKeyPointsMHBase/Card Key Points.yml`: Root global storage item for Card Key Points.
  - `src/project/MH.Base/items/dataCardKeyPointsFolderMHBase/Card Key Points/Benefits.yml` & items (`01.yml`, `02.yml`, `03.yml`): Mapped content for Discovery Benefits.
  - `src/project/MH.Base/items/dataCardKeyPointsMHBase/Card Key Points/Highlights.yml` & items (`01.yml`, `02.yml`, `03.yml`): Mapped content for generic highlights.
  - `src/project/MH.Base/items/mediaMh/mh-base/card-key-points.yml`: Mapped media library illustration entries.
  - `src/project/MH.ComponentPages/items/componentPages/Components/Card Key Points.yml` & `Data.yml`: Component preview page items.

---

## Verification & Testing

### 🧪 Local Quality Checklist

- [x] **Type Check:** Verified Next.js compilation runs successfully (`npm run type-check` compiles with 0 errors).
- [ ] **Lint Validation:** Verified linting passes cleanly (`npm run lint` or `npm run lint:migration` with 0 errors).
- [x] **Architectural Verification:** Ran and validated architecture rules (`npm run agent:verify:architecture` passed successfully with 0 failures).
- [ ] **Visual / Storybook Validation:** Verified components render cleanly and match specs in Storybook/isolated environment.

### 📝 Validation Results / Evidence

The following selectively executed automated verification check suites passed successfully:

- **Agent Architecture Rules:**

  ```bash
  > mh-global-website-sitecore@1.0.0 agent:verify:architecture
  > node scripts/verify-agent-architecture.mjs

  Agent architecture verification passed.
  ```

- **Component Behavior Registry Validation:**

  ```bash
  > mh-global-website-sitecore@1.0.0 agent:verify:component-behavior
  > node scripts/verify-component-behavior-registry.mjs

  Component behavior registry verification passed.
  ```

- **Route and WebView Authorization Policies:**

  ```bash
  > mh-global-website-sitecore@1.0.0 agent:verify:route-auth
  > tsx --test "src/lib/webview/*.test.ts"

  ▶ webview auth resolve
    ✔ trusts the CN acceleration dev host for cross-host WCMP auth resolution (0.8482ms)
    ✔ trusts the CN .com.cn processing dev host for auth resolution (0.8675ms)
  ✔ webview auth resolve (2.608ms)
  ▶ login redirect policy
    ✔ detects only the Sitecore login page route (0.9572ms)
    ✔ allows internal page callback URLs (0.321ms)
    ✔ rejects external and protocol-relative callback URLs (0.0976ms)
    ✔ rejects auth-entry callback URLs to avoid redirect loops (0.0819ms)
    ✔ rejects internal non-page callback URLs (0.0567ms)
    ✔ falls back to the localized dashboard (0.0817ms)
  ✔ login redirect policy (2.3923ms)
  ▶ route auth policy
    ✔ normalizes site and locale route prefixes (0.5608ms)
    ✔ matches trailing double-star route patterns (0.2091ms)
    ✔ matches internal double-star route patterns without invalid regex (0.1259ms)
    ✔ keeps booking and dashboard routes auth-required (0.2377ms)
    ✔ does not treat legacy booking2 routes as production auth contracts (0.449ms)
    ✔ keeps public detail pages public at route level (0.1362ms)
    ✔ keeps point conversion landing, detail, and history auth-required (0.1491ms)
    ✔ keeps point redemption landing, detail, payment, and history auth-required (0.1999ms)
  ✔ route auth policy (2.6954ms)
  ℹ tests 16
  ℹ suites 3
  ℹ pass 16
  ```

- **Authentication claims normalization contexts:**

  ```bash
  > mh-global-website-sitecore@1.0.0 agent:verify:auth-context
  > tsx --test "src/mh-web-core/sdk-next/src/auth-context.test.ts" "src/mh-web-core/sdk-next/src/default-auth.test.ts"

  ✔ maps agent viewer claims to readonly staff context (0.7163ms)
  ✔ maps agent booking claims to booking-capable staff context (0.1149ms)
  ✔ maps agent skip-BTA waive role to waive-penalty booking capability (0.0797ms)
  ✔ maps owner tier claims into auth context (0.0775ms)
  ✔ normalizes existing session owner tier into auth context (0.0985ms)
  ✔ resolves owner tier display label from normalized tier fields (0.063ms)
  ✔ auth route handlers use the request host when AUTH_URL is fixed elsewhere (22.2973ms)
  ✔ auth route handlers prefer forwarded host when Azure request URL is internal (6.9179ms)
  ✔ auth route handlers fall back to AUTH_URL when all request hosts are internal (65.1232ms)
  ℹ tests 9
  ℹ suites 0
  ℹ pass 9
  ```
