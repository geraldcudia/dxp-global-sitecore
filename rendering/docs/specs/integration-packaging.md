# Integration and Packaging Spec

## Integration model

`rendering` is a runtime-first monolith that hosts both Sitecore wrappers and migrated MH modules.
It does not rely on published npm packages for `@mhadm/*` during migration runtime.

## Local facade approach

`@mhadm/*` imports are resolved to local source using aliases.
This preserves developer ergonomics while allowing single-repo runtime ownership.

Core facade files:

- `src/mh-web-core/index.ts`
- `src/mh-web-core/server.ts`
- `src/mh-web-core/globals.css`

Verification:

```bash
npm run core:verify
```

## API generation ownership

Source of truth:

- OpenAPI spec: `src/mh-web-core/sdk-api/src/specs/openapi.json`
- Generation config: `orval.config.ts`
- Generation scripts: `scripts/sync-openapi-from-backend.mjs`, npm scripts

Generated output:

- `src/mh-web-core/sdk-api/src/generated/*`

Rules:

- Do not manually edit generated files.
- Do not copy generated files from another repository.
- Always regenerate via scripts.

Verification:

```bash
npm run api:verify
```

## UI-kit compatibility wrappers

Allowed compatibility wrappers:

- `src/mh-web-core/ui-kit/src/api/index.ts`
- `src/mh-web-core/ui-kit/src/api/fetch-mutator.ts`
- `src/mh-web-core/ui-kit/src/api/generated/default/default.ts`
- `src/mh-web-core/ui-kit/src/api/generated/models/index.ts`

These wrappers exist for incremental migration and should remain thin.

## One-time migration policy

Current state supports reconciling pending delta from `mh-web-core` while migration is open.
After migration sign-off, DDSEA `rendering` becomes primary source and recurring copy-sync should stop.

Verification:

```bash
npm run cutover:verify
```

## Versioning and release governance

Changesets is configured for local governance.

Commands:

```bash
npm run changeset
npm run release:status
npm run release:version
```

Workflow uses branch/tag automation as configured in repository CI.
