# Conventions Spec

## General coding conventions

- Use TypeScript strict mode patterns.
- Prefer `type` for object/unions; use `interface` when extension/merging is required.
- Prefer named exports for reusable modules.
- Keep page/layout files in Next App Router default-exported as framework entry points.
- Avoid `any`; use `unknown` and explicit narrowing.

## React conventions

- Default to server components.
- Add `"use client"` only when using client-only hooks, browser APIs, or interactive event handlers.
- Keep component props explicit and typed.
- Keep large UI components split into focused subcomponents where practical.

## Styling conventions

- Tailwind utility-first styling is the default.
- Use `cn()`/merge helpers for conditional classes.
- Prefer semantic utility intent over hardcoded ad-hoc one-off styles when possible.
- Keep responsive behavior explicit in classnames for migration parity work.

## UI-kit boundary conventions

- `ui-kit` should avoid direct backend request orchestration.
- API logic should live in `sdk-api` adapters and be injected/wrapped as needed.
- Transitional compatibility wrappers under `ui-kit/src/api/*` are allowed, but should remain thin.

## Routing conventions

- Multisite and locale route shape is `/{site}/{locale}/...`.
- Auth and control-panel routes must remain compatible with middleware skip rules.
- Keep callback and redirect URLs site/locale aware.

## Sitecore wrapper conventions

- Wrapper components under `src/components/*` should preserve Sitecore field contracts.
- Avoid changing datasource field names without coordinated CMS schema updates.
- For sensitive components (for example FeatureContent), prefer layout-safe/responsive-only edits when requested by CMS team.

## Inline editing boundary conventions

- Inline editing should be used for static labels/text/link assets where authors benefit from on-canvas editing.
- Repeater/provider configuration that drives auth or dynamic data mapping should prefer datasource/panel editing over canvas inline.
- For dynamic pages (for example Property Details), keep dynamic content non-inline and managed in source systems consumed by BFF.

## Logging conventions

- Avoid permanent `console.log` in runtime flows.
- Use structured `console.warn` or `console.error` only when needed for recoverable/failing states.

## Documentation conventions

- Put specs in `docs/specs/*`.
- Put implementation/change logs in `docs/tickets/*`.
- Ticket docs use `DEV-xxx-*` or `NO-TICKET-*` naming.
