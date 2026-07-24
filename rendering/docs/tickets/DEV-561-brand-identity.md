# DEV-561 Brand Identity

## Scope

Define brand identity tokens in Tailwind, including the brand color palette and size/spacing scale, fully aligned with `design-system.md` specifications.

## Technical Decisions

- **Source of Truth Alignment**: Updated `design-tokens.css` with missing brand core aliases (`--colors-base-brand`, `--colors-slate`, `--colors-misty`), secondary aliases (`--colors-linen`, `--colors-sand`, `--colors-brass`), and sky accent aliases (`--colors-lagoon`) to fully match the specification.
- **Tailwind CSS v4 Integration**: Added modern Tailwind CSS mappings in `tailwind-theme.css` under the `@theme` directive, exposing CSS variables as direct utility classes (e.g. `--color-base-brand`, `--color-slate`, `--color-misty`, `--color-sky-*`, `--color-lagoon`, etc.).
- **Backwards Compatibility**: Updated `tailwind.config.js` `theme.extend` configuration with the complete custom brand colors, spacing scales, and typography font-families mapped to their respective CSS variables for complete IDE autocomplete and utility alignment across both v3 and v4 environments.

## File List

- `rendering/src/mh-web-core/ui-kit/src/themes/design-tokens.css` (Updated)
- `rendering/src/mh-web-core/ui-kit/src/themes/tailwind-theme.css` (Updated)
- `rendering/tailwind.config.js` (Updated)
- `rendering/docs/tickets/DEV-561-brandy-identity.md` (Created)

## Verification Performed

- **TypeScript Compilation Check**: Ran `npm run type-check` (Passed cleanly, exit code 0).
- **Targeted Linter Validation**: Ran `npm run lint:migration` (Passed cleanly with 0 errors).
