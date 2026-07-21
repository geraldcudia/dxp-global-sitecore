# 🚀 Daily Developer Workflow Cheat Sheet

This quick reference guide outlines the standard day-to-day Git conventions, CI checks, and troubleshooting steps for developers working in the **DXP-GLOBAL-SITECORE** codebase.

---

## 🏃‍♂️ 1. Daily Workflow

Our default working branch flow is driven from **`develop`**. Follow this cycle for every new ticket:

### Step 1: Sync Your Local Environment

Before starting, always make sure your local `develop` branch matches the canonical remote repository:

```bash
git checkout develop
git pull origin develop
```

### Step 2: Create a Feature Branch

Create a new branch prefixing your **JIRA ID** (e.g., `mhgdep-xxxx`):

```bash
# Prefix format: feature/dev-1234-description
git checkout -b feature/mhgdep-812-confirmation-details
```

### Step 3: Write Code & Test Locally

Verify changes locally using the project validation suites inside the `rendering` directory:

```bash
pnpm run type-check
pnpm run lint:migration
pnpm run agent:verify
```

### Step 4: Commit with JIRA Prefix

Commit with clear descriptions, prefixing your JIRA ID:

```bash
# Format: [JIRA-ID] Concise description
git commit -m "[MHGDEP-812] Implement booking confirmation summary section"
```

_Note: Target your Pull Request to the **`develop`** branch._

---

## ⚠️ 2. Common Error: "Not based on latest main"

If your PR pipeline fails or a reviewer reports your branch is out of date, do **NOT** merge the target branch into your branch (which pollutes commit history). Instead, **rebase**:

```bash
# 1. Fetch latest remote branches
git fetch origin

# 2. Rebase your current feature branch on top of latest remote develop
git rebase origin/develop

# 3. Resolve any conflicts, then push (requires force-push)
git push origin <your-branch-name> --force-with-lease
```

---

## 🔄 3. Keeping Long-Running Branches Updated

If you are working on a large task that spans several days, pull down the latest community changes daily:

```bash
# While on your feature branch:
git fetch origin
git rebase origin/develop
```

_Tip: Do this in the morning before starting work to resolve minor conflicts early._

---

## 🏁 4. After Your PR is Merged to DMZ / develop

Once your Pull Request is approved and merged into `develop` branch:

```bash
# 1. Checkout your local develop branch
git checkout develop

# 2. Pull down the newly merged commits
git pull origin develop

# 3. Delete your local merged feature branch
git branch -d feature/mhgdep-812-confirmation-details

# 4. Prune deleted remote tracking branches
git fetch --prune
```

---

## ❌ 5. Common Mistakes

- **Committing Directly to Protected Branches:** Direct pushes to `main`, `develop`, and `staging` are blocked both locally via pre-push hooks and on the server.
- **Malformed Commit Messages:** Bitbucket Pipelines will block your branch build if your latest commit message doesn't follow the Conventional Commits syntax: `type(scope): subject` (e.g., `feat(ui): add detail card`).
- **Missing JIRA Prefix:** Forgetting to prefix branch names and commits with `[DEV-xxxx]` or `[MHGDEP-xxxx]`.
- **Failing Architectural checks:** Not running `npm run agent:verify` locally before pushing, which leads to CI pipeline failures in `bitbucket-pipelines.yml`.

---

## 📋 6. Pre-PR Checklist

Before clicking **Create Pull Request**, make sure you have:

- [ ] Confirmed the branch name begins with an approved prefix (e.g. `feature/`).
- [ ] Verified that the PR targets the **`develop`** branch.
- [ ] Run `pnpm run type-check` inside `rendering/` with no compile errors.
- [ ] Run `pnpm run agent:verify` inside `rendering/` with no structural or policy violations.

---

## 🚨 7. Emergency: PR Merged with Errors

If a PR was merged that broke the build, staging, or production:

1. **Revert Immediately:**
   ```bash
   # Find the merge commit hash, then run:
   git checkout develop
   git pull origin develop
   git revert -m 1 <merge-commit-hash>
   git push origin develop
   ```
2. **Fix Locally:** Re-create a hotfix/bugfix branch locally, apply the correction, and open a new PR targeting `develop`.

---

## 📖 8. Full Documentation

- **Bitbucket Pipelines Workflows Guide:** Refer to [WORKFLOWS.md](WORKFLOWS.md) for full pipeline configuration, variables, and environment mappings.
- **Repository Guidelines:** Refer to [GEMINI.md](GEMINI.md) in the root for general helix conventions and preview behavior policies.

---

## ❓ 9. Still Stuck?

- Check the active pipeline run logs in Bitbucket for compile failures.
- Ping the tech lead on Teams.
