# MHGDEP-1061: Automate Bitbucket PR Creation and Tracking

## Summary / Scope

- **Ticket Link:** `https://minorgroup.atlassian.net/browse/MHGDEP-1061`
- **Figma Link:** `N/A`

### Core Objectives

- **Automated Pull Request Integration:** Design and implement a workflow to autonomously compile PR descriptions and publish them directly to Bitbucket via the Bitbucket Cloud REST API.
- **Workflow Orchestration Scripts:** Introduce easily accessible npm scripts in `rendering/package.json` to handle the full lifecycle of ticket tracking documentation generation, PR summary drafting, and remote Bitbucket publishing.
- **Agent Environment trust:** Standardise Gemini CLI local behaviors via `.gemini/settings.json` to allow automated edits and execution on trusted folders with minimal interaction prompt blocks.

---

## Technical Details & Architecture

### Component & State Management

- `N/A` (This change is strictly focused on process automation, developer tooling, and workflow scripting. No React components or frontend/backend state were added or modified).

### Authentication & Preview Behaviour

- **Preview Support:** `N/A` (Not a Sitecore rendering)
- **Route / RBAC Policy:** `N/A` (Public development process/tooling files)

---

## Component Implementation & File Changes

### 📂 Modified Workspace Files

- **AI Agent Workspace trust**
  - `.gemini/settings.json` (New File): Enables `auto_edit` default approval mode and enables `folderTrust` to prevent CLI execution pauses during automated script workflows.
- **PR Automation Scripting**
  - `rendering/scripts/publish-bitbucket-pr.mjs` (New File): Node.js ES Module script that:
    - Validates required Bitbucket environment variables (`BITBUCKET_USERNAME`, `BITBUCKET_APP_PASSWORD`, `BITBUCKET_WORKSPACE`, `BITBUCKET_REPO_SLUG`).
    - Resolves the current Git branch name via `git branch --show-current`.
    - Automatically discovers and reads `PR_SUMMARY.md` from standard lookup paths.
    - Parses the PR summary to extract a clean title (from the first markdown heading) and the complete detailed description.
    - Sends a Basic-Authenticated REST API payload (`POST /2.0/repositories/.../pullrequests`) targeting the standard destination branch (`develop`).
    - Gracefully cleans up and deletes the temporary `PR_SUMMARY.md` upon successful PR publication.
- **Workflow Integration Commands**
  - `rendering/package.json` (Modified): Exposed high-level automation wrappers:
    - `ai:ticket-doc`: Automates the compilation of standard-compliant JIRA ticket markdown records under `docs/tickets/` based on current git branch and changes.
    - `ai:pr-summary`: Automates compilation of change logs against `origin/develop` and exports it to `PR_SUMMARY.md` for review.
    - `ai:pr-publish`: Publishes the generated PR description to the remote Bitbucket repo.
    - `create-pr`: Orchestrates the absolute pipeline in a single command, sequencing document generation, summary creation, and Bitbucket publishing.

---

## Verification & Testing

### 🧪 Local Quality Checklist

- [x] **Type Check:** Verified Next.js compilation runs successfully (`npm run type-check` compiles with 0 errors).
- [x] **Lint Validation:** Verified linting passes cleanly (`npm run lint:migration` with 0 errors).
- [ ] **Architectural Verification:** Verified workspace structures (`npm run agent:verify` failed during documentation verification due to a missing local Cursor rules file `project-context.mdc`, but the core TS compilation and linting rules passed successfully).
- [ ] **Visual / Storybook Validation:** `N/A` (No rendering components involved).

### 📝 Validation Results / Evidence

- Verified syntax and execution capabilities of `rendering/scripts/publish-bitbucket-pr.mjs` via local Node.js compilation.
- Successfully ran Next.js compilation with type check passing cleanly on the modified `rendering/package.json` structure.
- Empirically validated the JIRA documentation prompt generator workflow by utilizing it to generate this exact documentation file (`docs/tickets/MHGDEP-1061-automate-bitbucket-pr.md`).
