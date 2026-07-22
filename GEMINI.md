# GEMINI.md

This file provides the primary instructional context for AI agents working in this repository. It summarizes the project's purpose, architecture, development workflows, and core implementation rules.

## Project Overview

This is a **Sitecore XM Cloud** project featuring a **Next.js 15** front-end application. It is a sophisticated monolith transition/migration project (dxp-global-sitecore) that integrates a legacy "MH" web core into a modern Sitecore-driven architecture.

- **Primary Technologies:** Next.js 15, React 19, Sitecore XM Cloud, Sitecore JSS, Tailwind CSS 4, Auth.js (v5 beta), Storybook, Radix UI, Framer Motion.
- **Backend Architecture:** Follows the **Helix** modular architecture for Sitecore platform customizations (C#).
- **Core Strategy:** "UI Kit First" approach using a shared component library (`MH-web-core/ui-kit`).

## Repository Structure

- `rendering/`: The main Next.js front-end application (Rendering Host). **Most day-to-day work happens here.** Scoped instructions are located in [rendering/GEMINI.md](rendering/GEMINI.md).
- `authoring/`: Sitecore content items, templates, and deployment assets.
- `local-containers/`: Docker setup for local Sitecore development environment.
- `src/`: Sitecore backend (C#) modules following Helix (Foundation, Feature, Project).
- `docs/ai/`: Comprehensive AI-specific guidance and architectural documentation.
- `docs/tickets/`: Change tracking via ticket-specific markdown files.

## Getting Started (Building & Running)

### Local Sitecore Environment

Run these from the root (Windows with elevated PowerShell required):

1.  **Initialize:** `./local-containers/scripts/init.ps1 -InitEnv -LicenseXmlPath "C:\path\to\license.xml" -AdminPassword "password"`
2.  **Start:** `./local-containers/scripts/up.ps1`
3.  **Stop:** `./local-containers/scripts/down.ps1`

### Front-end (Rendering)

Run these from the `rendering/` directory:

- **Development:** `npm run dev` (Starts Next.js with Sitecore component map generation).
- **Build:** `npm run build` (Production build).
- **Type Check:** `npm run type-check`.
- **Linting:** `npm run lint` or `npm run lint:migration` (for core-related changes).
- **Storybook:** `npm run storybook`.
- **Verification:** `npm run agent:verify` (Runs a suite of architectural and documentation checks).

## Development Conventions

### General Rules

- **UI Kit First:** Always check the UI Kit (`rendering/src/MH-web-core/ui-kit`) before building new UI. Reuse or extend existing components.
- **Helix Patterns:** Follow Helix principles for any backend (`src/`) changes.
- **TypeScript:** Use `type` for shapes, avoid `any`, prefer server components.
- **AI Docs:** Treat `AGENTS.md` and `docs/ai/*.md` as the source of truth for architectural constraints.

### Front-end (Rendering)

- **Sitecore Components:** Real renderings live in `rendering/src/components/*`.
- **App Router:** `rendering/src/app/*` is for route shells, page-specific UI, and draft UI. Most business pages are authored in Sitecore.
- **MH-web-core:** An internal monorepo-style folder containing:
  - `sdk-api`: Generated API clients (do not edit `generated/*` manually).
  - `sdk-next`: Shared Auth and Next.js logic.
  - `ui-kit`: Reusable presentational components.
- **Icons:** Use `DynamicIcon` and the icon pipeline (`scripts/generate-icons.mjs`). Follow `src/MH-web-core/ui-kit/src/assets/icons/README.md`.

### Sitecore & RBAC Integration

- **RBAC Policy:** Centralized in `rendering/src/lib/rbac/` and `rendering/src/lib/webview/route-auth-policy.ts`. Do not duplicate auth matrices in components.
- **Preview Behavior:**
  - Authenticated components must render **shape-aware skeletons** in Sitecore Preview/Editing mode.
  - Static/Public components should render authored content in Preview.
  - Never call real user-scoped API/BFF endpoints during Sitecore Preview.
- **Component Registry:** Use `rendering/src/lib/sitecore/component-behavior-registry.ts` to manage dynamic behavior for Sitecore renderings.

### Git Workflow (develop)

- **Canonical Repo:** `mhadm/mh-web-sitecore`.
- **Branching:** Branch from `develop`, open PRs into `develop`.
- **Validation:** PRs are merged into a `develop` branch for validation before reaching `main`.
- **Commits:** Use "Squash and merge". Follow existing commit style.

## AI Agent Instructions

As an AI agent, you MUST:

1.  **Read AGENTS.md:** Both in the root and `rendering/` directory.
2.  **Verify Remotes:** Ensure `git remote -v` points to the canonical repo before any push/PR.
3.  **Run Verification:** Use `npm run agent:verify` in the `rendering` folder to ensure architectural compliance.
4.  **Ticket Tracking:** Document all changes in a new file under `rendering/docs/tickets/DEV-xxx-[context].md`.
5.  **Respect Skeletons:** When adding/modifying authenticated components, ensure Sitecore Preview skeletons are implemented.
6.  **Avoid Hacks:** Do not bypass RBAC or Sitecore preview rules with `NODE_ENV` checks.

## Verification & Testing

- Always run `npm run type-check` and `npm run lint:migration` before finalizing changes.
- For API/UI boundary changes, run `npm run agent:verify:api` and `npm run agent:verify:ui`.
- For production-level confidence, run `npm run verify:xmcloud-start`.
