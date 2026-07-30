# MHGDEP-1077: Resolve Build and Serialization Issues

## Summary / Scope

- **Ticket Link:** `https://minorgroup.atlassian.net/browse/MHGDEP-1077`
- **Figma Link:** `N/A`

### Core Objectives

- **Package Manager Alignment:** Explicitly specify the package manager and engine constraints in the frontend application package file to enforce deterministic, repeatable dependencies during cloud deployments and headless CI agent execution.
- **Serialization Cleanliness:** Prune obsolete and non-existent Global feature-level configurations (settings, renderings, templates, and branch definitions) from Helix serialization configurations to prevent validation crashes during automated build-step item syncing.
- **Initialization State Delivery:** Track and store initialization serialized item assets necessary for fresh content syncing and database schema preparation on remote XM Cloud environments.

---

## Technical Details & Architecture

### Package Resolution & Build Engines
To prevent continuous integration platforms and XM Cloud deploy agents from falling back to default or incompatible package resolution schemas (e.g., using generic `npm install` when a `pnpm` lockfile is supplied), the frontend host's main configuration was updated with strict environment hints:
- **`packageManager` Field:** Instructs the runtime environment and compiler runners to utilize `pnpm` at version `9.11.0` verbatim.
- **`engines` Block:** Asserts that the runtime environment must utilize Node.js version `>=22.0.0` and `pnpm` version `>=9.11.0`, keeping dependencies and modern compilation syntax aligned with local development environments.

### Serialization Pruning
The module sync structure defined in `Foundation.MH.Base.module.json` previously referenced several wildcard or specific items under `/sitecore/.../Feature/Global/`. These entries caused synchronization mismatches and deployment failures during head-to-head serialization checks since global entities are handled through separate baseline modules or do not exist in the target layout schema. Removing these references restores build-step item validation compliance.

### Authentication & Preview Behaviour

- **Preview Support:** `N/A` (No front-end rendering components were added or modified in this build-fix ticket.)
- **Route / RBAC Policy:** `N/A` (No authorization route modifications or RBAC access changes are applicable.)

---

## Component Implementation & File Changes

### 📂 Modified Workspace Files

- **Frontend Rendering Host Configuration**
  - `rendering/package.json` (Modified): Added `"packageManager": "pnpm@9.11.0"` and `"engines": { "node": ">=22.0.0", "pnpm": ">=9.11.0" }`. Forces deterministic package manager resolution and prevents compiler incompatibilities in cloud build runners.

- **Sitecore Serialization and Platform Configuration**
  - `src/foundation/MH.Base/Foundation.MH.Base.module.json` (Modified): Removed redundant or non-existent "Global" configurations from the serialization schema:
    - `/sitecore/system/Settings/Feature/Global`
    - `/sitecore/layout/Renderings/Feature/Global`
    - `/sitecore/templates/Feature/Global`
    - `/sitecore/templates/Branches/Feature/Global`
  - `items.master.items.master.xmcloudinit.dat` (Added): Placed baseline serialized sync data for database initialization during cloud-based platform deployment.

---

## Verification & Testing

### 🧪 Local Quality Checklist

- [x] **Type Check:** Verified Next.js compilation runs successfully (`npm run type-check` compiles with 0 errors).
- [x] **Lint Validation:** Verified linting passes cleanly (`npm run lint` and `npm run lint:migration` with 0 errors).
- [x] **Architectural Verification:** Ran and validated architecture rules (`npm run agent:verify` passed successfully with 0 failures).
- [x] **Visual / Storybook Validation:** `N/A` (This was a build-fixing ticket with no visual/rendering component changes.)

### 📝 Validation Results / Evidence

The workspace quality and verification suite were executed via `npm run agent:verify` under the `rendering/` environment, with all items passing without errors:

```bash
> mh-global-website-sitecore@1.0.0 agent:verify
> npm-run-all --serial agent:verify:docs agent:verify:architecture agent:verify:component-behavior agent:verify:route-auth agent:verify:auth-context type-check lint:migration

> mh-global-website-sitecore@1.0.0 agent:verify:docs
> node scripts/verify-agent-docs.mjs
Agent docs verification passed.

> mh-global-website-sitecore@1.0.0 agent:verify:architecture
> node scripts/verify-agent-architecture.mjs
Agent architecture verification passed.

> mh-global-website-sitecore@1.0.0 agent:verify:component-behavior
> node scripts/verify-component-behavior-registry.mjs
Component behavior registry verification passed.

> mh-global-website-sitecore@1.0.0 agent:verify:route-auth
> tsx --test "src/lib/webview/*.test.ts"
▶ webview auth resolve
  ✔ trusts the CN acceleration dev host for cross-host WCMP auth resolution (1.358ms)
  ✔ trusts the CN .com.cn processing dev host for auth resolution (0.8245ms)
✔ webview auth resolve (3.0733ms)
▶ login redirect policy
  ✔ detects only the Sitecore login page route (1.0333ms)
  ✔ allows internal page callback URLs (0.5344ms)
  ✔ rejects external and protocol-relative callback URLs (0.156ms)
  ✔ rejects auth-entry callback URLs to avoid redirect loops (0.1999ms)
  ✔ rejects internal non-page callback URLs (0.1237ms)
  ✔ falls back to the localized dashboard (0.194ms)
✔ login redirect policy (3.6003ms)
▶ route auth policy
  ✔ normalizes site and locale route prefixes (1.1086ms)
  ✔ matches trailing double-star route patterns (0.387ms)
  ✔ matches internal double-star route patterns without invalid regex (0.3072ms)
  ✔ keeps booking and dashboard routes auth-required (0.449ms)
  ✔ does not treat legacy booking2 routes as production auth contracts (0.9573ms)
  ✔ keeps public detail pages public at route level (0.3096ms)
  ✔ keeps point conversion landing, detail, and history auth-required (0.4193ms)
  ✔ keeps point redemption landing, detail, payment, and history auth-required (0.39ms)
✔ route auth policy (5.7123ms)
ℹ tests 16
ℹ suites 3
ℹ pass 16
ℹ fail 0

> mh-global-website-sitecore@1.0.0 agent:verify:auth-context
> tsx --test "src/mh-web-core/sdk-next/src/auth-context.test.ts" "src/mh-web-core/sdk-next/src/default-auth.test.ts"
✔ maps agent viewer claims to readonly staff context (0.9418ms)
✔ maps agent booking claims to booking-capable staff context (0.1495ms)
✔ maps agent skip-BTA waive role to waive-penalty booking capability (0.1071ms)
✔ maps owner tier claims into auth context (0.1444ms)
✔ normalizes existing session owner tier into auth context (0.1438ms)
✔ resolves owner tier display label from normalized tier fields (0.352ms)
✔ auth route handlers use the request host when AUTH_URL is fixed elsewhere (17.7486ms)
✔ auth route handlers prefer forwarded host when Azure request URL is internal (4.1355ms)
✔ auth route handlers fall back to AUTH_URL when all request hosts are internal (2.6286ms)
ℹ tests 9
ℹ suites 0
ℹ pass 9
ℹ fail 0

> mh-global-website-sitecore@1.0.0 type-check
> tsc --noEmit --incremental false

> mh-global-website-sitecore@1.0.0 lint:migration
> eslint "src/middleware.ts" "src/mh-web-core/sdk-next/src/**/*.{ts,tsx}" "src/mh-web-core/sdk-next/src/**/*.{ts,tsx}"
```
