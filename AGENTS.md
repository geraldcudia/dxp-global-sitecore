# AGENTS.md

This file is the short entry point for AI agents working in this repository. Treat the docs and verification scripts it links to as the source of truth.

## Repository Shape

- Active runtime app: `rendering/`
- Sitecore authoring/deployment assets: `authoring/`
- Local Sitecore container setup: `local-containers/`
- Legacy/example starter apps: `examples/`
- XM Cloud deployment config: `xmcloud.build.json`

Most MH day-to-day implementation work happens in `rendering/`.

## Read First

Project-level guidance:

- `docs/ai/README.md`
- `docs/ai/agent-harness.md`
- `docs/ai/git-workflow-current.md`
- `docs/ai/environment-quirks.md` for local quirks plus known dev/UAT/production web and Content Hub host context

When working in `rendering/`, also read:


- `rendering/AGENTS.md`
- `rendering/docs/specs/index.md`
- `docs/ai/rendering-workspace.md`
- `docs/ai/sitecore-authoring-model.md`
- `docs/ai/sitecore-component-wrapper.md`
- `docs/ai/uikit-first.md`
- `docs/ai/local-verification.md`

For dashboard work, prefer:

- `docs/ai/dashboard-integration.md`
- `docs/ai/dashboard-sections.md`

For auth handoff, cross-domain login, Mobile App / WeChat WebView entry, or China `.cn` to Global `.com` booking work, read:

- `docs/ai/auth-code-handoff.md`

For CN Web deployment, Ali Cloud `DockerfileCN`, `.com.cn` hosts, ESA/global transactional web acceleration, or CN-specific public env handling, read:

- `docs/ai/cn-web-and-acceleration.md`

For invitation email scenarios, resend activation links, password-reset delivery ownership, or Cognito account creation timing, read:

- `docs/ai/invitation-email-scenarios.md`

For RBAC, staff impersonation permissions, pre-activated owner restrictions, page access, or feature-level submit/read-only behavior, read:

- `docs/ai/rbac-auth-context.md`

For authenticated dynamic Sitecore components that depend on BFF/user-scoped
data, require a shape-aware Sitecore preview skeleton and keep both local ticket
notes and Confluence tracking current:

- `rendering/docs/tickets/DEV-1921-user-permission-tracking.md`
- `https://MHit.atlassian.net/wiki/spaces/CDP1/pages/1118273559/User+Permission+Tracking`

For Figma or visual parity work, read:

- `docs/ai/figma-verification.md`
- `docs/ai/browser-runtime-verification.md`

## Current Git Workflow

Use `docs/ai/git-workflow-current.md` over older or future-state branch-flow notes unless the user explicitly says otherwise.

Current default:

- canonical GitHub repo: `mhadm/mh-web-sitecore`
- expected `origin`: `https://github.com/mhadm/mh-web-sitecore.git`
- before pushing or opening a PR, verify `git remote -v` points at the canonical repo
- hard stop if `git remote -v` shows `DDSEA-Sitecore` or `rasheedddeenba/DDSEA-Sitecore`; fix the remote first and do not push or open a PR
- branch from `develop`
- open PRs into `develop`
- do not target `main` unless explicitly requested
- canonical repo: `https://github.com/mhadm/mh-web-sitecore.git`
- if docs mention `DDSEA-Sitecore` or `rasheedddeenba/DDSEA-Sitecore`, treat that as stale historical context and verify `git remote -v` before pushing

## Runtime Commands

Run from `rendering/`:

```bash
npm run dev
npm run type-check
npm run lint:migration
npm run agent:verify
```

Use targeted verification first when the touched area is narrow. Use `npm run build` for release-level confidence or when build/runtime behavior is affected.

Before pushing directly to `main` for XM Cloud deployment, or when changing
rendering host build/startup behavior, verify the production startup path from
`rendering/`:

```bash
npm run verify:xmcloud-start
```

This command runs a production build, starts `next:start` on a disposable local
port, and checks `/healthz`. Override the port with `XMCLOUD_VERIFY_PORT=3103`
if another local server is already using the default verification port.

If local Sitecore preview/editor behavior looks stale or impossible, especially
dynamic preview skeletons not appearing or Next reporting missing files under
`.next/server/vendor-chunks/*`, treat `.next` as a suspect before changing
application code. Stop `npm run dev`, remove `rendering/.next`, restart
`npm run dev`, and hard refresh the Sitecore Pages iframe/browser. This cache
issue can make already-correct skeleton/auth behavior appear broken.

## Core Implementation Rules

- Prefer existing repo patterns over generic framework assumptions.
- Real Sitecore renderings normally live in `rendering/src/components/*`.
- Treat `rendering/src/app/*` as route shells, page-specific UI, draft UI, state helpers, dev pages, or code-owned support files unless a route is explicitly code-owned.
- Normal business pages and dashboard pages are usually authored in Sitecore, not created as new App Router pages.
- Validate Sitecore datasources before rendering and handle missing fields safely.
- For static Sitecore-authored media fields, do not add hardcoded/default fallback images or videos. If the author has not configured media, render no media or an intentional empty state; only add placeholder media when product/design explicitly requires it.
- Check the UI kit before building new UI.
- Keep `ui-kit` presentational-first where practical.
- Keep auth/session logic in `sdk-next` and route handlers.
- Keep generated API ownership in `sdk-api`; do not manually edit `rendering/src/MH-web-core/sdk-api/src/generated/*`.
- Do not commit local verification artifacts such as `output/` or incidental `.sitecore/*` files.

## Verification Order

For Sitecore renderings:

1. Check `/components-list/<component-slug>`.
2. Check the real Sitecore page route.
3. If the real route is blank, verify Sitecore placement/content before creating code routes or wrappers.

For UI kit changes:

1. Update related stories or state explicitly that none exist.
2. Check related dev playground routes when applicable.
3. Run `npm run type-check` and targeted lint.

For agent-harness changes:

```bash
cd rendering
npm run agent:verify:docs
npm run agent:verify:architecture
```

## Documentation and Ticket Tracking

Use `rendering/docs/tickets/` for change tracking.

- Ticket file: `DEV-xxx-[context].md`
- No ticket: `NO-TICKET-[context].md`

Ticket docs should capture scope, technical decisions, verification, and follow-up debt.
