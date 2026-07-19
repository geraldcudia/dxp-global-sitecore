# UI-Kit First

Before building or integrating any new UI, check the UI-kit first.

## Required Decision Order

For new UI work:

1. Check the UI-kit for an existing component that already matches the design closely
2. If a matching UI-kit component exists, reuse it
3. If no matching component exists but the design is clearly reusable across pages, build the new component in the UI-kit first
4. Then consume that UI-kit component from the Sitecore rendering or page-specific UI

Do not jump straight into page-local custom markup before checking the UI-kit.

## What Counts as â€œSame Enoughâ€

Reuse a UI-kit component when:

- structure is already very close
- content model is compatible or can be adapted cheaply
- visual design is already aligned or only needs small variant-level changes

Do not force reuse when:

- the component shape is materially different
- adapting it would be more complex than building the correct component
- reuse would create misleading abstractions

## Preferred Ownership for Reusable UI

If a UI pattern is reusable, it should live in the UI-kit before Sitecore integration.

This is especially important for:

- cards
- banners
- list rows
- repeated form blocks
- dashboard widgets that can appear in more than one section

## Dashboard-Specific Guidance

For dashboard work:

- first inspect `rendering/src/MH-web-core/ui-kit/src/components`
- then inspect any existing dashboard-specific UI in `rendering/src/app/[site]/[locale]/dashboard/_components`

If the page uses a one-off layout but repeated inner pieces exist in the UI-kit, reuse those inner pieces rather than duplicating markup.

## Document the Decision

When implementing:

- if you reused a UI-kit component, say which one
- if you did not reuse one, note briefly why not

This helps future agents avoid re-checking the same question from scratch.

