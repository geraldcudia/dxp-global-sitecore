# Current Git Workflow

This document captures the current day-to-day Git workflow used in the MH rendering project today.

Use this workflow over the future DMZ plan in the root `AGENTS.md` unless the user explicitly says otherwise.

## Canonical repository

- GitHub repo: `mhadm/mh-web-sitecore`
- Expected `origin`: `https://github.com/mhadm/mh-web-sitecore.git`
- Verify `git remote -v` before every push or PR creation.
- If `origin` points anywhere else, update it before pushing:

```bash
git remote set-url origin https://github.com/mhadm/mh-web-sitecore.git
```

## Default branch flow

Current working branch flow:

1. Check out `develop`
2. Pull the latest `origin/develop`
3. Create a feature branch from `develop`
4. Commit focused changes
5. Push the feature branch
6. Open a pull request targeting `develop`
7. After the PR is merged, check out `develop` again and pull the latest changes

Do not assume feature branches should target `main` unless the user explicitly asks for a `main` merge.

## Canonical remote

Use `https://github.com/mhadm/mh-web-sitecore.git` as the canonical `origin` for this workspace. Older docs or local notes that mention `DDSEA-Sitecore` or `rasheedddeenba/DDSEA-Sitecore` are stale historical context and must not be used for pushes or PRs.

## Branch naming

Preferred branch naming for feature work:

- `feature/<short-description>`

Examples:

- `feature/dev-1755-dashboard-wishlist-component`
- `feature/dev-1767-dashboard-financials-component`

## Commit naming

When a Jira ticket exists, prefer:

- `[DEV-1234] Short summary`

Examples:

- `[DEV-1752] Implement dashboard inbox component`
- `[DEV-1767] Implement dashboard financials component`

Keep commits focused. Do not mix unrelated cleanup into the same commit unless the user asks for it.

## Pull request conventions

When the user asks for PR creation, use:

- PR target: `develop`
- PR title: `[DEV-1234] Short summary`

PR description should include:

- direct Jira link
- `Issue`
- `Solution`

## Merge follow-up

After the user says a PR was merged:

1. check out `develop`
2. pull the latest remote changes
3. continue the next task from updated `develop`

Do not keep working on the merged feature branch unless the user explicitly asks to.

## Main branch rule

Do not merge `develop` into `main` by default.

Only do that when the user explicitly asks for a `main` merge or release-style promotion.
