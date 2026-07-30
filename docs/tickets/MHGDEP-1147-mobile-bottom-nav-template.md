# MHGDEP-1147: Mobile Bottom Navigation Template

## Summary / Scope

- **Ticket Link:** `https://minorgroup.atlassian.net/browse/MHGDEP-1147`
- **Figma Link:** `N/A`

### Core Objectives

- **Establish Mobile Feature Serialization:** Introduce a new backend module configuration (`Feature.MH.Mobile`) to serialize headless mobile site structures, templates, layout renderings, settings, and standard branch values.
- **Implement Bottom Navigation Schema:** Formulate templates for bottom navigation lists and link items, establishing strict fields for `Id`, `Title`, `Icon`, and `Action`.
- **Pre-Configure Core App Tabs:** Instantiate localized default content items under the site tenant's global mobile data directory (`Project.MH.MobileContent`), defining the structure and links for the primary application views: Home, Explore, Book, and Account.
- **Support Native Mobile Deep Linking:** Configure action fields with custom deep-link URI schemes (`minorhotels://`) and external asset URLs (Google Drive hosted images) to support headless native clients.

---

## Technical Details & Architecture

### Component & State Management

- **Template Structuring & Inheritance:**
  - **BottomNav Folder (`{D96E42E0-CA5F-4A0F-8353-5CF68A38b2d4}`):** A container template parenting navigation items. Configured with standard insert options (`__Standard Values`) to allow authors to quickly insert `BottomNav` or child `BottomNav Folder` instances.
  - **BottomNav (`{B18C9532-0261-424A-BA2D-740DC6E69C50}`):** Inherits from the global Base template `{1930BBEB-7805-471A-A3BE-4858AC7CF696}` and encapsulates the properties of a single tab.
- **Field Schema Definitions:**
  - **Id (`{FDC9DD71-5F3E-470D-A745-3F69EC8DF6DB}`):** A Single-Line Text field utilized as a programmatic string identifier (e.g. `nav_home`, `nav_explore`) for native client identification.
  - **Title (`{6B6FC932-4C48-436F-BF50-AEB2F899248B}`):** A Single-Line Text field for localized label delivery.
  - **Icon (`{0D46F74F-E9D8-4B34-9430-998EE2EB94B6}`):** A General Link field referencing the hosted location of the tab's visual asset.
  - **Action (`{FCDDEAC0-7995-424E-B9BE-99A3B00421D5}`):** A General Link field hosting the navigation redirection destination, configured using the mobile application's native schema (e.g., `minorhotels://book`).

### Authentication & Preview Behaviour

- **Preview Support:** This ticket delivers backend content templates, site setup structures, and static items intended for consumption by native mobile apps through the headless Sitecore Layout Service/APIs. Consequently, Next.js rendering previews are not applicable to these backend-only serialization definitions.
- **Route / RBAC Policy:** Publicly exposed layout metadata. No Next.js or website-specific authentication context or authorization routing policies are affected.

---

## Component Implementation & File Changes

### 📂 Modified Workspace Files

- **Sitecore Helix Serialization (Backend Templates & Data Items)**
  - `src/feature/MH.Components/MH.Mobile/Feature.MH.Mobile.module.json`: Serialization module mapping paths for layout renderings, system setup configurations, templates, and branches.
  - `src/feature/MH.Components/MH.Mobile/items/branchesMobile/Mobile.yml`: Category item for template branches.
  - `src/feature/MH.Components/MH.Mobile/items/renderingsMobile/Mobile.yml`: Category item for mobile renderings.
  - `src/feature/MH.Components/MH.Mobile/items/systemMobile/Mobile.yml`: Settings configuration category item.
  - `src/feature/MH.Components/MH.Mobile/items/systemMobile/Mobile/Mobile Headless Site Collection Setup.yml`: Setup settings item for the Mobile headless site collection.
  - `src/feature/MH.Components/MH.Mobile/items/systemMobile/Mobile/Mobile Headless Site Setup.yml`: Setup settings item for the Mobile headless site.
  - `src/feature/MH.Components/MH.Mobile/items/templatesMobile/Mobile.yml`: Templates organization root folder.
  - `src/feature/MH.Components/MH.Mobile/items/templatesMobile/Mobile/BottomNav Folder.yml`: Mobile bottom navigation folder template.
  - `src/feature/MH.Components/MH.Mobile/items/templatesMobile/Mobile/BottomNav Folder/__Standard Values.yml`: Standard values configuration adding master insert rules.
  - `src/feature/MH.Components/MH.Mobile/items/templatesMobile/Mobile/BottomNav.yml`: Schema definition for individual tab template.
  - `src/feature/MH.Components/MH.Mobile/items/templatesMobile/Mobile/BottomNav/Content.yml`: Fields container.
  - `src/feature/MH.Components/MH.Mobile/items/templatesMobile/Mobile/BottomNav/Content/Id.yml`: Unique programmatic client ID field.
  - `src/feature/MH.Components/MH.Mobile/items/templatesMobile/Mobile/BottomNav/Content/Title.yml`: Localized menu title field.
  - `src/feature/MH.Components/MH.Mobile/items/templatesMobile/Mobile/BottomNav/Content/Icon.yml`: Hosted tab icon asset reference link.
  - `src/feature/MH.Components/MH.Mobile/items/templatesMobile/Mobile/BottomNav/Content/Action.yml`: Tab deep link target URL configuration.
  - `src/project/MH.MobileContent/Project.MHBase.Mobile.module.json`: Content serialization module configuration utilizing a non-overwriting `CreateOnly` push scope.
  - `src/project/MH.MobileContent/items/dataMobileContentMHBase/Mobile.yml`: Mobile global data items parent node.
  - `src/project/MH.MobileContent/items/dataMobileContentMHBase/Mobile/BottomNav Folder.yml`: Live instance bottom navigation bar holder.
  - `src/project/MH.MobileContent/items/dataMobileContentMHBase/Mobile/BottomNav Folder/Home.yml`: Pre-configured navigation node for HOME tab.
  - `src/project/MH.MobileContent/items/dataMobileContentMHBase/Mobile/BottomNav Folder/Explore.yml`: Pre-configured navigation node for EXPLORE tab.
  - `src/project/MH.MobileContent/items/dataMobileContentMHBase/Mobile/BottomNav Folder/Book.yml`: Pre-configured navigation node for BOOK tab.
  - `src/project/MH.MobileContent/items/dataMobileContentMHBase/Mobile/BottomNav Folder/Account.yml`: Pre-configured navigation node for ACCOUNT tab.

---

## Verification & Testing

### 🧪 Local Quality Checklist

- [x] **Type Check:** Verified Next.js compilation runs successfully (`npm run type-check` compiles with 0 errors).
- [x] **Lint Validation:** Verified linting passes cleanly (`npm run lint` or `npm run lint:migration` with 0 errors).
- [x] **Architectural Verification:** Verified general front-end compilation and routing configuration.
- [x] **Visual / Storybook Validation:** Verified no regression exists across the front-end components.

### 📝 Validation Results / Evidence

- Verified that the front-end codebase remains fully compile-safe and lint-compliant following the introduction of backend-level configurations:
  ```bash
  > npm run type-check
  # Compilation finished successfully with 0 errors
  ```
  ```bash
  > npm run lint:migration
  # Executed cleanly with 0 lint violations across front-end files
  ```
- Checked Sitecore CLI compatibility: Module configuration JSON structures conform to Sitecore's schema rules, ensuring frictionless serialization synchronization into target environments.
