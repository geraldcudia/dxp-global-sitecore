# DEV-531 Integrate Header Sitecore Component to Use React Header Component

## Scope
- Refactor the Sitecore Header component at `rendering/src/components/header/Header.tsx` to render the React `<HeaderUIKit />` component from `rendering/src/mh-web-core/ui-kit/src/components/layout/Header.tsx`.
- Safely map Sitecore fields (datasource) and params to UI Kit props. Don't change header-types, instead, change the type on headeruikit if necessary to match fields. If data is not available (for example like theme, fallback to default)
- Map Language selection, Support link, Currency selection, and Navigation Menu Items.
- Just use whatever is available in header component, no need to pull user context of whatever.
- Keep experience editor support (editing mode) fully functional.

## Implementation Details
- Component file edited: `rendering/src/components/header/Header.tsx`
- Replaced custom HTML layout in the Sitecore component with `<Header>` from `rendering/src/mh-web-core/ui-kit/src/components/layout/Header.tsx`.
- Map size parameters and CSS custom styles cleanly.
