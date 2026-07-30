# MHGDEP-1077: Resolve Build and Serialization Issues

## Summary / Scope

- **Ticket Link:** `https://minorgroup.atlassian.net/browse/MHGDEP-1077`
- **Figma Link:** `N/A`

### Core Objectives

- **Consolidate Project Serialization Configurations:** Disable old legacy project module configurations (`Project.MHBase.Base.module.json`, `Project.MH.ComponentPages.module.json`, and `Project.MHBase.Mobile.module.json`) by renaming them to `.module.json.disabled` to prevent overlapping schema conflicts.
- **Introduce Unified Tenant-Level Serialization Structure:** Create `src/project/MH.Base.Tenant/Project.MH.Base.Tenant.module.json` to serialize and sync all items under `/sitecore/content/mh` (`tenantMHBase` content items, settings, presentation configurations, and test assets) as a unified, single project.
- **Establish Unified Rendering and Template Parameters:** Add rendering templates, standard values, and parameters specifically for the `Button` content rendering to ensure proper, error-free builds and schema synchronization on XM Cloud.
- **Prevent Compilation and Sync Failures:** Clear out separate overlapping project sync structures, ensuring deterministic and error-free build steps on CI/CD pipelines and deployment hosts.

---

## Technical Details & Architecture

### Component & Serialization Architecture
To prevent overlapping serialization scope conflicts and serialization sync crashes in XM Cloud, the project-level serialization structure was refactored:
- **Project Configuration Consolidation:** Legacy individual project modules (`MH.Base`, `MH.ComponentPages`, `MH.MobileContent`) have had their module configuration files disabled by renaming them with a `.disabled` extension.
- **Unified Tenant-Level Serialization:** A new project-level module config, `Project.MH.Base.Tenant.module.json`, has been introduced. This module takes over the complete serialization and synchronization of the `mh` content tree (`tenantMHBase`), including:
  - Dictionary keys, Media assets, and Settings (Redirects, Sitemaps, Shared Site settings).
  - Page Designs, Partial Designs, and Presentation Variants (CarouselSpotlight, Image, LinkList, MHTitle, Navigation, PageContent, Promo, RichText, Title variants).
  - Content assets (Home, Booking, Confirmation, Empty, Property Details, Property Listing pages and test pages).
- **Button Component Schema Alignment:** The `Button` feature-level rendering and parameters were updated to specify proper button layout settings (`Button Styling`, `ButtonSize`, `ButtonType`, `HtmlType`, and buttonLink templates), delivering consistent serialization parameters for front-end rendering consumption.

### Authentication & Preview Behaviour

- **Preview Support:** `N/A` (The changes align backend/serialization configurations; no front-end rendering components were added or modified.)
- **Route / RBAC Policy:** `N/A` (No authorization route modifications or RBAC access changes are applicable.)

---

## Component Implementation & File Changes

### 📂 Modified Workspace Files

- **Sitecore Serialization Project Restructuring**
  - `src/project/MH.Base.Tenant/Project.MH.Base.Tenant.module.json` (New): Registers the unified tenant project module serialization, covering `/sitecore/content/mh` items with customized rules.
  - `src/project/MH.Base/Project.MHBase.Base.module.json.disabled` (Renamed from `Project.MHBase.Base.module.json`): Disabled to prevent legacy sync conflicts.
  - `src/project/MH.ComponentPages/Project.MH.ComponentPages.module.json.disabled` (Renamed from `Project.MH.ComponentPages.module.json`): Disabled to prevent legacy sync conflicts.
  - `src/project/MH.MobileContent/Project.MHBase.Mobile.module.json.disabled` (Renamed from `Project.MHBase.Mobile.module.json`): Disabled to prevent legacy sync conflicts.

- **Button Template and Rendering Alignment**
  - `src/feature/MH.Components/MH.Content/items/renderingsContent/Content/Button.yml` (Modified): Aligned rendering definition properties for Button content rendering.
  - `src/feature/MH.Components/MH.Content/items/templatesMHBaseContent/Content/Button.yml` (New): Added standard template definition for the Button.
  - `src/feature/MH.Components/MH.Content/items/templatesMHBaseContent/Content/Button/Button.yml` (New): Added field structure template for Button.
  - `src/feature/MH.Components/MH.Content/items/templatesMHBaseContent/Content/Button/Button/buttonLink.yml` (New): Added Button Link field template.
  - `src/feature/MH.Components/MH.Content/items/templatesMHBaseContent/Content/Rendering Parameters/Button Parameters.yml` (New): Standard parameter definition templates for layout styling.
  - `src/feature/MH.Components/MH.Content/items/templatesMHBaseContent/Content/Rendering Parameters/Button Parameters/Button Styling.yml` & children (New): Custom layout parameters (`ButtonSize`, `ButtonType`, `HtmlType`, and `__Standard Values`) for Button design configuration.

- **Tenant Serialization Assets**
  - `src/project/MH.Base/items/tenantMHBase/mh.yml` (New): Defined parent content tenant root structure.
  - `src/project/MH.Base.Tenant/items/tenantMHBase/...` (New): Serialized Yaml files for pages, presentation partials/designs, redirects, sitemaps, head variants, and dictionary assets under the `/sitecore/content/mh/mh-base` path.

---

## Verification & Testing

### 🧪 Local Quality Checklist

- [x] **Type Check:** Verified Next.js compilation runs successfully (`npm run type-check` compiles with 0 errors).
- [x] **Lint Validation:** Verified linting passes cleanly (`npm run lint` and `npm run lint:migration` with 0 errors).
- [x] **Architectural Verification:** Ran and validated architecture rules (`npm run agent:verify` passed successfully with 0 failures).
- [x] **Visual / Storybook Validation:** `N/A` (This is a build-fixing serialization reorganization with no visual/rendering component changes.)

### 📝 Validation Results / Evidence

Verified that all local Next.js workspace checks pass cleanly without regression:
- Verification of code quality with ESLint compiles cleanly.
- Structural checking via `npm run agent:verify` confirms architectural compliance.
- No compilation/type errors under `npm run type-check`.
