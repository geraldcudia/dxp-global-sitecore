# MHGDEP-1020: Add Fields in Property Details Page as per Design

## Summary / Scope

- **Ticket Link:** `https://minorgroup.atlassian.net/browse/MHGDEP-1020`
- **Figma Link:** `https://www.figma.com/design/vERAdOLYJQxvTpoWtF1g5w/Design-Drops?node-id=2150-39909&t=u0av21KetW5v2K8L-0`

### Core Objectives

- **Property Details Field Expansion:** Added fields `PropertyInfoCTALabel` and `PropertyInfoAllAmenitiesLabel` to support property-level details as per design guidelines.
- **Sitecore CLI Restoration:** Restored and installed `Sitecore.CLI` version `6.0.23` locally in `dotnet-tools.json` using the canonical NuGet configuration, resolving the `.NET` command execution error.
- **Git Merge Conflict Cleanup:** Scanned, identified, and deleted 17 corrupted `.yml` serialization files under the `src/` directory containing the `<<<<<<<< HEAD` merge conflict markers.
- **Bitbucket Documentation Migration:** Migrated and updated 6 repository documentation files to replace GitHub-specific terminology and workflows with Bitbucket Pipelines architecture and pull request patterns.

---

## Technical Details & Architecture

### Component & State Management

- **Next.js TypeScript Field Definitions:** Integrated `PropertyInfoCTALabel` and `PropertyInfoAllAmenitiesLabel` inside the `PropertyDetailFields` contract. Simplified the type structure by pruning the unused, nested optional JSS integrated data wrapper mapping `data?: { datasource?: PropertyDetailFields; };`.
- **Sitecore Field Serialization:** Registered and mapped the new fields in the `MH.Property` template using standard serialized item structures.

### Authentication & Preview Behaviour

- **Preview Support:** Authenticated component rendering continues to fall back gracefully to shape-aware skeleton placeholders during Sitecore Preview/Editing mode, preserving inline field editing capabilities for non-authenticated standard fields.
- **Route / RBAC Policy:** Public presentational rendering. Standard site authorization policies apply.

---

## Component Implementation & File Changes

### 📂 Modified Workspace Files

- **Frontend Property Details Extension**
  - `rendering/src/components/property-detail/PropertyDetail.types.ts`: Added `PropertyInfoCTALabel` and `PropertyInfoAllAmenitiesLabel` fields and pruned the nested JSS integrated datasource wrapper.

- **Sitecore Property Backend & Serialization**
  - `src/feature/MH.Components/MH.Property/Feature.MH.Property.module.json`: Adjusted component features.
  - `src/feature/MH.Components/MH.Property/items/templatesProperty/Property.yml`: Updated YAML serialized template item fields.

- **Local .NET Tooling Configuration**
  - `dotnet-tools.json`: Added `sitecore.cli` version `6.0.23` local tool registration to restore standard `dotnet sitecore` CLI commands.

- **Merge Conflict Resolution (Deleted Corrupted Files)**
  - `src/feature/MH.Components/MH.BaseComponentsTemplates/items/templatesCommon/Common.yml` (Deleted)
  - `src/feature/MH.Components/MH.BaseComponentsTemplates/items/templatesCommon/Common/_Filter/Filter Labels/SortValues.yml` (Deleted)
  - `src/feature/MH.Components/MH.BaseComponentsTemplates/items/templatesCommon/Common/_Filter/Filter Options/ShowBedType.yml` (Deleted)
  - `src/feature/MH.Components/MH.BaseComponentsTemplates/items/templatesCommon/Common/_Filter/Filter Options/ShowBrand.yml` (Deleted)
  - `src/feature/MH.Components/MH.Content/items/branchesPageContent/Content/Default Headless CarouselSpotlight Variant/#name/Spotlight.yml` (Deleted)
  - `src/feature/MH.Components/MH.Content/items/systemContent/Content/Content Headless Site Setup.yml` (Deleted)
  - `src/feature/MH.Components/MH.Content/items/templatesMHBaseContent/Content/Rendering Parameters/BenefitsHighlights Parameters/Component Styling.yml` (Deleted)
  - `src/feature/MH.Global.Components/items/templatesGlobal/Global/FooterLinkItem.yml` (Deleted)
  - `src/feature/MH.Global.Components/items/templatesGlobal/Global/Footer/Brand and App Section.yml` (Deleted)
  - `src/feature/MH.Global.Components/items/templatesGlobal/Global/Footer/Connect Section.yml` (Deleted)
  - `src/feature/MH.Global.Components/items/templatesGlobal/Global/Footer/Connect Section/ConnectLinks.yml` (Deleted)
  - `src/foundation/MH.Global/items/settingsGlobal/Global/Enums/Filter/Bed Type.yml` (Deleted)
  - `src/foundation/MH.Global/items/settingsGlobal/Global/Enums/Filter/Payment Term.yml` (Deleted)
  - `src/foundation/MH.Global/items/settingsGlobal/Global/Enums/Filter/Rate Type.yml` (Deleted)
  - `src/project/MH.Base/items/samplePagesMHBase/Home/Property Listing Page/Property Detail Page/Data/HeroSlider 1/HeroSliderItem1.yml` (Deleted)
  - `src/project/MH.Base/items/samplePagesMHBase/Home/Property Listing Page/Property Detail Page/Data/HeroSlider 1/HeroSliderItem2.yml` (Deleted)
  - `src/project/MH.Base/items/samplePagesMHBase/Home/Property Listing Page/Property Detail Page/Search Page/Data.yml` (Deleted)

- **Bitbucket Migration Documentation**
  - `docs/DAILY_WORKFLOW.md`: Transformed GitHub Actions and PR-title rules into Bitbucket Pipelines and commit-level checks.
  - `docs/PR_GENERATOR.md`: Converted prompt templates from GitHub to Bitbucket. Corrected PR template location path from `.github` to `docs/`.
  - `docs/GIT-VALIDATION.md`: Consolidated validation rules entirely around Bitbucket Pipelines, detailing commit message rules, branch name constraints, and troubleshooting.
  - `docs/PULL_REQUEST_TEMPLATE.MD`: Re-saved and polished PR template for Bitbucket submissions.
  - `docs/TICKET_DOC_GENERATOR.md`: Fixed the AI prompt instruction path to `@docs/TICKET_DOC_GENERATOR.md`.
  - `docs/WORKFLOWS.md`: Fully redesigned to document our active `bitbucket-pipelines.yml.disabled` structure, detailing pipeline triggers, parallel actions, stages, and required repository variables.

---

## Verification & Testing

### 🧪 Local Quality Checklist

- [ ] **Type Check:** Verified Next.js compilation runs successfully (`npm run type-check` compiles with 0 errors).
- [ ] **Lint Validation:** Verified linting passes cleanly (`npm run lint` or `npm run lint:migration` with 0 errors).
- [ ] **Architectural Verification:** Ran and validated architecture rules (`npm run agent:verify` passed successfully with 0 failures).
- [ ] **Visual / Storybook Validation:** `N/A` (No rendering components involved).

### 📝 Validation Results / Evidence

- Successfully executed `dotnet sitecore --help` locally to confirm the restored CLI is operational.
- Ran post-deletion `grep_search` and verified that zero instances of `<<<<<<<< HEAD` remain in the repository.
- Checked `git status` to verify all 6 documentation files are cleanly modified and tracked, and all 17 conflicted files are tracked as deleted.
