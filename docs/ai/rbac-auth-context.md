# RBAC And Auth Context

Use this doc when working on MH role-based access control, staff impersonation permissions, page guards, component-driven auth/data handoff, or feature-level submit/read-only behavior.

## Mental Model

RBAC is split into two layers:

1. Route/API policy decides whether a page or proxy request is allowed.
2. Client hooks help components render the correct read-only, disabled, or hidden UI state.

Do not duplicate route patterns inside components. Keep route/page/API decisions centralized and let components consume viewer capabilities.

## Source Files

- Route/page matrix: `rendering/src/lib/rbac/access-matrix.ts`
- DAB proxy mutation guard: `rendering/src/lib/rbac/api-access.ts`
- Web auth-required route matching: `rendering/src/lib/webview/route-auth-policy.ts`
- Web auth-required route matching test: `rendering/src/lib/webview/route-auth-policy.test.ts`
- Auth context parsing and permission helpers: `rendering/src/MH-web-core/sdk-next/src/auth-context.ts`
- Client hooks: `rendering/src/MH-web-core/sdk-next/src/auth-context.client.tsx`
- Provider wiring: `rendering/src/MH-web-core/sdk-next/src/provider.tsx`
- Feature/action policy: `rendering/src/lib/rbac/feature-access.ts`
- Feature/action hook: `rendering/src/lib/rbac/use-feature-access.ts`
- Component behavior registry: `rendering/src/lib/sitecore/component-behavior-registry.ts`
- Registry verification: `rendering/scripts/verify-component-behavior-registry.mjs`

## What To Change

To change which role can open a page:

- Update `rendering/src/lib/rbac/access-matrix.ts`.
- Add or adjust `ACCESS_RULES` patterns.
- Keep WebView/mobile auth-required matching in `route-auth-policy.ts` if the route needs auth resolution outside normal page rendering.
- Use `**` for zero-or-more path segments and `*` for a single path segment. Internal `**` patterns such as `/booking/**/guest/**` must stay covered by `route-auth-policy.test.ts` because invalid route regexes can produce production-only 500s.

To block or allow a proxied transactional API call:

- Update `rendering/src/lib/rbac/api-access.ts`.
- Reuse `resolveFeatureAccessDecision()` from `feature-access.ts` for submit actions so API guards and UI controls share the same decision.

To let Sitecore authors move authenticated components:

- Put component-driven auth/data behavior in `component-behavior-registry.ts`.
- Dashboard component rules can be runtime-enabled when component name alone maps safely to one dashboard policy and known API prefetch paths.
- Point conversion component rules can be runtime-enabled for the points conversion landing, partners, detail, and history surfaces. Live pages require auth and prefetch the real BFF data; Sitecore preview must render skeletons and must not call user-specific BFF data.
- Booking component rules must stay metadata-only unless route, query, datasource, or app state provides a constrained flow context.
- Do not infer booking auth/data from component name alone.
- Do not let authors configure arbitrary auth policy names or API paths through free-form fields.

To disable, hide, or render read-only component controls:

- Prefer `useMHFeatureAccess()` from `src/lib/rbac/use-feature-access` for transactional actions such as booking submit or point conversion submit.
- Use `useMHViewerAccess()` from `@mhadm/sdk-next/client` for broad viewer state that is not a named action.
- Do not parse JWTs inside components.
- Do not re-create route matrices in UI components.

Use `useMHAuthContext()` only when a component needs raw context such as `actorType`, `ownerState`, `ownerId`, or `staff.permission`.

To add a new transactional action:

- Add the action name to `FeatureAccessAction` in `feature-access.ts`.
- Add an explicit entry to `FEATURE_ACCESS_POLICIES`.
- Set `allowActivatedOwner` and `allowStaffBookingPermission` there instead of checking permission keys in low-level components.
- Wire components through `useMHFeatureAccess("<action>")`.

## Hooks

`useMHAuthContext()` returns the raw normalized context:

```tsx
import { useMHAuthContext } from "@mhadm/sdk-next/client";

const authContext = useMHAuthContext();

if (authContext.actorType === "staff") {
  // staff impersonation-specific UI
}
```

`useMHViewerAccess()` returns common booleans for UI decisions:

```tsx
import { useMHViewerAccess } from "@mhadm/sdk-next/client";

const viewerAccess = useMHViewerAccess();

const canSubmit = viewerAccess.canBookOnBehalf;
```

For named transactional actions, prefer `useMHFeatureAccess()`:

```tsx
import { useMHFeatureAccess } from "src/lib/rbac/use-feature-access";

const submitAccess = useMHFeatureAccess("point-conversion-submit");

<SubmitButton disabled={!submitAccess.allowed} />;
```

The hook returns `allowed`, `status`, `code`, `reason`, and `message`, so components can share the same denial reason as API guards.

The action policy must be explicit in `feature-access.ts`:

```ts
const FEATURE_ACCESS_POLICIES = {
  "point-conversion-submit": {
    label: "Point conversion",
    allowActivatedOwner: true,
    allowStaffBookingPermission: true,
  },
};
```

Current viewer access fields include:

- `isAuthenticated`
- `isOwner`
- `isStaffImpersonating`
- `isGuest`
- `isPreActivatedOwner`
- `isActivatedOwner`
- `canViewOwnerData`
- `canBookOnBehalf`

## Current Rule Semantics

- Activated owners have full access to authenticated owner journeys.
- Owner activation-state-specific behavior is out of scope for the current DEV-1921 permission pass; do not add separate owner activation-state role columns unless product reopens that scope.
- Staff impersonation can be read-only or full depending on staff permission payload.
- Read-only staff can view allowed owner pages where the matrix returns `readonly`.
- Staff submit actions require booking permission, not just viewer permission.
- Guest contexts are blocked from owner-specific authenticated areas unless explicitly allowed later.
- `/booking/**` and `/bookings/**` are production booking route-owned flows and must stay auth-required. `/booking2/**` is not a production route and must not be used as a production RBAC contract.
- Property and experience detail pages are public route-level pages per the User Permission matrix. Protect owner-specific actions inside them, such as wishlist mutations, with feature/API policies instead of making the whole detail page private.
- Point conversion landing, detail, and history routes are auth-required. The same auth/data behavior is also component-driven for `MHDashboardPointsLandingBanner`, `MHDashboardPartnersPointsConversion`, `MHDashboardPointsConversion`, and `MHDashboardPointsConversionHistory` when moved in Sitecore. Submit uses the `point-conversion-submit` feature policy and `/v1/point-conversion/partners/{partnerId}` API guard; history is a read-only authenticated points surface.
- Login/auth/password/auth-code routes are stable external entry points for WCMP, Mobile App, Echo, email, and OAuth flows. Keep them route-owned. Authenticated users opening the live `/login` route should redirect to a safe internal `callbackUrl` or the localized dashboard, while Sitecore preview/editing must still render the authored login page.
- Sitecore preview for dynamic authenticated components should show shape-aware skeletons, not real user data and not hard-coded BFF labels/icons.

## Example Pattern

Route-level:

```ts
const decision = resolveWebAccessDecision({
  pathname,
  authContext,
});

if (!decision.allowed) {
  // redirect or return 403
}
```

Feature-level:

```tsx
const submitAccess = useMHFeatureAccess("point-conversion-submit");

<SubmitButton disabled={!submitAccess.allowed} />;
```

## Verification

For RBAC/auth-context work, run from `rendering/`:

```bash
npm run type-check
npm run agent:verify:auth
```

Also run targeted ESLint on touched files. If a UI kit component API changes, update the related Storybook file.

`agent:verify:auth` includes route-auth wildcard tests. For quick local coverage after editing only `route-auth-policy.ts`, run:

```bash
npm run agent:verify:route-auth
```

## Related References

- `docs/ai/auth-code-handoff.md`
- Confluence: MH Web Login with Auth Code
- Confluence: User Permission
- Confluence: Login code API - interoperability
- Ticket notes: `rendering/docs/tickets/DEV-1921-rbac-impersonate-support.md`
