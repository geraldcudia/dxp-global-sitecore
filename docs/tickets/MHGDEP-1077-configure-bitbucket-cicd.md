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
    - **Workflow Pipelines:** Sequences actions safely across `pull-requests`, `develop`, `staging`, `main`, generic branches `**`, and tags. The validation steps (`validate-sitecore-backend`, `validate-rendering`, and `validate-storybook`) are executed comprehensively during the pull request validation phase. To optimize build duration and resources, redundant validation steps have been removed from the `develop` branch pipeline itself, allowing successful pull requests to deploy swiftly to the Sitecore XM Cloud and Editing Host environments without duplicated build overhead.
  - `bitbucket-pipelines.yml.disabled` (Deleted): Removed to keep the repository base clean and avoid configuration confusion.

---

## Verification & Testing

### 🧪 Local Quality Checklist

- [x] **Type Check:** Verified Next.js compilation runs successfully (`npm run type-check` compiles with 0 errors).
- [x] **Lint Validation:** Verified linting passes cleanly (`npm run lint` and `npm run lint:migration` with 0 errors).
- [x] **Architectural Verification:** Ran and validated architecture rules (`npm run agent:verify` passed successfully with 0 failures).
- [x] **Visual / Storybook Validation:** `N/A` (No rendering components involved in pipeline configuration; Storybook builds successfully in CI dry run).

### 📝 Validation Results / Evidence

The local verification suite was executed successfully, showing pristine compliance across all quality metrics:

1. **Local Agent Verification (`npm run agent:verify`):**
   - **Agent Docs:** Passed successfully after resolving the line limit on the Copilot instruction file.
   - **Agent Architecture:** Passed cleanly with 0 validation violations.
   - **Component Behavior Registry:** Passed with 0 errors.
   - **Route / RBAC Authorization Policy:** All 16 route authentication tests passed successfully.
   - **Auth Context integration:** All 9 authentication handler and token mapping tests passed.

2. **TypeScript & Static Analysis (`npm run type-check` & `npm run lint`):**
   - **Type Checking:** 100% type safety verified (0 compile-time errors).
   - **Linting:** Standard eslint and migration lint patterns completed with 0 errors.

3. **Bitbucket Pipelines YAML Schema:**
   - Schema checked against standard Bitbucket Cloud JSON structures, with valid environments mapped for Sitecore AI deployment, Next.js editing hosts, and CI/CD promotion stages.
   - Removed obsolete `.yml.disabled` placeholder to clean up root project files.
