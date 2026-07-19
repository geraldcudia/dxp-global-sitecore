# Sitecore Component Wrapper

Use this pattern for Sitecore rendering wrappers, especially dashboard renderings.

## Location

Real Sitecore renderings usually live in:

- `rendering/src/components/*`

Dashboard examples:

- `rendering/src/components/MHDashboard/MHDashboardSettings.tsx`
- `rendering/src/components/MHDashboard/MHDashboardWishlist.tsx`
- `rendering/src/components/MHDashboard/MHDashboardInbox.tsx`
- `rendering/src/components/MHDashboard/MHDashboardFinancials.tsx`

## Wrapper Responsibilities

The wrapper should usually do only these things:

1. Read Sitecore fields
2. Normalize field shapes
3. Resolve the component id
4. Render the real UI component

Avoid putting large page layout logic directly inside the Sitecore wrapper when there is a page-specific dashboard component available.

## Component Id Convention

Dashboard wrappers should support these field names:

- `ComponentId`
- `Component-Id`
- `componentId`

Preferred rendering shape:

```tsx
<section id={componentId} data-component-id={componentId}>
  <RealDashboardComponent />
</section>
```

## Field Normalization

Sitecore string fields may arrive as:

- a raw string
- `{ value?: string }`
- SDK field shapes such as `Field<string>`

Normalize these before use and trim empty strings.

## Mapping Reminder

Before assuming a rendering is unavailable, check that it appears in:

- `rendering/.sitecore/component-map.ts`
- `rendering/.sitecore/component-map.client.ts`

If the rendering is mapped and works in `components-list`, the remaining issue is often Sitecore page placement rather than missing code.

