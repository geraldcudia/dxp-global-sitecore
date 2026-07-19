# Product Spec

## Product context

`mhadm/mh-web-sitecore/rendering` is the rendering host for MH digital experiences on Sitecore XM Cloud.
The app serves Sitecore-driven pages and includes migrated MH runtime modules for:

- authenticated member experience
- login and social callback
- control-panel invitation/auth tooling
- quiz and onboarding-related UI slices
- reusable section/UI-kit rendering blocks

## Primary goals

- Render Sitecore-managed content reliably across environments.
- Preserve behavioral parity for migrated MH flows from `mh-web-core`.
- Keep migration-safe boundaries between UI, auth/session, and API adapters.
- Provide deterministic local development and verification commands for team velocity.

## In-scope capabilities

- Sitecore page rendering through App Router catch-all routes.
- Sitecore component mapping via generated `.sitecore/component-map*` files.
- Auth/session runtime through `next-auth` route handlers plus SDK wrappers.
- Member/user profile retrieval via `sdk-api` adapter boundary.
- Control-panel APIs and UI runtime pages.
- API client generation from OpenAPI using Orval.
- Storybook support for UI development in DDSEA.

## Out of scope

- Publishing packages to npm from this runtime app.
- Treating `ui-kit` as a backend data orchestration layer.
- Manual editing of generated API clients as source-of-truth.

## User-facing journeys (current runtime)

- Visitor loads content page under site/locale path and sees Sitecore components.
- User enters login flow and can complete credentials/social callback flow.
- Member-related UI consumes profile state from provider/adapter path.
- Admin/team member can access control-panel invite/auth flow.
- User can access quiz route and proceed through quiz screens.

## Operational expectations

- Build and runtime stability are prioritized over broad refactors.
- Route behavior must remain predictable for `login`, `forgot-password`, `reset-password`, and `control-panel`.
- Migration updates should be scoped and verified incrementally.

## Quality outcomes

- Type-check passes on every migration batch.
- Targeted lint checks pass for touched migration scope.
- API generation remains reproducible through scripts.
- High-risk flows (auth, control-panel, critical content sections) are smoke-tested after changes.
