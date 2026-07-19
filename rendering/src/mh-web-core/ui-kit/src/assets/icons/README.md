# Icons

This folder contains the MH design-system icon pipeline for web.

Use this doc for implementation details that should stay close to the code:

- how to render a design-system icon by id
- when API payloads should use `iconId` versus `iconUrl`
- how the generation pipeline works
- which files are source versus generated

## Runtime Usage

Use `DynamicIcon` when the icon is part of the embedded design-system library.

```tsx
import { DynamicIcon } from "@/mh-web-core/ui-kit";

<DynamicIcon name="info-square" className="size-5 text-current" aria-hidden />;
```

`DynamicIcon` accepts any normal SVG props plus:

- `name`: generated icon id
- `url`: optional remote image URL rendered when the id is missing or unknown
- `fallback`: optional React node rendered when the id is missing

If the icon id is missing or unknown, `DynamicIcon` returns the provided `url` image first, then the provided `fallback`. If neither is provided, it returns `null`.

## AI Agent Policy

For MH implementation work, `DynamicIcon` is the default and preferred icon path.

- Check the generated icon library first before reaching for any other icon source.
- Do not add third-party icon package imports in MH UI. Use `DynamicIcon`, generated icons, or existing local MH icons as explicit fallback when a registry match is missing.
- Use Storybook `Foundations/Icons/Library` or `registry.generated.ts` to discover valid icon ids before adding or selecting an icon.
- If no suitable generated icon exists, tell the user explicitly before using any temporary fallback.
- If the task is driven by Figma and the user is using MCP Figma, fetch the icon from Figma and add it to the icon pipeline instead of adding third-party icon imports.

## API Contract

API icons may arrive as flattened fields or as a nested icon object. Frontend code should normalize both shapes to `iconId` and `iconUrl` before rendering.

```ts
type ApiIconPayload = {
  icon?: {
    id?: string | null;
    url?: string | null;
  } | null;
  iconId?: string | null;
  iconUrl?: string | null;
};
```

Render API icons through `DynamicIcon` by resolving the id first and passing the URL as the fallback source:

```tsx
<DynamicIcon
  name={item.iconId ?? item.icon?.id}
  url={item.iconUrl ?? item.icon?.url}
  aria-hidden
  className="size-5 object-contain"
/>
```

This fallback is mandatory for API-driven icons. If the API icon id is missing from `registry.generated.ts` or is not provided, the API icon URL must still render. Do not drop the URL while mapping API data into UI-kit props.

Use `iconId` for design-system icons that are packaged with frontend code.

```ts
type DesignSystemIconPayload = {
  iconId?: string | null;
};
```

Render it with `DynamicIcon`:

```tsx
<DynamicIcon
  name={item.iconId}
  url={item.iconUrl}
  fallback={null}
  aria-hidden
/>
```

Use `iconUrl` for content-managed icons that come from Content Hub or another remote asset source.

```ts
type ContentIconPayload = {
  iconUrl?: string | null;
};
```

Render it through `DynamicIcon` when the API can provide either a generated icon id or a remote URL:

```tsx
<DynamicIcon
  name={item.iconId}
  url={item.iconUrl}
  aria-hidden
  className="size-5 object-contain"
/>
```

Rule of thumb:

- `iconId` = frontend-owned design-system SVG
- `iconUrl` = CMS or Content Hub asset URL

Do not treat `iconUrl` as a generated icon id. Pass it as `url` so `DynamicIcon` can render it only when the generated icon id is missing or unknown.

## Icon Id Format

Generated icon ids are normalized to kebab-case from the raw SVG filename.

Examples:

- `info-square.svg` -> `info-square`
- `InfoSquare.svg` -> `info-square`
- `arrow-right.svg` -> `arrow-right`

When the same base filename exists in more than one category, the generated public id is prefixed with the category to keep it unique.

Example:

- `users/user-circle.svg` -> `user-circle` when unique
- duplicate `user-circle.svg` in another category would become `<category>-user-circle`

To inspect valid ids:

- Storybook: `Foundations/Icons/Library`
- Code: `registry.generated.ts`

## Pipeline Commands

Run these commands from `rendering/`:

```bash
npm run icons:sync
npm run icons:generate
npm run icons:refresh
```

Command behavior:

- `icons:sync`: copies raw SVGs from the configured source directory into `raw/`
- `icons:generate`: rebuilds React components and the registry from `raw/`
- `icons:refresh`: runs sync and generate together

By default, the sync source is `~/Downloads`.

Override it with:

```bash
MH_ICON_SOURCE_DIR=/absolute/path/to/icons npm run icons:sync
```

## File Ownership

Files in this folder have different ownership rules:

- `raw/`: checked-in source SVG files grouped by category
- `generated/`: generated React components, do not edit by hand
- `registry.generated.ts`: generated registry and metadata, do not edit by hand
- `DynamicIcon.tsx`: hand-authored runtime lookup wrapper
- `icons.stories.tsx`: Storybook browser for validation and discovery

## Category Rules

Keep raw SVGs grouped under the configured category folders in `raw/`.

Current categories are defined in `scripts/icon-pipeline.config.mjs`.

Do not create ad-hoc folder names in `raw/` without updating the pipeline config first.

## Safe Workflow

When adding or updating icons:

1. Put SVG files into the correct category under `raw/`, or sync them from the source library.
2. Run `npm run icons:generate` or `npm run icons:refresh`.
3. Check Storybook `Foundations/Icons/Library`.
4. Use the generated id through `DynamicIcon` in FE code.
5. If the icon came from Figma, keep the Figma-aligned SVG in the pipeline instead of swapping to a third-party fallback.

Do not manually edit generated components or the generated registry, because those files will be replaced on the next generation run.
