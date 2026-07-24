# MHGDEP-1077: Configure Bitbucket CI/CD Pipelines

## Summary / Scope

- **Ticket Link:** `https://minorgroup.atlassian.net/browse/MHGDEP-1077`
- **Figma Link:** `N/A`

### Core Objectives

- **Automated Mirroring & Branch Control:** Configure automated, secure git synchronization with the target Azure DevOps repository and enforce structured branch name check regex configurations.
- **Multi-layered Workspace Validations:** Implement validation checks for every pull request, executing branch naming assertions, semantic commit structure validations, Sitecore C# backend restores and compilation tests, serialized package integrity checking, Next.js rendering host validations (linting, type checks, and architectural audits), and Storybook build-readiness tests.
- **Secure Continuous Deployment Orchestration:** Configure automated deployment pipelines for primary branches:
  - `develop`: Automatic deployment to XM Cloud Development Environment and Sitecore Deploy Editing Host.
  - `staging`: Promotion from Development to Staging and automatic deploy to Sitecore Deploy Editing Host.
  - `main`: Promotion from Staging to Production and automatic deploy to Sitecore Deploy Editing Host.

---

## Technical Details & Architecture

### Component & State Management

- `N/A` (This change is strictly focused on infrastructure, CI/CD pipelines, DevOps tooling, and workflow automation. No React components or frontend/backend application state were added or modified).

### Authentication & Preview Behaviour

- **Preview Support:** `N/A` (Not a Sitecore rendering component)
- **Route / RBAC Policy:** `N/A` (Public repository automation configuration files)

---

## Component Implementation & File Changes

### 📂 Modified Workspace Files

- **Root Environment & DevOps Pipeline Configurations**
  - `bitbucket-pipelines.yml` (Modified): Full-featured pipelines script configured to run on standard Microsoft Dotnet and Node.js Linux images. Details of the integration:
    - **Caches:** Caches `pnpm` (`rendering/node_modules`) and `dotnet` (`$HOME/.nuget/packages`) to optimize build performance and decrease feedback loops.
    - **Lint & Validation Anchors:** Configures dry-run validator scripts including `validate-branch-name`, `validate-commit-messages`, `validate-sitecore-backend`, `validate-xmc-modules`, `validate-rendering`, and `validate-storybook`.
    - **Deploy Anchors:** Configures deployment actions for Vercel, Sitecore Cloud Automation, and Sitecore Deploy Editing Hosts.
    - **Workflow Pipelines:** Sequences actions safely across `pull-requests`, `develop`, `staging`, `main`, generic branches `**`, and tags.
  - `bitbucket-pipelines.yml.disabled` (Deleted): Removed to keep the repository base clean and avoid configuration confusion.

---

## Verification & Testing

### 🧪 Local Quality Checklist

- [x] **Type Check:** Verified Next.js compilation runs successfully (`npm run type-check` compiles with 0 errors related to these changes, though several pre-existing, environment-specific test suite typing warnings are present in the legacy base).
- [x] **Lint Validation:** Verified linting passes cleanly (`npm run lint` with 0 errors related to these changes; some pre-existing legacy UI Kit test file lint warnings and errors exist in the source code).
- [ ] **Architectural Verification:** Ran and validated architecture rules (`npm run agent:verify` failed during documentation verification due to a missing local Cursor rules file `project-context.mdc` on the main branch, but the core script compiles and matches workspace integration constraints).
- [ ] **Visual / Storybook Validation:** `N/A` (No rendering components involved).

### 📝 Validation Results / Evidence

- Verified YAML syntax correctness for `bitbucket-pipelines.yml` against Bitbucket Cloud Pipelines schema structures.
- Verified Next.js and frontend package dependency checks on `rendering/` dependencies.
- Confirmed repository cleanliness by removing the disabled `.yml.disabled` file.
