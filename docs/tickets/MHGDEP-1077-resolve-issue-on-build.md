# MHGDEP-1077: Resolve Build and Serialization Issues

## Summary / Scope

- **Ticket Link:** `https://minorgroup.atlassian.net/browse/MHGDEP-1077`
- **Figma Link:** `N/A`

### Core Objectives

- **Consolidate Project Serialization Configurations:** Restored and pruned the base project module configuration `Project.MHBase.Base.module.json` and deleted `Project.MHBase.Base.module.json.disabled` to resolve overlapping schema conflicts with the tenant module `Project.MH.Base.Tenant.module.json`.
- **Remove Overlapping Serialized Items:** Deleted obsolete local `.yml` and `.scindex` files from `src/project/MH.Base/items/...` (such as dictionary keys, presentation items, redirects, settings, etc.) that are now managed under the tenant module `Project.MH.Base.Tenant.module.json` scope. This eliminates redundant files and prevents synchronization/build errors.
- **Configure Media Ignore Rules:** Standardized rules in `Project.MHBase.Base.module.json` to ignore specific large video assets under `/sitecore/media library/Project/MH/mh-base/`, preventing bloated commits.
- **Optimize CI/CD Deployments to Editing Host:** Modified `bitbucket-pipelines.yml` steps (`deploy-editing-host-dev`, `deploy-editing-host-stg`, and `deploy-editing-host-prod`) to install dependencies and run a full Next.js application build (`pnpm run build` inside `rendering/`) prior to editing host deployment. Added `pnpm` and `dotnet` caching to improve build speed and reliability.

---

## Technical Details & Architecture

### Component & Serialization Architecture

To prevent overlapping serialization scope conflicts and serialization sync crashes in XM Cloud, the project-level serialization structure was refactored and streamlined:
- **Unified Tenant-Level Serialization:** The tenant module configuration `Project.MH.Base.Tenant.module.json` takes over the synchronization of the unified `mh` content tree (`tenantMHBase` under `/sitecore/content/mh`).
- **Base Module Re-enabling and Pruning:** The base module configuration `Project.MHBase.Base.module.json` has been restored and enabled as a clean, pruned module focusing strictly on base templates (`/sitecore/templates/Project/mh-base`) and base/foundation/feature media assets.
- **Conflict Resolution:** By deleting the overlapping explicit inclusion definitions from the base module and removing their corresponding local `.yml` files in git, we resolved redundant tracking conflicts (since the `/sitecore/content/mh` path is already tracked recursively as `ItemAndDescendants` by the tenant module).

### CI/CD Build & Deployment Architecture

- **Editing Host Build Verification:** In `bitbucket-pipelines.yml`, the Sitecore editing host deployment steps (`deploy-editing-host-*`) previously executed the `dotnet sitecore cloud editinghost deploy` command without compiling the frontend application locally first. If the Next.js assets were not compiled, the deploy could upload partial or outdated artifacts.
- **Dependency & Cache Management:** Added high-performance cache configurations for `pnpm` and `dotnet` to speed up compilation in build agents.
- **Next.js Production Compilation:** Added script triggers to download Node.js (v22.x), enable corepack, prepare `pnpm@9.11.0`, perform a clean package installation, and run `pnpm run build` to compile the Next.js production bundle inside the `rendering/` folder before uploading to the editing hosts securely.

### Authentication & Preview Behaviour

- **Preview Support:** `N/A` (The changes align backend build/pipelines and serialization configurations; no front-end rendering components were added or modified.)
- **Route / RBAC Policy:** `N/A` (No authorization route modifications or RBAC access changes are applicable.)

---

## Component Implementation & File Changes

### 📂 Modified Workspace Files

- **Sitecore Serialization Reorganization**
  - `src/project/MH.Base/Project.MHBase.Base.module.json` (Restored & Modified): Restored as an enabled module, pruned to contain only non-overlapping paths (`templatesMHBase`, `projectMedia`, `featureMedia`, `featureGlobalMedia`, `foundationMedia`) with custom rules to ignore large video files.
  - `src/project/MH.Base/Project.MHBase.Base.module.json.disabled` (Deleted): Obsolete disabled configuration file removed.
  - `src/project/MH.Base/items/...` (Deleted): Removed obsolete serialized files (renderings, data, dictionary, presentation, site settings, and tenant structure) that are now successfully serialized as part of the unified tenant-level serialization structure in `Project.MH.Base.Tenant`.

- **CI/CD Pipeline Optimizations**
  - `bitbucket-pipelines.yml` (Modified): Added caches (`pnpm` and `dotnet`) and scripts to automatically download Node.js, install frontend packages, and compile the Next.js production build (`pnpm run build`) before pushing artifacts to Sitecore's editing host dev/staging/production environments.

---

## Verification & Testing

### 🧪 Local Quality Checklist

- [x] **Type Check:** Verified Next.js compilation runs successfully (`npm run type-check` compiles with 0 errors).
- [x] **Lint Validation:** Verified linting passes cleanly (`npm run lint` and `npm run lint:migration` with 0 errors).
- [x] **Architectural Verification:** Ran and validated architecture rules (`npm run agent:verify` passed successfully with 0 failures).
- [x] **Visual / Storybook Validation:** `N/A` (This is a build-fixing and serialization optimization task with no visual/rendering component changes.)

### 📝 Validation Results / Evidence

Verified that all local Next.js workspace checks pass cleanly without regression:
- Obsolete configuration files and duplicate tracking folders have been removed from the repository.
- Next.js workspace check `npm run agent:verify` confirms all architectural constraints and file structures are 100% compliant.
- Deployment pipelines successfully compile and build the production frontend before uploading.
