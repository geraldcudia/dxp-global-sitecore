# Structure Spec

## Repository structure

`rendering/` is a single runtime application with embedded migrated MH modules.

```text
rendering/
  .sitecore/
    component-map.ts
    component-map.client.ts
    sites.json
  .storybook/
  docs/
    specs/
    tickets/
  public/
  scripts/
  src/
    app/
      [site]/[locale]/[[...path]]/
      [site]/[locale]/login/
      [site]/[locale]/forgot-password/
      [site]/[locale]/reset-password/
      [site]/[locale]/control-panel/
      [site]/[locale]/dev/landing/
      [site]/[locale]/dev/quiz/
      api/
    components/
    mh-web-core/
      ui-kit/
      sdk-next/
      sdk-api/
      utility/
    i18n/
    lib/
    hooks/
    middleware.ts
```

## Folder responsibilities

- `.sitecore/*`
  - Generated component mapping and Sitecore site metadata.
- `src/app/*`
  - App Router route handlers and page entry points.
  - Private folders prefixed with `_` are used for shared route modules and are not URL entry points.
- `src/components/*`
  - Sitecore component wrappers and host-level rendering components.
- `src/mh-web-core/ui-kit/*`
  - Reusable UI components with presentational-first direction.
- `src/mh-web-core/sdk-next/*`
  - Auth/session helper layer and login runtime helpers.
- `src/mh-web-core/sdk-api/*`
  - API adapters, OpenAPI spec, generated clients, and fetch mutators.
- `scripts/*`
  - Verification and generation guardrails (`sync-openapi`, `verify-*`).

## Route layout model

- Multisite/locale content route:
  - `src/app/[site]/[locale]/[[...path]]/page.tsx`
- Auth and account routes:
  - `.../login`
  - `.../forgot-password`
  - `.../reset-password`
  - `.../control-panel`
- Dev-only preview routes:
  - `.../dev/landing`
  - `.../dev/landing/guest`
  - `.../dev/landing/member`
  - `.../dev/quiz`
- Runtime API endpoints:
  - `src/app/api/auth/*`
  - `src/app/api/editing/*`
  - `src/app/api/sitemap`
  - `src/app/api/robots`

## Dev playground policy

- `dev/landing/*` exists to unblock frontend section development when Sitecore
  datasource wiring or authoring access is not available yet.
- These routes must not become production-facing content routes.
- `src/app/[site]/[locale]/dev/landing/_utils.ts` enforces this by returning
  `notFound()` in production unless `ENABLE_DEV_PLAYGROUND=true` is explicitly
  set.
- Sitecore-facing wrappers remain under `src/components/*`; `dev` routes are
  only for local/dev validation and faster iteration.

## Boundaries to maintain

- Generated API output must remain under `sdk-api/src/generated`.
- `ui-kit` should consume adapters/wrappers instead of direct generated clients.
- Sitecore wrapper components under `src/components/*` should preserve CMS field contracts.

## Documentation layout

- Specs: `docs/specs/*`
- Change/ticket history: `docs/tickets/*`

