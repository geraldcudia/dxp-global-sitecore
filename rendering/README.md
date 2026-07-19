# MH (NextJS) - nextjsstarter

## Overview

MH is a simple website with sample Component implementation showcasing data source handling and other essentials. This demo site is built to showcase XM Cloud capabilities using the Content SDK.

## Developer Expectations:

- Tailwind-based styling (Shadcn)
- Personalized homepage via URL parameters
- Modular components for reuse
- Localization support for English (en) and Canadian English (en-CA)

## Preconditions

1. You have deployed your XM Cloud environment already. If not follow this link: [Deploy a Project and Environment](https://doc.sitecore.com/xmc/en/developers/xm-cloud/deploy-a-project-and-environment.html)

## Build and run site locally

1. Clone the repository (if not yet done)
   `git clone https://github.com/Sitecore/xmcloud-starter-js`
2. Starting from the root of the repository navigate to site app folder
   `cd examples\kit-nextjs-skate-park\`
3. Copy the environment file `.env.remote.example`
4. Rename the copied file to `.env.local`
5. Edit `.env.local` and provide a value for `SITECORE_EDGE_CONTEXT_ID`, `NEXT_PUBLIC_DEFAULT_SITE_NAME`, `NEXT_PUBLIC_SITECORE_EDGE_CONTEXT_ID`, `SITECORE_EDITING_SECRET`. For MH BFF-backed routes, also configure `MH_BFF_BASE_URL_RUNTIME` or `MH_BFF_BASE_URL_BUILD`, and, if needed, `NEXT_PUBLIC_DAB_API_PREFIX`. Legacy server-only fallbacks `BFF_API_PROXY_TARGET` and `MH_BFF_BASE_URL` are still supported during migration. (More info: [Environment variables in XM Cloud](https://doc.sitecore.com/xmc/en/developers/xm-cloud/get-the-environment-variables-for-a-site.html))

6. Install dependencies:
   from `kit-nextjs-skate-park` run `npm install`
7. Run the site locally:
   `npm run dev`
8. Access the site:
   Visit http://localhost:3000 in your browser.

## Add Editing host to XM Cloud

If you have not enabled the split deployment feature your edting hosts are automatically created based on the xmcloud.build.json if enabled is set to true. The following steps are not required. Only if you have enabled the split deployment feature, continue with the next steps.

1. Go to Sitecore Cloud Portal https://portal.sitecorecloud.io
2. Open XM Cloud Deploy
3. Select Project that has been deployed
4. Switch to tab "Editing Hosts"
5. Click "Add editing host"
6. Provide Editing host name `nextjsstarter` as per xmcloud.build.json
7. Check if the link to authoring environment is set correctly (should be by default)
8. Check if the source code provider is set correctly (should be by default)
9. Check if the GitHub Account is set correctly (should be by default)
10. Check if repository is set correctly (should be by default)
11. Check if Branch is set correctly (should be by default)
12. Set the Auto deploy option (recommended)
13. No custom environment variables are required
14. Click "Save"
15. On the new new editing host click the ... and hit "Build and deploy"

Additional Info: You do not have to create rendering host items in XM Cloud as those are created automatically for you when creating a rendering host. Mapping of sites using site templates to editing hosts is also done automatically.

[Documentation](https://doc.sitecore.com/xmc/en/developers/content-sdk/sitecore-content-sdk-for-xm-cloud.html)

## MH API generation policy (Orval)

- Generated API TypeScript in `src/mh-web-core/sdk-api/src/generated/*` is build artifact, not manually authored source.
- Source of truth is:
  - `src/mh-web-core/sdk-api/src/specs/openapi.json`
  - `orval.config.ts`
  - scripts under `scripts/`
- Do not copy generated `*.ts` files from `mh-web-core` or other repositories.

### Commands

```bash
npm run openapi:sync
npm run orval
npm run type-check
npm run lint
```

Or run the combined command:

```bash
npm run sync-api
```

Validation guardrail:

```bash
npm run api:verify
```

`api:verify` re-runs `sync-api` and fails if it introduces new generated diff, which prevents stale/manual-copied generated artifacts from slipping in.

## Core facade guardrail (`@mhadm/core`)

DDSEA uses local facade replacement files instead of npm-published `packages/core`:

- `src/mh-web-core/index.ts`
- `src/mh-web-core/server.ts`
- `src/mh-web-core/globals.css`

Verify that aliases + facade exports stay intact:

```bash
npm run core:verify
```

## One-time cutover policy (Phase 9)

- This migration is a one-time cutover, not a recurring sync cycle.
- After cutover, DDSEA monolith (`rendering/src/mh-web-core/*`) is the working source of truth.
- Do not re-introduce copied/generated API artifacts under `ui-kit/src/api/*`.
- Only the compatibility wrappers below are allowed during transition:
  - `src/mh-web-core/ui-kit/src/api/index.ts`
  - `src/mh-web-core/ui-kit/src/api/fetch-mutator.ts`
  - `src/mh-web-core/ui-kit/src/api/generated/default/default.ts`
  - `src/mh-web-core/ui-kit/src/api/generated/models/index.ts`
- Use verification command before merge:

```bash
npm run cutover:verify
```

## Phase 10 boundary checks

Use these commands to enforce presentational-first ui-kit boundaries and adapter contracts:

```bash
npm run ui-kit:boundary:verify
npm run test:phase10
```

Or run the full Phase 10 gate:

```bash
npm run verify:phase10
```

## Storybook (DDSEA local)

Storybook is enabled in DDSEA as a separate toolchain from the production app build.

Commands:

```bash
npm run storybook
npm run build-storybook
npm run storybook:build:ci
```

Configuration:

- `.storybook/main.ts`
- `.storybook/preview.ts`

The CI build command disables telemetry and runs in CI mode:

- `STORYBOOK_DISABLE_TELEMETRY=1`
- `CI=1`

## Landing dev playground routes

To reduce blocking when Sitecore datasource/content is not ready, DDSEA includes
development-only landing preview routes:

- `/{site}/{locale}/dev/landing`
- `/{site}/{locale}/dev/landing/guest`
- `/{site}/{locale}/dev/landing/member`

Examples:

- `/MH/en/dev/landing`
- `/MH/en/dev/landing/guest`
- `/MH/en/dev/landing/member`

Behavior and safety:

- These routes are intended for frontend development and visual composition
  only.
- In production (`NODE_ENV=production`) they are blocked by default via
  `notFound()`.
- Temporary production-like access is possible only when
  `ENABLE_DEV_PLAYGROUND=true` is explicitly set.

This prevents accidental exposure while still allowing the team to iterate on
landing sections without waiting on Sitecore authoring permissions/content.

## Release governance (GitFlow + Changesets)

DDSEA rendering uses Changesets for version/changelog/tag governance (no registry publish required).

Local commands:

```bash
npm run changeset
npm run release:status
npm run release:version
```

Workflow behavior:

- `develop`: `.github/workflows/release.yml` creates/updates a version PR from pending `.changeset/*.md`.
- `main` and `release/*`: the same workflow creates and pushes a git tag from `rendering/package.json` using pattern `rendering-vX.Y.Z`.

Current default base branch in `.changeset/config.json` is `main` (because `develop` does not exist in remote yet).  
When GitFlow `develop` is introduced, update `baseBranch` to `develop`.
