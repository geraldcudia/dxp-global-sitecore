# Testing Spec

## Testing strategy

This repository uses command-based quality gates and targeted runtime smoke checks.
The goal is predictable migration safety with low conflict risk.

## Required baseline checks

Run from `rendering/`:

```bash
npm run type-check
npm run lint:migration
```

## Agent harness checks

Run from `rendering/`:

```bash
npm run agent:verify
```

Scoped checks:

```bash
npm run agent:verify:docs
npm run agent:verify:architecture
npm run agent:verify:ui
npm run agent:verify:api
npm run agent:verify:auth
```

Use `agent:verify:docs` after changing AI docs, instruction adapters, or spec indexes.
Use `agent:verify:architecture` after changing runtime boundaries, generated API usage, or UI kit integration.
Use `agent:verify:api` only when API/generated-client drift is in scope; it runs `sync-api` through the existing `api:verify` flow and can leave generated files dirty when backend specs changed.

## Build checks

```bash
npm run build
```

Use for release confidence or pre-merge candidate verification.

## API generation checks

```bash
npm run sync-api
npm run api:verify
```

- `sync-api` refreshes OpenAPI and regenerated clients.
- `api:verify` prevents stale/manual generated drift.

## Boundary and cutover checks

```bash
npm run ui-kit:boundary:verify
npm run test:phase10
npm run cutover:verify
npm run verify:phase10
```

Purpose:

- block direct generated-client imports from `ui-kit` runtime paths
- keep adapter boundaries intact
- verify core facade alias contract

## Storybook checks

```bash
npm run storybook
npm run build-storybook
npm run storybook:build:ci
```

Use to validate UI stories and migrated component behavior in isolation.

## Manual smoke checks (high priority)

After auth/middleware/route changes, verify:

- content page route under `/[site]/[locale]/...`
- login page load and credential flow
- social callback page render and error handling
- logout behavior and header label update
- forgot/reset routes render correctly
- control-panel flow pages and API endpoints

For a full browser-driven email/password playbook, including invitation, expired-invitation resend, Teams notification verification, and password-reset token flows, use:

- [Auth Email/Password E2E Playbook](./auth-email-password-e2e-playbook.md)

After section/UI migration changes, verify:

- critical homepage sections render with expected layout
- destination carousel behavior
- feature content section behavior
- responsive breakpoints (mobile/tablet/desktop)

## Failure handling

- Do not bypass failing verification scripts.
- Keep fixes scoped to changed area first.
- If baseline debt is unrelated, document it in `docs/tickets/*` and isolate remediation scope.
