# Rendering Workspace

This document captures practical rules for working inside `rendering/`.

Use it together with:

- `rendering/AGENTS.md`
- `docs/ai/sitecore-authoring-model.md`
- `docs/ai/uikit-first.md`
- `docs/ai/local-verification.md`

## What this workspace owns

`rendering/` is the active Next.js rendering host.

Common areas:

- `rendering/src/components/*`: Sitecore rendering wrappers and registered renderings
- `rendering/src/app/*`: route shells, dashboard helpers, draft UI, dev pages, state helpers
- `rendering/src/MH-web-core/ui-kit/*`: reusable presentational components
- `rendering/.sitecore/*`: generated component-map and related generated files

## Verification order

When implementing a Sitecore rendering:

1. verify the component in `/components-list/<slug>` first
2. verify the real page route after that
3. if the real page is blank, confirm whether the Sitecore page item contains the rendering before assuming code is wrong

## Dashboard implementation pattern

For current dashboard work:

- Sitecore rendering wrapper normally lives in `rendering/src/components/MHDashboard/*`
- richer page UI often lives in `rendering/src/app/[site]/[locale]/dashboard/_components/*`
- if dashboard state already exists, use the shared dashboard state flow instead of creating a separate ad-hoc fetch path

See:

- `docs/ai/dashboard-integration.md`
- `docs/ai/dashboard-sections.md`

## UI kit first rule

Before building new UI:

1. inspect the UI kit first
2. reuse an existing UI kit component when it matches
3. if the component is reusable and does not exist yet, create it in the UI kit before wiring it into a Sitecore component

Do not create page-local one-off UI when the design clearly belongs in the shared UI kit.

## Local commands

Common commands from `rendering/`:

```bash
npm run dev
npm run type-check
npx eslint src/path/to/file.tsx
```

Use targeted linting for touched files during iterative UI work. Run full build or broader verification when the user asks, or when the risk justifies it.

## Keep local state clean

- do not commit `output/` by default
- do not commit incidental `.sitecore/*` changes by default
- if you run a build and it disrupts local dev, restore `npm run dev` before finishing

