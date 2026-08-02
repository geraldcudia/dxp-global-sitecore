# GitHub Actions CI/CD Workflows Guide

This document provides a comprehensive overview of the **GitHub Actions** pipelines, workflows, and modular composite actions configured for the **DDSEA-MH-POC** project.

---

## 🏗️ Pipeline Architecture

Our CI/CD architecture is designed to be highly modular and decoupled. We separate the workflows (the orchestration files triggered by Git events) from the underlying actions (modular, reusable steps that perform isolated validation blocks).

```text
Git Trigger Event (PR / Push)
      │
      ├───► Workflows (.github/workflows/*)
      │         │
      │         └───► Calls Composite Actions (.github/actions/*)
      │                   ├───► build-sitecore
      │                   ├───► validate-rendering
      │                   ├───► validate-storybook
      │                   └───► deploy/promote actions
```

---

## 🎛️ Workflow Orchestration

We have four primary workflows defined under `.github/workflows/`:

| Workflow File | Name | Trigger Events | Purpose | Runs On |
| :--- | :--- | :--- | :--- | :--- |
| **`pr-workflow.yml`** | `mh-sitecore-build` | Pull Requests targeting `main`, `develop`, `staging`, `release/*`, `hotfix/*` | Rigorously validates branch names, PR titles, backend solution, Sitecore module serializations, front-end code, and Storybook before merge. | Hybrid (`windows-latest` & `ubuntu-latest`) |
| **`default-workflow.yml.disabled`** | `mh-sitecore-deployment` | Push/merge to `develop` | Orchestrates backend, rendering, and Storybook checks, followed by automated compilation, deployment, item cleanup, and publishing to the **DEV** XM Cloud environment. | Hybrid (`windows-latest` & `ubuntu-latest`) |
| **`promote-stg-workflow.yml.disabled`** | `mh-sitecore-promote-stg` | Push/merge to `staging` | Connects to XM Cloud, identifies the last successful DEV deployment, and promotes that successful build to the **Staging (STG)** environment, followed by item cleanup and publish. | `windows-latest` |
| **`promote-prod-workflow.yml.disabled`** | `mh-sitecore-promote-prod` | Push/merge to `main` | Identifies the last successful STG deployment and promotes that successful build to the **Production (PROD)** environment, followed by item cleanup and publish. | `windows-latest` |

---

## 🛡️ Pull Request Validation Pipeline (`pr-workflow.yml`)

This workflow runs multiple parallel validation jobs to protect protected branches against unstable or style-noncompliant additions.

### 1. Branch Name Checking
- **Goal:** Blocks non-compliant branches.
- **Regex Enforced:** 
  `^(feat|feature|fix|bugfix|hotfix|docs|style|refactor|perf|test|build|ci|chore|revert|release)\/.*$|^(main|develop|staging|dmz)$`
- **Rules:** Must use approved prefixes (e.g., `feature/`) or be an literal core branch (`main`, `develop`, `staging`).

### 2. PR Title Checking
- **Goal:** Enforces [Conventional Commits](https://www.conventionalcommits.org/).
- **Regex Enforced:** 
  `^(feat|feature|fix|bugfix|hotfix|docs|style|refactor|perf|test|build|ci|chore|revert|release)(\(.+\))?: .{1,100}$`
- **Example Compliant Titles:** `feat(ui): add booking details`, `fix: resolve race condition in calendar`.

### 3. Sitecore Backend Validation
- **Jobs:** Compiles the backend Helix solution (`XmCloudAuthoring.sln`) and executes all backend unit tests (`*.Tests.csproj`).

### 4. XM Cloud Serialized Module "WhatIf" Check
- **Jobs:** Automatically restores Sitecore CLI tools, authenticates with DEV credentials, and runs a safe dry-run serial push (`dotnet sitecore ser push -n dev -w`) to preview what items would change.

### 5. Front-end Validation (Next.js)
- **Jobs:** Performs pnpm installations, linter compliance (`pnpm run lint`), TypeScript type compiling (`pnpm run type-check`), architectural/docs verify script checks (`pnpm run agent:verify`), and a full Next.js production shell build (`pnpm run next:build`).

### 6. Storybook Visual Validation
- **Jobs:** Verifies that Storybook compiles cleanly (`pnpm run storybook:build:ci`) without breaking component visual schemas.

---

## 🛠️ Reusable Composite Actions (`.github/actions/`)

To prevent code duplication, complex scripts are packaged into reusable GitHub actions:

### 1. Build Sitecore (`.github/actions/build-sitecore`)
- **OS:** Windows (uses `powershell` and MSBuild)
- **Workflow Steps:**
  1. Restores NuGet dependencies.
  2. Builds the Helix solutions under `authoring/XmCloudAuthoring.sln` using Release configurations.
  3. Searches recursively for unit testing projects matching `*.Tests.csproj`.
  4. Runs all discovered unit tests (`dotnet test`).
  5. Publishes test results (`TEST-*.xml`) as build artifacts.

### 2. Validate Rendering (`.github/actions/validate-rendering`)
- **OS:** Linux (uses `bash`)
- **Workflow Steps:**
  1. Sets up Node.js v22 and configures `pnpm` store caching to accelerate builds.
  2. Performs dependencies installation in the `rendering/` directory.
  3. Executes `lint`, `type-check`, architectural compliance scripts (`pnpm run agent:verify`), and a production `next:build`.

### 3. Validate Storybook (`.github/actions/validate-storybook`)
- **OS:** Linux (uses `bash`)
- **Workflow Steps:**
  1. Configures Node.js and setups pnpm caching.
  2. Builds the Storybook deployment package (`pnpm run storybook:build:ci`) to verify component playground integrity.

### 4. Deploy to XM Cloud (`.github/actions/deploy-xmcloud`) [Disabled]
- **OS:** Cross-Platform
- **Workflow Steps:**
  1. Restores global Sitecore CLI tools.
  2. Authenticates with client credentials.
  3. Uploads serialization item changes and creates a fresh cloud deployment with `--waitForPostActions` to guarantee successful processing.

### 5. Promote XM Cloud Deployment (`.github/actions/promote-xmc-deploy`)
- **OS:** Windows (uses `powershell`)
- **Inputs:** `promote_env` (defaults to "DEV").
- **Workflow Steps:**
  1. Restores Sitecore CLI tools and logs into XM Cloud.
  2. Queries the environment list for the given project.
  3. Extracts the ID of the **last successful deployment** (`lastSuccessfulDeploymentId`) on the source environment (e.g., DEV).
  4. Promotes that deployment directly to the target environment (e.g., STG) using:
     `dotnet sitecore cloud environment promote --environment-id <target> --source-id <deployment-id>`
  5. Monitors logs to verify success.

### 6. Cleanup & Publish (`.github/actions/cleanup-pub` & `cleanup-pub-bash`)
- **OS:** Available in Windows (`cleanup-pub` using Powershell) and Linux (`cleanup-pub-bash` using Bash).
- **Workflow Steps:**
  1. Logs into the XM Cloud environment.
  2. Parses `sitecore_itemres.json` and performs item resource cleanup on the target server environment (`dotnet sitecore itemres cleanup`).
  3. Parses `sitecore_publish.json` and runs localized item publish updates (`dotnet sitecore publish item`).

---

## 🤖 Dependabot Configuration (`.github/dependabot.yml`)

We maintain our CI pipeline security and reliability through automated Dependabot scans:
- **Ecosystem:** `github-actions`
- **Schedule:** Weekly
- **PR Limit:** 10 open pull requests
- **Commit Prefix:** `ci`
