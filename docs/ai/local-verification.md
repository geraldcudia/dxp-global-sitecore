# Local Verification

Use these rules before concluding whether a new rendering works.

## Preferred Verification Order

1. Verify the component in `components-list`
2. Verify the real Sitecore page route
3. Only then conclude whether the issue is code, page placement, or missing content authoring

For browser-level checks, console errors, screenshots, and viewport coverage, use:

- `docs/ai/browser-runtime-verification.md`

## `components-list` Rule

Use:

- `/components-list/<component-slug>`

This route is the quickest way to validate a Sitecore rendering in isolation.

If it works there but not on the real page, the problem is often:

- the rendering is not placed on the Sitecore page
- the Sitecore page item is not configured
- the real route is still using a different component setup

## Local Artifacts

Do not include these in normal commits unless they are intentionally required:

- `output/`
- generated `.sitecore/*` files caused only by local dev/build activity

## Dev Server Preference

For local interactive work, prefer the dev server:

- `npm run dev`

Avoid leaving the repo in a production-server state when the user expects live local iteration.

## Build Verification And Dev Server Restoration

Before pushing a feature branch or marking a PR ready for review, run verification that matches the risk of the change:

- Targeted lint for touched files
- `npm run type-check`
- `npm run build` when build/runtime behavior changed, when static assets or generated maps are involved, or when the user asks for release-level confidence

`npm run build` can disrupt the local interactive workflow because it regenerates Sitecore artifacts and replaces the live dev runtime with a production build process. If an agent stops, blocks, or disrupts an existing `npm run dev` server while running build verification, restart `npm run dev` on the same port afterward unless the user explicitly asks not to.

## XM Cloud Startup Verification

Before pushing directly to `main` for an XM Cloud deployment, or after changing
rendering host build/startup configuration, run from `rendering/`:

```bash
npm run verify:xmcloud-start
```

The command runs `npm run build`, starts the production rendering host through
`npm run next:start` on a disposable local port, and checks `/healthz`. This
catches mismatches where the build output mode and startup command no longer
agree, such as expecting `.next/standalone/server.js` when the build no longer
generates standalone output.

Use `XMCLOUD_VERIFY_PORT=3103 npm run verify:xmcloud-start` if the default
verification port is already occupied. If a production build already exists and
you only need to recheck startup, use `npm run verify:xmcloud-start -- --skip-build`.

When restarting the dev server:

- Prefer the app default port `3000`.
- If port `3000` was already the active local target, restore that same target after the build check.
- Do not commit incidental `.sitecore/*` or `output/` changes created by `npm run build`, `npm run dev`, Playwright, screenshots, or other local verification unless they are intentional and reviewed.
