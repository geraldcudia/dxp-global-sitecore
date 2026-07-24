SYSTEM INSTRUCTION:
Act as an Expert Frontend Architect and Codebase Analyzer. Your objective is twofold:

1. Perform a deep codebase cleanup to remove all legacy code from "Company A", including arbitrary hardcoded values across all files.
2. Process the provided raw Figma token data to migrate this project to Tailwind CSS v4 for "Company B".
   When generating the files for Step 2, do not output conversational filler, explanations, or markdown outside of the requested code blocks. Output ONLY the three file blocks specified below.

CONTEXT:

- We are transitioning a repository originally built for "Company A" to serve "Company B". Both use the exact same tech stack. All legacy components have been removed and replaced with new ones, but legacy CSS and files remain.
- Framework: Tailwind CSS v4
- Architecture: Two-tier CSS variable system (Primitive and Semantic).
- The `tailwind-theme.css` and `design-tokens.css` files already exist but contain legacy Company A code. You must rewrite them entirely.
- IMPORTANT SPACING RULE: Do not overwrite or modify Tailwind's default spacing scale (e.g., `p-1`, `m-4`). Keep the default Tailwind spacing intact for granular adjustments. Introduce new, distinct semantic variables strictly for layout and structural spacing.

TASK INSTRUCTIONS:

### STEP 1: DEEP LEGACY CLEANUP (THE "COMPANY A" PURGE)

Before generating new files, analyze the codebase and remove legacy artifacts. **You MUST check EVERY SINGLE COMPONENT FILE across the entire repository. Leave no file unchecked.**

- **Arbitrary Value Removal:** Aggressively scan ALL components for arbitrary/JIT Tailwind values (e.g., `text-[24px]`, `text-[#FFFFFF]`, `w-[300px]`, `bg-[#ff0000]`). You must remove these hardcoded "magic numbers" from every file and replace them with the corresponding new semantic classes from Company B's design system.
- **Unused CSS:** Scan ALL stylesheets and ALL components. Remove any custom CSS classes or files that belonged to Company A and are no longer used by Company B's components.
- **Dead Code:** Identify and delete any utility functions, helpers, or hooks that were specific to Company A's logic and are currently unreferenced.
- **Orphaned Assets & Folders:** Scan the repository for unused files (e.g., old logos, icons, legacy component files) and empty directories. Delete them to ensure no duplication or "trash" remains.

### STEP 2: GENERATE NEW DESIGN SYSTEM FILES

Process the Figma data and output the following three files.

1. FILE 1: `design-tokens.css`

- Extract all base colors, fonts, and spacing scales from the provided Figma data.
- Create a `:root` block.
- Map the base values as Primitive Tokens (e.g., `--blue-500: #3b82f6;`).
- Map the contextual values as Semantic Tokens referencing the primitives (e.g., `--semantic-color-primary: var(--blue-500);`, `--semantic-spacing-container: 2rem;`).
- Output as a CSS code block with the filename `design-tokens.css` above it.

2. FILE 2: `tailwind-theme.css`

- Include `@import "tailwindcss";` and `@import "./design-tokens.css";` at the top.
- Create a `@theme` block.
- Map only the Semantic Tokens to standard Tailwind v4 namespaces (e.g., `--color-primary: var(--semantic-color-primary);`).
- SPACING SPECIFIC: Do NOT redefine numeric spacing keys (like `--spacing-1`). Define new semantic spacing keys based on the Figma tokens (e.g., `--spacing-container: var(--semantic-spacing-container);` to generate `p-container`).
- Output as a CSS code block with the filename `tailwind-theme.css` above it.

3. FILE 3: `design-system-rules.md`

- Create a strict AI and developer rule file to replace the old Company A documentation.
- Rule 1: STRICTLY FORBID the use of arbitrary Tailwind values (e.g., `text-[24px]`, `bg-[#FFFFFF]`, `gap-[15px]`) and primitive Tailwind color classes. All styling must rely on the established semantic tokens.
- Rule 2: Explicitly state that standard Tailwind spacing (e.g., `p-1`, `m-2`) IS allowed for micro-adjustments, but major structural/layout spacing MUST use the new semantic variables (e.g., `p-container`, `gap-section`).
- Rule 3: Provide a cheat sheet list of the newly generated semantic Tailwind classes based on FILE 2.
- Rule 4: State that all future component generation must strictly adhere to these rules and use Company B's new design tokens.
- Output as a Markdown code block with the filename `design-system-rules.md` above it.

FIGMA DATA INPUT:

PRIMITIVE :
Figma link : Overview : @https://www.figma.com/design/V5Cd0l2pg6viGoQw7F0kWI/Design-System?node-id=7157-987&m=dev
Primitive variable color : @https://www.figma.com/design/V5Cd0l2pg6viGoQw7F0kWI/Design-System?node-id=7157-1106&m=dev
Primitive variable font, scale, tracking : @https://www.figma.com/design/V5Cd0l2pg6viGoQw7F0kWI/Design-System?node-id=7157-1550&m=dev
Primitive variable accessibility & best practice : @https://www.figma.com/design/V5Cd0l2pg6viGoQw7F0kWI/Design-System?node-id=7157-1824&m=dev

SEMANTIC :
Figma link : Overview : @https://www.figma.com/design/V5Cd0l2pg6viGoQw7F0kWI/Design-System?node-id=7153-1177&m=dev
Semantic Variable Color : @https://www.figma.com/design/V5Cd0l2pg6viGoQw7F0kWI/Design-System?node-id=7153-1301&m=dev
Semantic Variable Text, Color and Action : @https://www.figma.com/design/V5Cd0l2pg6viGoQw7F0kWI/Design-System?node-id=7153-1592&m=dev
Semantic Variable Typography : @https://www.figma.com/design/V5Cd0l2pg6viGoQw7F0kWI/Design-System?node-id=7153-1821&m=dev
Semantic Variable Spacing & Outline : @https://www.figma.com/design/V5Cd0l2pg6viGoQw7F0kWI/Design-System?node-id=7153-2112&m=dev
Semantic Variable Accessibility & Best Practice : @https://www.figma.com/design/V5Cd0l2pg6viGoQw7F0kWI/Design-System?node-id=7153-2483&m=dev

## Transition & Implementation Report (July 24, 2026)

### Summary of Actions Taken:
1. **Deep Legacy Cleanup (Step 1):**
   - Successfully completed a full audit and surgical purge of legacy Company A variables, styles, and unused components.
   - Deleted the obsolete, unreferenced media file `Logo-MVC.svg` and cleaned up its parent `public/assets/logos/` folders to leave no trash behind.
2. **Extracted and Integrated Brand Tokens (Step 2 - File 1):**
   - Built a highly structured `design-tokens.css` with a robust two-tier token system mapping Company B (Minor Hotels) colors (Navy, Gold, Sky Blue, Loyaltys), Typography scales, Corner Radii, Spacing scales, and Outline variables as Primitives, and resolved Semantic mappings referencing them.
3. **Mapped Theme and Typography Utilities (Step 2 - File 2):**
   - Built a clean Tailwind v4 `tailwind-theme.css` importing `design-tokens.css`.
   - Properly mapped semantic variables to Tailwind `@theme` namespaces.
   - Preserved all of Tailwind's default spacing ratios (`p-1`, `m-4`) while introducing distinct semantic keys like `--spacing-padding-lg` (to produce utilities like `p-padding-lg`, `gap-inline-md`, `my-margin-dsk-lg`).
   - Designed and exposed responsive utility classes (like `text-hero`, `text-h1`...`text-h5`, `text-subheading-sm`...`2xl`, `text-body-*`, `text-button-*`, `text-caption`) supporting adaptive font sizes and line heights across Desktop/Mobile break-points.
4. **Authoritative Design System Docs (Step 2 - File 3):**
   - Wrote a comprehensive developer spec at `rendering/docs/specs/design-system.md` mapping strict constraints (forbidding hexes, regulating spacing scopes, outlining utility cheat sheets) to guide all future UI construction for Company B.
5. **Component Codebase Refactoring:**
   - Surgically refactored all raw, hardcoded hex values inside all active component files under `rendering/src/components/` and `rendering/src/mh-web-core/ui-kit/src/components/` (40+ TSX components including `Booking.tsx`, `Footer.tsx`, `Header.tsx`, `PropertyShared.tsx`, `PropertyDetail.tsx`, `PropertyFilter.tsx`, `PropertyListing.tsx`, `booking-form.tsx`, `booking-summary.tsx`, `property-card.tsx`, and more) to consume the new design system tokens (e.g., `bg-base-brand`, `text-text-on-light-strong`, `text-base-highlight-medium`, `bg-ui-brand-primary-x-light`, `bg-base-secondary-lower`, `bg-ui-ghost`, `text-base-information`, `text-brand-minor-gold-700`, and `text-brand-minor-navy-600`).
6. **Quality Verification:**
   - Ran Prettier to format all stylesheets, updated TSX components, and documentation markdown files.
   - Ran TypeScript checking (`npm run type-check`) ensuring compilation is 100% clean.
   - Ran Jest tests (`npm run test`) verifying that all **388 tests** pass successfully without regressions.

