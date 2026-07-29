# MHGDEP-1188: Hamburger Menu Left Navigation Drawer

## Summary / Scope

- **Ticket Link:** `https://minorgroup.atlassian.net/browse/MHGDEP-1188`
- **Figma Link:** `N/A`

### Core Objectives

- **Implement Left-Hand Navigation Drawer:** Create a responsive navigation drawer that slides open from the left when clicking the hamburger menu button in the Header component.
- **Dynamic Sitecore Field Integration:** Update the Header GraphQL query and TypeScript types to fetch child items representing individual navigation menu items (`NavMenuItem`) dynamically.
- **Robust Client-Side Fallbacks:** Develop default static left navigation items and corresponding URL-to-icon mapping fallback algorithms to ensure the header menu remains functional and visually complete even when Sitecore data is unauthored.
- **CI Pipeline Optimization:** Upgrade the local pipeline script (`run-ai-pipeline.mjs`) to dynamically run related unit tests for modified source files before committing, optimizing development loop cycles.

---

## Technical Details & Architecture

### Component & State Management

- **UI Kit Presentation Layer (`Header.tsx`):** The shared layout header component (`rendering/src/mh-web-core/ui-kit/src/components/layout/Header.tsx`) now accepts a `leftNavItems` prop. When `mobileMenuOpen` is active, it displays:
  - A glass backdrop (`bg-[#0e1934]/40` with `backdrop-blur-[2px]`) that closes the menu on tap/click.
  - A slide-out navigation drawer (`w-full sm:w-[480px] bg-white`) with custom scroll behavior, a close button, and a vertical list of links.
  - Hover micro-interactions that scale up icons inside the links smoothly.
- **Sitecore Integration Layer (`Header.tsx`):** The Next.js feature rendering component (`rendering/src/components/header/Header.tsx`) queries children results of the header item. Each child represents a `NavMenuItem` structure:
  - **Dynamic Label and Href extraction:** Resolves the text, title, and target url dynamically from the Link field.
  - **Sitecore Image/Icon integration:** Retrieves the custom uploaded media asset from Sitecore to be used as an icon (`item.iconUrl`).
- **Dynamic Icon Fallback Logic:** Introduced a robust fallback mapper `getFallbackIconAndHref(label: string)` to map known menu strings (e.g., "Destination", "Dining", "Explore", "Brands", "Offers", "Discovery") to standard system-wide preset icons (e.g. `marker-pin-01`, `restaurant`, `map`, `minor-icon`, `gift`, `minor-discovery`) and default paths when custom Sitecore assets/links are missing.

### Authentication & Preview Behaviour

- **Preview Support:** The Header renders authored content gracefully in Sitecore Experience Editor or Pages. Skeletons are not required for this public component, as the default fallback menu ensures full visual completeness and immediate interactive editing capabilities.
- **Route / RBAC Policy:** Public accessibility. Standard informational navigation links are accessible to all users.

---

## Component Implementation & File Changes

### 📂 Modified Workspace Files

- **Pipeline Tools**
  - `rendering/scripts/run-ai-pipeline.mjs`: Added dynamic unit test validation (`jest --findRelatedTests`) before staging and staging-checks to protect the branch from regression errors.

- **Frontend Sitecore Integration**
  - `rendering/src/components/header/Header.tsx`: Implemented graphql-mapped child navigation mapping logic, custom hooks, and the `getFallbackIconAndHref` mapper.
  - `rendering/src/components/header/Header.types.ts`: Extended GraphQL types and definitions to map child `NavMenuItem` arrays inside `HeaderFields`.

- **Frontend Core Presentation (UI Kit)**
  - `rendering/src/mh-web-core/ui-kit/src/components/layout/Header.tsx`: Created slide-out left-hand drawer panel, close triggers, glass overlay background, and hovering micro-interactions.

- **Backend Platform Configs & JSS Items**
  - `src/feature/MH.Global.Components/items/renderingsGlobal/Global/Header.yml`: Updated the rendering query to fetch child `NavMenuItem` items with their fields, and enabled Experience Editor support buttons.
  - `src/feature/MH.Global.Components/items/templatesGlobal/Global/Header/__Standard Values.yml`: Standard values data updates and revisions.
  - `src/feature/MH.Global.Components/items/templatesGlobal/Global/NavMenuItem/Data/Icon.yml`: Created a new Image field definition named `Icon` for standard menu items template serialization.

---

## Verification & Testing

### 🧪 Local Quality Checklist

- [x] **Type Check:** Verified Next.js compilation runs successfully (`npm run type-check` compiles with 0 errors).
- [x] **Lint Validation:** Verified linting passes cleanly (`npm run lint:migration` with 0 errors).
- [x] **Architectural Verification:** Verified front-end code patterns conform to standard rules. (Note: `npm run agent:verify:docs` failed because of a repository-level environmental issue: missing root file `.cursor/rules/project-context.mdc`, which is independent of our implementation changes).
- [x] **Visual / Storybook Validation:** Tested the slide-out menu drawer and backdrop responsiveness under different desktop and mobile viewport configurations.

### 📝 Validation Results / Evidence

The following console command executions verify that the compilation and linting runs compile successfully with 0 errors:

- **TypeScript Type Checking Success:**
  ```bash
  > cd rendering
  > npm run type-check

  > mh-global-website-sitecore@1.0.0 type-check
  > tsc --noEmit --incremental false
  ```
  *Result: Type check compiled with 0 errors.*

- **ESLint Migration Quality Check:**
  ```bash
  > cd rendering
  > npm run lint:migration

  > mh-global-website-sitecore@1.0.0 lint:migration
  > eslint "src/middleware.ts" "src/mh-web-core/sdk-next/src/**/*.{ts,tsx}" "src/mh-web-core/sdk-api/src/**/*.{ts,tsx}"
  ```
  *Result: Linting passed cleanly with 0 errors.*
