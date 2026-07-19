# Tech Spec

## Runtime stack

- Framework: Next.js `^15.5.0` (App Router)
- React: `^19.1.0`
- TypeScript: `~5.8.3`
- Styling: Tailwind CSS v4 + utility class composition (`clsx`, `tailwind-merge`, `cva`)
- Auth runtime: `next-auth@5.0.0-beta.30`
- i18n routing: `next-intl`
- Sitecore rendering SDK: `@sitecore-content-sdk/nextjs@^1.0.0`
- Sitecore cloud SDK: `@sitecore-cloudsdk/core`, `@sitecore-cloudsdk/events`
- API generation: Orval (`orval@^8.0.0`)

## Build and toolchain

- Package manager: npm (`package-lock.json` in repo)
- Linting: ESLint v9 + `eslint-config-next`
- Storybook: `@storybook/nextjs`
- Changesets: local governance for version/changelog/tag workflows

## Key aliases and local facade wiring

Configured in both `next.config.ts` webpack alias and `tsconfig.json` paths.

- `@mhadm/core` -> `src/mh-web-core/index.ts`
- `@mhadm/core/server` -> `src/mh-web-core/server.ts`
- `@mhadm/core/globals.css` -> `src/mh-web-core/globals.css`
- `@mhadm/ui-kit` -> `src/mh-web-core/ui-kit/src/index.ts`
- `@mhadm/sdk-next` -> `src/mh-web-core/sdk-next/src/index.ts`
- `@mhadm/sdk-next/client` -> `src/mh-web-core/sdk-next/src/client.ts`
- `@mhadm/utility` -> `src/mh-web-core/utility/src/index.ts`

## Middleware model

`src/middleware.ts` composes middleware in this order:

- `LocaleMiddleware`
- `AppRouterMultisiteMiddleware`
- `RedirectsMiddleware`
- `PersonalizeMiddleware`

Custom routes are intentionally skipped from multisite rewrite chain:

- `/[site]/[locale]/login`
- `/[site]/[locale]/login/social-callback`
- `/[site]/[locale]/control-panel`
- `/[site]/[locale]/forgot-password`
- `/[site]/[locale]/reset-password`

Matcher excludes core non-page paths:

- `/api`
- `/_next`
- `/sitecore/api`
- `/-` (Sitecore media)
- favicon and health/sitemap/robots endpoints

## API adapter and generation stack

- OpenAPI source: `src/mh-web-core/sdk-api/src/specs/openapi.json`
- Orval config: `orval.config.ts`
- Generated output: `src/mh-web-core/sdk-api/src/generated/*`
- Runtime adapter entry: `src/mh-web-core/sdk-api/src/*`
- Transitional wrappers: `src/mh-web-core/ui-kit/src/api/*`

## Notes on external docs

Context7 was checked for Sitecore Content SDK package-level docs, but no direct Sitecore library index was returned in current Context7 catalog.
For canonical behavior references, rely on official Sitecore and Next.js docs plus the current repository implementation.
