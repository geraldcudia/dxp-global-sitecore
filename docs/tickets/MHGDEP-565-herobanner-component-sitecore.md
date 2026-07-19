# MHGDEP-565 - Hero Banner Component Sitecore

## Scope

- Integrate the standard `Hero` banner component with Sitecore.
- Deprecate/refactor the legacy `MHHeroBanner` implementation, shifting focus to `rendering/src/components/hero-banner/HeroBanner.tsx`.
- Support multiple call-to-actions by transitioning fields from a single `RedirectionLink` to distinct `PrimaryCTA` and `SecondaryCTA` link fields.
- Support responsive layout configurations and spacing using Sitecore Rendering Parameters (`ContainerHeight`, `ContainerWidth`, `ContainerAlignment`, and `CSSStyles`), passing these to the UI Kit `Hero` component via dynamic Tailwind classes.
- Handle different media configurations (Image, GIF, Video) with full autoplay, loop, mute, and controls setting support for video sources.
- Clean up the JSS component map to unmap `MHHeroBanner` and replace it with `HeroBanner` as the standardized Sitecore rendering component.
- Serialize required Sitecore templates, renderings, media assets, test pages, and presentation configuration.
- Fix Next.js production build output by enabling standalone builds, resolving rendering host startup failures.

## Technical Decisions

- **Consolidation**: Deleted the old, redundant `MHHeroBanner.tsx` component and fully ported its behavior into the new `rendering/src/components/hero-banner/HeroBanner.tsx` component.
- **Component Map Clean Up**: Modified `rendering/.sitecore/component-map.ts` to unmap `MHHeroBanner` and map `HeroBanner` correctly.
- **Content Sanitization**: Sanitized the RichText field `SubTitle` by utilizing a robust `toPlainText()` helper to extract only plain text, fitting the UI Kit requirements.
- **Dynamic CSS Classes**: Supported dynamic layout settings by parsing `ContainerHeight`, `ContainerWidth`, `ContainerAlignment`, and `CSSStyles` parameters from `rendering.params` and mapping them dynamically into the component's `className` prop.
- **Serialization & Helix Alignment**: Configured and serialized all new templates, rendering definition items, alignment/height/width enums, and test landing page configurations. Registered files in the `Project.MH.Header.ComponentPages.module.json` module.
- **Standalone Build Support**: Configured `output: 'standalone'` inside `rendering/next.config.ts` to allow Next.js to compile self-contained standalone production server builds. This resolves startup and runtime dependency issues for both container environments (e.g., AliCloud, Azure Container Apps) and XM Cloud hosting configurations.
- **Robust Standalone Path Resolution**: Updated `rendering/scripts/start-next.mjs` to support nested standalone paths like `standalone/rendering/server.js`. This is necessary because Next.js workspace root tracing can nest output files depending on the execution folder context.
- **Cross-Platform Verification Compatibility**: Added `shell: process.platform === "win32"` to spawn calls inside `rendering/scripts/verify-xmcloud-start.mjs` to ensure the local verification script can run seamlessly on both Windows development machines and Linux build/CI systems without throwing `spawn EINVAL` errors.

## File List

### Front-end (Rendering Host)
- `rendering/.sitecore/component-map.ts`
- `rendering/src/components/MHHeroBanner/MHHeroBanner.tsx` *(deleted)*
- `rendering/src/components/hero-banner/HeroBanner.tsx`
- `rendering/next.config.ts`
- `rendering/scripts/start-next.mjs`
- `rendering/scripts/verify-xmcloud-start.mjs`

### Sitecore Serialization & Module Config
- `authoring/Project.MH.Header.ComponentPages.module.json`
- `authoring/items/templatesBanners/Banners/HeroBanner.yml`
- `authoring/items/templatesBanners/Banners/HeroBanner Folder.yml`
- `authoring/items/templatesBanners/Banners/HeroBanner Folder/__Standard Values.yml`
- `authoring/items/templatesBanners/Banners/HeroBanner/HeroBanner/Content/PrimaryCTA.yml`
- `authoring/items/templatesBanners/Banners/HeroBanner/HeroBanner/Content/SecondaryCTA.yml`
- `authoring/items/templatesBanners/Banners/HeroBanner/Media Configuration/MediaType.yml`
- `authoring/items/renderingsContent/Content/Hero Banner.yml`
- `authoring/items/renderingsGlobal/Global/Enums/Container/Alignment.yml`
- `authoring/items/renderingsGlobal/Global/Enums/Container/Alignment/Center.yml`
- `authoring/items/renderingsGlobal/Global/Enums/Container/Alignment/Left.yml`
- `authoring/items/renderingsGlobal/Global/Enums/Container/Alignment/Right.yml`
- `authoring/items/renderingsGlobal/Global/Enums/Container/Height.yml`
- `authoring/items/renderingsGlobal/Global/Enums/Container/Width.yml`
- `authoring/items/settingsGlobal/Global/Enums/Media Type.yml`
- `authoring/items/mediaHeroBanner/14306408_1920_1080_24fps.yml`
- `authoring/items/pagesHeroBanner/HeroBanner.yml`
- `authoring/items/pagesHeroBanner/HeroBanner/Data/HeroBanner 1.yml`
- `authoring/items/presentationHeroBanner/Page Content.yml`

## Verification Performed

- `npm run build` (Verified that Next.js successfully compiles and outputs `.next/standalone` folder, and standalone assets preparation executes successfully)
- `npm run type-check` (Completed with no TypeScript errors)
- `npm run lint` (ESLint run completed with 0 errors)
- `npm run agent:verify` (Full verification suite passed successfully):
  - Documentation validation passed
  - Architectural verification passed
  - Component behavior registry verification passed
  - Route auth policy tests passed (16 tests, 0 failures)
  - Auth context and default claims mapping tests passed (9 tests, 0 failures)
