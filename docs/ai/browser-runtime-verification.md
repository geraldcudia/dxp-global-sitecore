# Browser Runtime Verification

Use this playbook when a change affects visible UI, route behavior, hydration, or Sitecore rendering placement.

## Preferred Loop

Run from `rendering/`:

```bash
npm run dev
```

Then verify in this order:

1. `/components-list/<component-slug>`
2. the real Sitecore page route
3. related dev playground or Storybook route, when one exists

This order separates code/rendering defects from Sitecore placement or datasource issues.

## What To Check

For each impacted viewport, check:

- page renders without a blank screen
- no hydration/runtime errors in browser console
- no obvious layout overlap or clipped text
- critical images/icons load
- interactive controls still respond
- loading, empty, and error states remain usable

Recommended viewport set:

- mobile: `390x844`
- tablet: `768x1024`
- desktop: `1440x900`

## Evidence

Store temporary screenshots, logs, or traces under `output/`.

Do not commit `output/` by default. If evidence must be attached to a ticket or PR, state that explicitly in the ticket doc.

## Failure Triage

If `/components-list/<component-slug>` works but the real page does not, check:

- the rendering is placed on the Sitecore page
- the datasource item exists and has expected fields
- the page route is not using an older component setup
- middleware did not rewrite or skip the route unexpectedly

If both fail, start with code-level checks:

- `npm run type-check`
- targeted ESLint for touched files
- component wrapper datasource guards
- UI kit props and story data shape

## Automation Direction

Prefer browser automation for repeated flows such as login, dashboard, and component regressions. Automated checks should still write temporary artifacts to `output/` and should not require committing generated screenshots.
