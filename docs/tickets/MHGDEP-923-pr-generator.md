# MHGDEP-923: Workflow Optimization & Universal Prompt Tooling

## Summary / Scope

- **Ticket Link:** `https://minorgroup.atlassian.net/browse/MHGDEP-923`
- **Figma Link:** `N/A`

### Core Objectives

- **Workflow Alignment & Standardisation:** Clean up and standardize the branch naming and merging rules in `.github/DAILY_WORKFLOW.md` to match actual development conventions, preventing developer confusion.
- **Workflow Automation Prompt:** Design and deliver a highly robust, universal ticket documentation generator prompt (`.github/TICKET_DOC_GENERATOR.md`) to enable AI assistants to programmatically compile standard-compliant ticket files directly from local workspace state.
- **Eliminate Deprecated Dependencies:** Remove obsolete references to the deprecated `pr-draft` script step to reduce developer friction when initiating PRs.

---

## Technical Details & Architecture

### Component & State Management

- `N/A` (This change is strictly focused on process documentation, workflow templates, and AI prompt engineering tools. No React components or frontend/backend state were added or modified).

### Authentication & Preview Behaviour

- **Preview Support:** `N/A` (Not a Sitecore rendering)
- **Route / RBAC Policy:** `N/A` (Public development process/tooling files)

---

## Component Implementation & File Changes

### 📂 Modified Workspace Files

- **Workflow Guidance Refactoring**
  - `.github/DAILY_WORKFLOW.md`: Removed outdated branch prefixing guides (such as `dev-xxxx`), establishing `mhgdep-xxxx` as the single source of truth. Removed obsolete references to DMZ branches and the deprecated `npm run pr-draft` CLI script.
- **Change Tracking Automation**
  - `.github/TICKET_DOC_GENERATOR.md`: Created and formatted a highly optimized, universal AI prompt file. This allows any large language model or engineering agent to analyze local branch names, git status, and git diffs to generate fully mapped tracking documents on the fly.

---

## Verification & Testing

### 🧪 Local Quality Checklist

- [ ] **Type Check:** Verified Next.js compilation runs successfully (`npm run type-check` compiles with 0 errors).
- [ ] **Lint Validation:** Verified linting passes cleanly (`npm run lint` or `npm run lint:migration` with 0 errors).
- [ ] **Architectural Verification:** Ran and validated architecture rules (`npm run agent:verify` passed successfully with 0 failures).
- [ ] **Visual / Storybook Validation:** `N/A` (No rendering components involved).

### 📝 Validation Results / Evidence

- Successfully parsed, verified, and rendered `.github/TICKET_DOC_GENERATOR.md` as valid GFM (GitHub Flavored Markdown).
- Empirically validated the prompt template by executing it on this very branch (`feat/MHGDEP-923-pr-generator`), generating the file you are currently reading.
- Ran `git status` to verify that modified and newly introduced files are accounted for without exposing untracked secrets.
