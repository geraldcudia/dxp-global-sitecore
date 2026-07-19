# AGENTS.md

## You are an AI agent working in this repo

This repository scope is `mhadm/mh-web-sitecore/rendering`.
It is the Sitecore XM Cloud rendering host and the active monolith runtime for MH migration work.

## Git Remote Guardrail (Important)

Treat `mhadm/mh-web-sitecore` as canonical for this workspace.

- Expected `origin`: `https://github.com/mhadm/mh-web-sitecore.git`
- Before pushing, verify with: `git remote -v`
- If origin is wrong, fix with:
  - `git remote set-url origin https://github.com/mhadm/mh-web-sitecore.git`

## Source of truth

Read these first before changing runtime behavior:

- `README.md`
- `docs/specs/product.md`
- `docs/specs/structure.md`
- `docs/specs/tech.md`
- `docs/specs/testing.md`
- `docs/specs/conventions.md`
- `docs/specs/integration-packaging.md`
- `docs/specs/architecture-overview.md`
- `docs/specs/property-details-authoring-model.md`
- `docs/specs/design-system.md`

Use existing code patterns in this repo over generic assumptions.

## Repo map

- Runtime app: `src/app` (Next.js App Router + Sitecore multisite)
- Sitecore components: `src/components/*`
- Migrated MH subtree:
  - `src/mh-web-core/ui-kit`
  - `src/mh-web-core/sdk-next`
  - `src/mh-web-core/sdk-api`
  - `src/mh-web-core/utility`
- Middleware: `src/middleware.ts`
- Sitecore component registration:
  - `.sitecore/component-map.ts`
  - `.sitecore/component-map.client.ts`
- Scripts: `scripts/*.mjs`

## Environment

- Node >= 22 (prefer current team baseline from lockfile/runtime)
- npm is the active package manager in `rendering` (`package-lock.json`)
- App default dev port: `3000`

## MH local docs to read before implementation

For MH dashboard and Sitecore implementation work in this workspace, also read:

- `../docs/ai/auth-code-handoff.md`
- `../docs/ai/README.md`
- `../docs/ai/rendering-workspace.md`
- `../docs/ai/sitecore-authoring-model.md`
- `../docs/ai/sitecore-component-wrapper.md`
- `../docs/ai/uikit-first.md`
- `../docs/ai/dashboard-integration.md`
- `../docs/ai/dashboard-sections.md`
- `../docs/ai/figma-verification.md`
- `../docs/ai/local-verification.md`
- `../docs/ai/environment-quirks.md`
- `../docs/ai/git-workflow-current.md`
- `../docs/ai/rbac-auth-context.md`

Prefer these project docs over generic assumptions.

For `sign-in-with-auth-code`, WeChat or Mobile App WebView entry, staff impersonation, cross-domain login, or China `.cn` to Global `.com` booking handoff work, read `../docs/ai/auth-code-handoff.md` first.

For CN Web deployment, Ali Cloud `DockerfileCN`, `.com.cn` hosts, ESA/global transactional web acceleration, or CN-specific public env handling, read `../docs/ai/cn-web-and-acceleration.md` first.

For RBAC, staff impersonation permissions, pre-activated owner restrictions, page access, or feature-level submit/read-only behavior, read `../docs/ai/rbac-auth-context.md` first.

For page-level auth requirements that affect WebView, Mobile App, or WCMP entry, keep the route policy centralized in `src/lib/webview/route-auth-policy.ts`. Reuse `isWebRouteAuthRequired` from both real page guards and WebView auth-resolve endpoints instead of creating another auth-required route list.

For role-based page access, keep route/page/API decisions in `src/lib/rbac/access-matrix.ts` and `src/lib/rbac/api-access.ts`. Components should use `src/lib/rbac/use-feature-access.ts` for named transactional actions, `useMHViewerAccess()` for broad viewer state, and `useMHAuthContext()` only when raw auth context is required; do not duplicate route matrices inside components.

## Commands (run from `rendering/`)

```bash
npm run dev
npm run build
npm run type-check
npm run lint
npm run lint:migration
npm run agent:verify
```

For iterative UI work, targeted verification is usually enough first:

```bash
npm run type-check
npx eslint src/path/to/file.tsx
npm run agent:verify:architecture
```

API generation and verification:

```bash
npm run sync-api
npm run api:verify
npm run cutover:verify
npm run verify:phase10
```

Agent harness checks:

```bash
npm run agent:verify:docs
npm run agent:verify:architecture
npm run agent:verify:ui
npm run agent:verify:api
npm run agent:verify:auth
```

Storybook:

```bash
npm run storybook
npm run build-storybook
```

## Integration architecture rules (important)

- Keep `ui-kit` presentational-first where possible.
- Keep auth/session logic in `sdk-next` and route handlers, not in section UI components.
- Keep API adapter/generated ownership in `sdk-api`, not in `ui-kit` internals.
- Do not manually edit generated API files under `src/mh-web-core/sdk-api/src/generated/*`.
- Use wrappers only for temporary compatibility under:
  - `src/mh-web-core/ui-kit/src/api/*`
- For UI kit section components with multiple independently authorable regions
  (for example image/title/description/CTA), use a compound slot/composable
  pattern (similar to `BookingDownloadAppBanner`) as a hard requirement while
  keeping a props-driven default usage path for backward compatibility.
- When refactoring a legacy single-wrapper section to compound slots, preserve
  existing props as fallbacks and add Storybook examples for both usage styles.

## Sitecore and dashboard implementation rules (important)

- Real Sitecore renderings normally live in `src/components/*`
- Page-specific helpers, draft UI, dashboard state helpers, and route shells normally live under `src/app/*`
- Do not assume a new business page should be created in code; most normal pages should be created in Sitecore and composed through placeholders
- For dashboard rendering verification, remember authenticated dynamic dashboard/loyalty entries under `/components-list/<slug>` must follow the same component-driven auth rule as the live page. Use an authenticated session or Sitecore preview/editing skeleton for those checks; do not make authenticated component-list pages public just for convenience.
- If the real page is blank, confirm Sitecore placement before creating a new route or wrapper
- If dashboard state already exists, reuse the shared dashboard state/provider flow instead of creating a separate fetch path

## Sitecore preview and dynamic data rules (important)

- Live website behavior and Sitecore preview behavior are intentionally different for authenticated dynamic components.
- On the live website, including local `npm run dev`, authenticated/dashboard components must enforce RBAC and call the configured BFF/API path. In some environments that BFF/API path may still be mock-backed; the live page should still render the returned payload as the real UI. Do not bypass auth only because `NODE_ENV=development`, and do not silently fall back to skeletons when a live call fails.
- Live web skeletons are loading states only. After BFF/API data resolves, render the real component UI from that payload, even when the current environment is backed by mock endpoint data.
- In Sitecore preview/editing, authors do not have a real MH owner/staff session. Do not redirect preview/editing requests to MH login, and do not call real user-scoped BFF/API endpoints from preview just to make the canvas render.
- In Sitecore preview/editing, keep authored/static Sitecore fields visible. Only the dynamic BFF-owned regions should render shape-aware skeletons.
- Prefer skeletons that preserve the component layout: cards should look like cards, rows like rows, and forms like forms. Avoid replacing an entire dynamic component with only a generic "Loading..." line.
- Preview skeletons are not mock data. They should not imply real user values, balances, bookings, points, documents, or financial data.
- Static/public Sitecore-authored components that do not depend on user-scoped BFF/API data should render their authored UI in preview/editing. Use skeletons only for the regions whose values are owned by dynamic user-scoped data.
- Mutating controls in preview should be disabled, hidden, or no-op. Preview must not submit owner data, booking actions, wishlist mutations, financial requests, or profile edits.
- Any authenticated dynamic Sitecore component that waits for BFF/user-scoped data must include a Sitecore preview skeleton before it is considered movable or preview-safe.
- If preview skeletons suddenly disappear or a known-good page starts returning 500 with missing `.next/server/vendor-chunks/*` files, suspect stale Next dev cache before changing code. Stop `npm run dev`, remove `.next`, restart `npm run dev`, and hard refresh the Sitecore Pages iframe/browser.
- Keep component-driven auth/data behavior centralized through `src/lib/sitecore/component-behavior-registry.ts`, the Sitecore catch-all page shell, and shared state providers. Do not add component-specific preview/login bypasses scattered through renderings.
- `/components-list/*` is not an auth bypass for registered authenticated dynamic components. If a dashboard, point-conversion, or point-redemption rendering is registered for component-driven auth, its component-list page must require the same login/RBAC behavior as the live authored page. Static/public renderings can remain publicly visible in component-list.
- Dashboard and point-conversion components listed in the component behavior registry may move in Sitecore because the page shell detects them and hydrates the matching state.
- Point-redemption components currently support component-driven auth for registered partners/history surfaces, but live component-driven prefetch must wait until final BFF endpoint and URL contracts are confirmed.
- Booking/auth/password components remain route/flow locked unless their final route and external WebView contracts are explicitly confirmed.

## RBAC, component movement, and preview rules (important)

- Keep the RBAC layers separate:
  - route login requirements live in `src/lib/webview/route-auth-policy.ts`
  - role/page decisions live in `src/lib/rbac/access-matrix.ts`
  - action/API decisions live in `src/lib/rbac/feature-access.ts` and `src/lib/rbac/api-access.ts`
  - Sitecore component-driven auth/prefetch behavior lives in `src/lib/sitecore/component-behavior-registry.ts`
- Do not add a new route auth list, page matrix, or feature matrix inside individual components.
- `Login Pre-activated Owner` is out of scope for current RBAC work. Treat authenticated `owner` actors as owner role unless a new approved task explicitly reintroduces activation-state behavior.
- `/booking/**` and `/bookings/**` are production authenticated route-owned booking flows. They should remain in the route auth policy.
- `/booking2/**` is not a production RBAC contract. Do not add it back to production route auth or access matrix unless product reverses that decision.
- Experience detail and property detail are public route-level pages. Keep public page rendering available; guard user-specific mutations such as wishlist/favorite through feature/API policy.
- Dashboard components registered in `component-behavior-registry.ts` may move in Sitecore. The page shell should detect them, enforce dashboard auth in live mode, mount the correct provider/prefetch behavior, and render skeletons in preview.
- Point-conversion components registered in `component-behavior-registry.ts` may move in Sitecore when their context is safe. Detail pages must preserve explicit partner context such as `partnerId` or `id`.
- Point-redemption registered partners/history components can carry component auth, but do not add live prefetch until final BFF endpoints and production URLs are confirmed.
- Booking components are not freely movable by component name alone. Booking depends on route family, flow type, step, booking id, guest mode, invite token contract, and journey state.
- Login, activation, password, auth-code handoff, and social callback surfaces are route-owned and must stay on stable URLs because WCMP, Mobile App, Echo, email templates, and OAuth configuration deep link to them.
- Authenticated users who open the live `/login` page should be redirected away server-side: use a safe internal `callbackUrl` when present, otherwise the localized dashboard. Do not apply this redirect in Sitecore preview/editing, and never trust external or auth-entry callback URLs.
- When adding a new authenticated dynamic component:
  - decide whether it is route-owned, component-movable, or conditional
  - add/extend `component-behavior-registry.ts` only when component-driven movement is safe
  - add route-auth/access/action policy tests where the behavior is runtime-affecting
  - add a Sitecore preview skeleton that hides BFF-owned values, titles, labels, icons, images, and CTA copy
  - add or update related Storybook `PreviewSkeleton` stories for UI kit sections
  - update `docs/tickets/DEV-1921-user-permission-tracking.md` or the active ticket doc with decisions and follow-up questions
  - update the Confluence tracking page when RBAC/component movement/preview-skeleton status changes: `https://MHit.atlassian.net/wiki/spaces/CDP1/pages/1118273559/User+Permission+Tracking`

## UI kit first policy (important)

- Check the UI kit before implementing new UI
- Reuse an existing UI kit component when it already matches the design
- If a reusable component is missing, add it to the UI kit first before wiring it into a Sitecore rendering or page-level component
- Avoid one-off page-local components when the design is clearly shared or repeatable
- For static Sitecore-authored media such as banner, hero, card, or promo images/videos, do not add hardcoded/default fallback media in the UI kit or wrapper. Missing authored media should render no media, or an explicitly designed empty state only when product/design asks for one. This does not apply to dynamic loading skeletons or data-owned fallback behavior that is documented for a specific component.

## Local artifact guardrails (important)

- `output/` is a local verification artifact directory and should not be committed by default
- `.sitecore/*` is generated and should not be committed unless the change is intentional
- Before pushing a feature branch or marking a PR ready, follow `../docs/ai/local-verification.md` for targeted lint, `npm run type-check`, and build confidence checks.
- If `npm run build` or another command disrupts local dev, restore `npm run dev` on the same port before wrapping up UI work unless the user explicitly asks not to.
- Icon pipeline usage and API mapping rules live in `src/mh-web-core/ui-kit/src/assets/icons/README.md`; follow that doc for `iconId` vs `iconUrl`, generator commands, and file ownership.
- For MH UI work, prefer the generated icon library through `DynamicIcon` first.
- When rendering icons from API payloads, always resolve the API icon id through `DynamicIcon` first and pass the API icon URL as `url` fallback. This includes nested payloads like `icon: { id, url }`. If the id is missing or unknown, the URL must still render.
- Do not add third-party icon package imports in MH UI. Use `DynamicIcon`, generated icons, or existing local MH icons as explicit `fallback` when a registry match is missing.
- Before choosing an icon, check Storybook `Foundations/Icons/Library` or `src/mh-web-core/ui-kit/src/assets/icons/registry.generated.ts`.
- If no suitable generated icon exists, explicitly tell the user before falling back to any temporary alternative.
- When the user is working from Figma or asks to use MCP Figma, fetch the icon from Figma and add it to the icon pipeline instead of adding third-party icon imports.

## UI Kit Change Synchronization (important)

- Whenever updating a UI kit component under `src/mh-web-core/ui-kit/src/components/**`:
  - Update related Storybook files (`*.stories.tsx` / `*.stories.ts`) so stories reflect the latest API and behavior.
  - Check and update related dev playground routes under `src/app/[site]/[locale]/dev/**` when that component is used there.
  - If no related stories or dev pages exist, state that explicitly in your change summary.
- For these UI kit updates, run at minimum:
  - `npm run type-check`
  - Targeted lint on changed files

## Traveler Stories Rules (important)

- `Traveler Stories` center polygon image is per-story item and should map to `focusImage` first.
- Keep backward-compatible fallbacks for center image (`coverMediaFocused`, `centerImage`) when integrating legacy datasource payloads.
- Side polygon images must remain resilient when datasource image count is incomplete:
  - if only 1 or a few images are provided, duplicate/cycle them to fill all polygon slots.
  - if none are provided, use the component default fallback image.
- When changing Traveler Stories behavior, always sync all of the following together:
  - `src/components/MHTravelerStories/MHTravelerStories.tsx`
  - `src/mh-web-core/ui-kit/src/components/sections/TravelerStories/TravelerStories.tsx`
  - `src/mh-web-core/ui-kit/src/components/sections/TravelerStories/TravelerStories.stories.tsx`
  - `src/app/[site]/[locale]/dev/landing/LandingPlaygroundContent.tsx`

## Authoring model guardrails (important)

- Login and activation pages:
  - Inline editing in Experience Editor is allowed for label/text/logo/banner/basic links.
  - Repeater/provider configuration (for example social provider list and OAuth target configuration) should be edited through datasource items/panel fields, not on-canvas inline controls.
- Property Details pages:
  - Use one dynamic wrapper page pattern (`/properties/{property_id}`); do not create one static page per property.
  - Dynamic hotel content (banner/gallery/description/POI/map/owner stories/FAQ around location) is not inline-editable on page.
  - Dynamic content must be edited at source systems (Content Hub or designated CMS forms) and consumed via BFF.
- BFF is the cross-channel source of truth for dynamic payloads (Web, Mobile, WeChat).

## Code conventions (TypeScript + React)

- Prefer `type` for object/union shapes.
- Use named exports except App Router page/layout files.
- Avoid `any`; use `unknown` and narrow.
- Prefer server components unless client hooks/browser APIs are needed.
- Keep component and hook naming predictable:
  - components `PascalCase`
  - hooks `useCamelCase`

## Routing and middleware rules

- Multisite + locale routing is owned by `src/middleware.ts`.
- Custom auth-related routes (`login`, `social-callback`, `control-panel`, `forgot-password`, `reset-password`) are intentionally excluded from Sitecore rewrite middleware chain.
- Preserve matcher exclusions for `/api`, `/_next`, `/sitecore/api`, and `/-` media paths.

## Testing and verification expectations

Before commit on migration/runtime-affecting work:

- Run `npm run type-check`
- Run targeted lint (`npm run lint:migration`) for migration scope
- Run relevant verify scripts when touching sdk-api/ui-kit boundary
- Perform smoke checks for impacted routes (login/control-panel/content pages)

## Documentation and ticket tracking

Use `docs/tickets/` for change tracking.

- File naming:
  - `DEV-xxx-[context].md`
  - `NO-TICKET-[context].md` when no ticket
- Each ticket doc should include:
  - scope
  - technical decisions
  - file list
  - verification performed

## Migration status policy

- Current work may still reconcile from `mh-web-core/develop` until migration sign-off.
- After explicit cutover sign-off, DDSEA `rendering` becomes primary source and ad-hoc copy-sync should stop.
