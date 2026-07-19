# Git Branch and Commit Validation

This document outlines the automated validation rules enforced by our CI/CD pipelines (GitHub Actions and Bitbucket Pipelines) to maintain a clean and consistent repository history.

## 1. Branch Naming Convention

All branches must follow a specific naming pattern to be eligible for pull requests.

### Rules
- **Feature/Task Branches:** Must use one of the approved prefixes followed by a slash and a short description.
- **Permanent Branches:** Specific literal names are allowed for core infrastructure.

### Approved Prefixes
`feat/`, `feature/`, `bugfix/`, `fix/`, `hotfix/`, `refactor/`, `chore/`, `docs/`, `test/`, `ci/`, `perf/`, `build/`, `revert/`, `release/`

### Allowed Literal Branches
`main`, `develop`, `staging`

### Examples
- ✅ `feature/dev-1234-add-auth`
- ✅ `bugfix/fix-header-spacing`
- ✅ `hotfix/emergency-api-fix`
- ❌ `my-new-feature` (Missing prefix)
- ❌ `feat/wrong-prefix` (Prefix not in the approved list)

---

## 2. Commit Message & PR Title Format

We follow the [Conventional Commits](https://www.conventionalcommits.org/) specification: `type(scope): subject`

### Format
`<type>(<optional-scope>): <description>`

### Approved Types
`feat`, `feature`, `fix`, `bugfix`, `hotfix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`, `release`

### Rules
- **Type:** Must be one of the approved types listed above.
- **Scope (Optional):** A noun describing the section of the codebase (e.g., `auth`, `ui`, `api`).
- **Subject:** A concise description of the change, starting with a space after the colon. Max 100 characters.

### Examples
- ✅ `feat(ui): add new button variant`
- ✅ `fix: resolve race condition in component map`
- ✅ `chore(deps): update next.js to v15`
- ❌ `added some files` (Missing type)
- ❌ `fix:No space after colon` (Missing space)

---

## 3. Platform Implementation

### Direct Push Prevention
Direct pushes to protected branches are strictly prohibited to ensure code quality and stability.
- **Protected Branches:** `main`, `develop`, `staging`
- **Enforcement:**
    - **Server-side:** Branch protection rules are configured on GitHub/Bitbucket to reject direct pushes and require Pull Requests.
    - **Local:** A Git `pre-push` hook is provided to block accidental pushes before they reach the server.

### Local Hook Setup
We include shared Git hooks in the `.githooks/` directory of the repository. These are automatically configured for you when you run `npm install` in the `rendering` directory.

The hooks currently implemented are:
- **`commit-msg`**: Validates that your commit message follows the `type(scope): subject` format.
- **`pre-push`**: Prevents accidental direct pushes to `main`, `develop`, and `staging`.

The configuration is handled by the `prepare` script in `rendering/package.json`:
```bash
git config core.hooksPath .githooks
```

This tells Git to look for hooks in the `.githooks/` folder instead of the default `.git/hooks/` folder, allowing us to share and version-control our hooks.

### GitHub Actions
- **Validation Target:** Pull Request Title.
- **Workflow File:** `.github/workflows/pr-workflow.yml`
- **Behavior:** The pipeline will fail immediately if the PR title or the source branch name does not match the regex.

### Bitbucket Pipelines
- **Validation Target:** Latest Commit Message.
- **Workflow File:** `bitbucket-pipelines.yml`
- **Behavior:** The pipeline will fail the "Validate Commit Messages" step if the HEAD commit message or the branch name is invalid.

## 4. Troubleshooting Failure
If your pipeline fails due to validation:
1. **Branch Name:** You may need to rename your branch locally (`git branch -m <new-name>`), push it, and open a new PR.
2. **Commit Message (Bitbucket):** Use `git commit --amend` to fix your last commit message and force-push.
3. **PR Title (GitHub):** Simply edit the PR title in the GitHub UI and re-run the checks.
