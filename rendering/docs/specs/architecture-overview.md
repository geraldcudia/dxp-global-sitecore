# Architecture Overview

## High-level architecture

The runtime is organized in four layers.

1. Route and middleware layer
- App Router pages and API handlers under `src/app/*`
- Request rewriting and locale/site resolution in `src/middleware.ts`

2. Sitecore wrapper layer
- Rendering components under `src/components/*`
- Component registration in `.sitecore/component-map.ts` and `.sitecore/component-map.client.ts`

3. MH domain layer
- UI components in `src/mh-web-core/ui-kit/*`
- Auth/session helpers in `src/mh-web-core/sdk-next/*`
- API adapters and generated clients in `src/mh-web-core/sdk-api/*`

4. Infrastructure and verification layer
- Generation and policy scripts under `scripts/*`
- Build/lint/type-check/test/verify commands in `package.json`

## Runtime request flow

### Content route flow

- Request enters middleware.
- Locale and multisite context are resolved.
- Redirect and personalize middleware run (when not skipped).
- Catch-all content route resolves Sitecore layout data.
- Sitecore component map resolves rendering names to React components.
- Wrappers render host components and MH subtree components.

### Auth-related route flow

For `login`, `social-callback`, `control-panel`, `forgot-password`, `reset-password`:

- Middleware skip rules bypass multisite rewrite for these paths.
- Route components under `src/app/[site]/[locale]/*` render dedicated auth/control-panel clients.
- Auth handlers under `src/app/api/auth/*` coordinate with `sdk-next` logic.

### API adapter flow

- UI/runtime code calls `sdk-api` adapter functions.
- Adapter uses configured fetch mutator and generated clients.
- Generated client types come from Orval output under `sdk-api/src/generated`.

## Key architectural constraints

- Preserve Sitecore datasource field contracts in wrappers unless coordinated schema change.
- Keep `ui-kit` presentational-first; avoid direct generated-client imports in runtime components.
- Keep compatibility wrappers thin and temporary.
- Use verify scripts to enforce boundaries before merge.

## Property Details architecture policy

- Property Details follows a single-wrapper dynamic route model (`/properties/{property_id}`).
- Dynamic property payloads are aggregated by BFF (Sitecore GraphQL + Content Hub + domain services such as Seekda/Echo).
- Web should consume BFF payloads for dynamic sections, not orchestrate multiple backend sources directly in page components.
- Inline editing is reserved for static labels/text only; dynamic hotel/media blocks are edited at upstream source systems.

## Important route entry points

- Content catch-all:
  - `src/app/[site]/[locale]/[[...path]]/page.tsx`
- Auth pages:
  - `src/app/[site]/[locale]/login/page.tsx`
  - `src/app/[site]/[locale]/forgot-password/page.tsx`
  - `src/app/[site]/[locale]/reset-password/page.tsx`
- Control panel:
  - `src/app/[site]/[locale]/control-panel/page.tsx`
- Quiz dev preview:
  - `src/app/[site]/[locale]/dev/quiz/page.tsx`
- Auth APIs:
  - `src/app/api/auth/[...nextauth]/route.ts`
  - `src/app/api/auth/social/start/route.ts`

## Evolution notes

- The codebase currently reflects migration-in-progress state with embedded MH subtree.
- Some routes/features remain marked with TODO for further decomposition after stabilization.
- Migration governance and evidence should be tracked in `docs/tickets/*`.

