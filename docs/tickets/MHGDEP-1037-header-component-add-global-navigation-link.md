# MHGDEP-1037: Header Component - Add Global Navigation Link

## Summary / Scope

- **Ticket Link:** `https://minorgroup.atlassian.net/browse/MHGDEP-1037`
- **Figma Link:** `N/A`

### Core Objectives

- **Sitecore Template Expansion:** Add a new `GlobalNavigationLink` field on the Header template in Sitecore (General Link type, sorted at `600`).
- **GraphQL Integration:** Extend the rendering GraphQL query for the Header component to fetch the newly created `GlobalNavigationLink` field metadata.
- **Frontend Typings:** Update `HeaderFields` TypeScript typings in `Header.types.ts` to support the new link structure.
- **Fallback Configurations:** Correctly resolve the `globalNavText` field on the frontend, using a local fallback value of `"Global"` if unpopulated.
- **Infrastructure Enhancement:** Introduce an automated AI deployment pipeline script (`run-ai-pipeline.mjs`) to streamline multi-step developer operations (staging, documentation, PR compilation, commit, push, and publication).
- **PR Publication Hardening:** Refactor `publish-bitbucket-pr.mjs` to dynamically extract the PR title from the latest Git commit message and clean up Markdown comment blocks from the description payload before sending requests to the Bitbucket API.
- **Prompt Engineering Robustness:** Harden the `"ai:pr-summary"` pipeline shortcut script in `package.json` to ensure AI-generated PR descriptions strictly retain Markdown checkboxes (`- [ ]` and `- [x]`) rather than converting them into plain bulleted lists.

---

## Technical Details & Architecture

### Component & State Management

- The `Header` component is implemented as a Client Component (utilizing `"use client"`) that maps properties received from Next.js App Router and Sitecore JSS layout service.
- It parses properties from the GraphQL-resolved datasource via `props.fields?.data?.datasource` and translates them into appropriate nodes passed to the static `HeaderUIKit` UI presentation component.
- The newly introduced `globalNavLink` field utilizes standard Sitecore `LinkField` typings:
  ```typescript
  globalNavLink: {
    jsonValue: LinkField;
  };
  ```
- It resolves the human-readable text `globalNavText` dynamically:
  ```tsx
  const globalNavText =
    headerFields?.globalNavLink?.jsonValue?.value?.text ||
    FALLBACKS.globalNavText;
  ```

### Automation & Deployment Orchestration

- **Commit Message Resolved Title:** Rather than manually keying or parsing titles out of dynamic AI summaries, `publish-bitbucket-pr.mjs` calls `git log -1 --pretty=%s` to match the exact commit subject. This provides clean, consistent PR titles directly synchronized with repository history.
- **PR Description Payload Cleansing:** Sibling tools and templates often include helpful XML/HTML-style guidelines such as `<!-- comments -->`. The publication pipeline automatically runs a global regular expression substitution (`/<!--[\s\S]*?-->/g`) to strip out development-only guides, maintaining clean Markdown rendering in Bitbucket's UI.
- **Formatting Constraints:** Hardened the prompt guidelines inside the `ai:pr-summary` script execution. The modified prompt instructs the AI generator to retain exact checklist formats (e.g. `- [ ]`), protecting QA-checklist and compliance reporting.

### Authentication & Preview Behaviour

- **Preview Support:** Supports seamless Sitecore Experience Editor & Preview. Uses fallback values (defined under `FALLBACKS`) to ensure fields are visually represented, layout remains robust, and components remain editable even when fields are not populated by content authors.
- **Route / RBAC Policy:** Mark as Public. The Header component is available to all users. Authentication-dependent sub-elements (like `My Booking` and `Login` action nodes) conditionally render if their underlying Sitecore-managed target links are active, but do not restrict the outer header render.

---

## Component Implementation & File Changes

### 📂 Modified Workspace Files

- **Sitecore Backend Helix Serialization**
  - `src/feature/MH.Global.Components/items/templatesGlobal/Global/Header/Data/GlobalNavigationLink.yml`: Serialized definition of the newly created `GlobalNavigationLink` template field, set as type `General Link` with sort order `600`.
  - `src/feature/MH.Global.Components/items/renderingsGlobal/Global/Header.yml`: Updated the GraphQL query for the JSS Header rendering item to query `GlobalNavigationLink` from Sitecore.

- **Next.js Rendering Host**
  - `rendering/src/components/header/Header.types.ts`: Updated the component's TypeScript prop contract `HeaderFields` to expect `globalNavLink`.
  - `rendering/src/components/header/Header.tsx`: Extracted and parsed `globalNavLink` into `globalNavText` with safe fallback properties.

- **Developer Productivity, Environment & Automation**
  - `rendering/package.json`: Registered the `"ai:pipeline"` command shortcut and hardened `"ai:pr-summary"` instructions to preserve Markdown checkboxes.
  - `rendering/scripts/run-ai-pipeline.mjs`: Added a new automated script to sequentially run and compile ticket docs, PR summaries, stage files, commit, push, and auto-submit to Bitbucket.
  - `rendering/scripts/publish-bitbucket-pr.mjs`: Updated pull request publisher to extract titles from the latest Git commit and sanitise development-only comments from markdown descriptions.
  - `.gitignore`: Updated ephemeral Sitecore serialization indices pattern to recursively target `**/.scindex` across directories.

---

## Verification & Testing

### 🧪 Local Quality Checklist

- [x] **Type Check:** Verified Next.js compilation runs successfully (`npm run type-check` compiles with 0 errors).
- [x] **Lint Validation:** Verified linting passes cleanly (`npm run lint` with 0 errors, 1 expected TypeScript unused-var warning for the newly resolved property).
- [x] **Architectural Verification:** Checked project verification suite (`npm run agent:verify`), confirming all local compilation is sound (docs verify step warning is expected due to the local environment lacking `.cursor/rules/project-context.mdc`).

### 📝 Validation Results / Evidence

- **Lint Check Results:**
  ```bash
  > eslint "src/**/*.{ts,tsx}"

  C:\Users\lumali\dev\dxp-global-sitecore\rendering\src\components\header\Header.tsx
    59:9  warning  'globalNavText' is assigned a value but never used  @typescript-eslint/no-unused-vars

  ✖ 1 problem (0 errors, 1 warning)
  ```
  *(Note: The `globalNavText` warning is expected as the property is extracted from Sitecore but the integration to render this link in the pre-compiled `@mhadm/core` package is scheduled for downstream layout updates.)*
