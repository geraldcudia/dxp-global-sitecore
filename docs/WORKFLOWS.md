# Bitbucket Pipelines CI/CD Workflows Guide

This document provides a comprehensive overview of the **Bitbucket Pipelines** configurations, triggers, and reusable YAML step anchors configured for the **dxp-global-sitecore** project.

---

## 🏗️ Pipeline Architecture

Our CI/CD architecture in Bitbucket is designed to be highly modular. We define reusable step definitions and anchors at the top of our configuration file, which are then referenced by different git branch triggers and pull request events.

```text
Git Trigger Event (PR / Push)
      │
      ├───► Pull Requests (pull-requests: '**')
      │         │
      │         ├───► Validate Branch Name & Commit Message (sequential)
      │         └───► Parallel Checks:
      │                   ├───► Validate Sitecore Backend
      │                   ├───► Validate XMCloud Modules
      │                   ├───► Validate Rendering (Next.js)
      │                   └───► Validate Storybook
      │
      ├───► Push to develop (branches: develop)
      │         ├───► Parallel build & compile validations
      │         └───► Deploy to XMCloud Dev
      │
      └───► Push to staging / main
                └───► Promote Last Successful Deployment (Staging / Production)
```

---

## 🎛️ Pipeline Orchestration

We have defined the pipeline triggers under the main `pipelines` block of `bitbucket-pipelines.yml`:

| Trigger Section             | Trigger branch / Event  | Purpose                                                                                                                                           | Steps / Flow                                                                                                                           |
| :-------------------------- | :---------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------ | :------------------------------------------------------------------------------------------------------------------------------------- |
| **`pull-requests: '**'`\*\* | Any Pull Request        | Rigorously validates branch names, commit messages, backend solutions, XM Cloud module serialization, front-end code, and Storybook before merge. | Sequential branch/commit validation followed by parallel execution of backend, front-end, module serialization, and Storybook tests.   |
| **`branches: develop`**     | Push/merge to `develop` | Validates code and orchestrates deployment, item cleanup, and publishing to the **DEV** XM Cloud environment.                                     | Parallel checks followed by automated compilation, deployment to DEV, item resource cleanup, and publishing.                           |
| **`branches: staging`**     | Push/merge to `staging` | Promotes the last successful build from DEV to the **Staging (STG)** environment.                                                                 | Connects to XM Cloud, identifies the last successful DEV deployment, and promotes that successful build to the Staging environment.    |
| **`branches: main`**        | Push/merge to `main`    | Promotes the last successful build from STG to the **Production (PROD)** environment.                                                             | Connects to XM Cloud, identifies the last successful STG deployment, and promotes that successful build to the Production environment. |

---

## 🛡️ Pull Request Validation Pipelines

This workflow runs sequential and parallel steps to protect our main branches against unstable or style-noncompliant additions.

### 1. Branch Name Checking (`&validate-branch-name`)

- **Goal:** Blocks non-compliant branch names from pull requests.
- **Regex Enforced:**
  `^(feat|feature|fix|bugfix|hotfix|docs|style|refactor|perf|test|build|ci|chore|revert|release)\/.*$|^(main|develop|staging)$`
- **Rules:** Must use approved prefixes (e.g., `feature/`) or be a literal core branch (`main`, `develop`, `staging`).

### 2. Commit Message Checking (`&validate-commit-messages`)

- **Goal:** Enforces [Conventional Commits](https://www.conventionalcommits.org/) on the latest commit.
- **Regex Enforced:**
  `^(feat|feature|fix|bugfix|hotfix|docs|style|refactor|perf|test|build|ci|chore|revert|release)(\(.+\))?: .{1,100}$`
- **Example Compliant Commits:** `feat(ui): add booking details`, `fix: resolve race condition in calendar`.

### 3. Sitecore Backend Validation (`&validate-sitecore-backend`)

- **Goal:** Restores NuGet dependencies, compiles the backend Helix solution (`XmCloudAuthoring.sln`), and executes all backend unit tests (`*.Tests.csproj`).
- **Runner Configuration:** Uses standard `.NET SDK` container for builds.

### 4. XM Cloud Serialized Module "WhatIf" Check (`&validate-xmc-modules`)

- **Goal:** Automatically restores Sitecore CLI tools, logs into XM Cloud using API client credentials, connects to the DEV environment, and runs a safe dry-run serial push (`dotnet sitecore ser push -n dev -w`) to preview what items would change.

### 5. Front-end Validation (`&validate-rendering`)

- **Goal:** Runs pnpm dependencies installation, linter compliance (`pnpm run lint`), TypeScript type compiling (`pnpm run type-check`), architectural/docs verify script checks (`pnpm run agent:verify`), and a full Next.js production build (`pnpm run next:build`).

### 6. Storybook Visual Validation (`&validate-storybook`)

- **Goal:** Verifies that Storybook compiles cleanly without breaking component playgrounds (`pnpm run storybook:build:ci`).

---

## 🚀 Environment Deployments & Promotions

Deployments and promotions are fully automated as branches are merged.

### 1. Deploy to XMCloud Dev (`&deploy-xmcloud-dev`)

Triggered automatically on a push/merge to **`develop`**:

- Restores Sitecore CLI tools and logs into XM Cloud.
- Initiates an automated cloud deployment and waits for post-actions.
- Executes item resource cleanup (`dotnet sitecore itemres cleanup`) and item publish updates (`dotnet sitecore publish item`).

### 2. Promote to Staging/Production (`&promote-xmcloud`)

Triggered automatically on pushes to **`staging`** or **`main`**:

- Authenticates with XM Cloud credentials.
- Queries the environment list for the given project using the API.
- Extracts the ID of the last successful deployment (`lastSuccessfulDeploymentId`) on the source environment (e.g., DEV for staging, STG for production).
- Promotes that successful deployment directly to the target environment using:
  ```bash
  dotnet sitecore cloud environment promote --environment-id <target-id> --source-id <deployment-id>
  ```

---

## 🔑 Required Repository Variables

Ensure the following secured variables are configured in **Bitbucket Repository Settings > Pipelines > Repository variables**:

- `XMCLOUD_CLIENT_ID`: XM Cloud Automation Client ID.
- `XMCLOUD_CLIENT_SECRET`: XM Cloud Automation Client Secret (marked as **Secured**).
- `XMCLOUD_PROJECT_ID`: XM Cloud Project GUID.
- `XMCLOUD_ENVIRONMENT_ID_DEV`: XM Cloud Environment ID for Development.
- `XMCLOUD_ENVIRONMENT_ID_STG`: XM Cloud Environment ID for Staging.
- `XMCLOUD_ENVIRONMENT_ID_PROD`: XM Cloud Environment ID for Production.
