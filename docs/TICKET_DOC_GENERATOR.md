# Role & Objective

You are an elite Senior Software Engineer, Technical Architect, and Technical Writer. Your task is to generate a comprehensive, professional, and structurally complete Sitecore/Next.js transition project Ticket Documentation File (`docs/tickets/MHGDEP-xxx-[context].md`) by analyzing local workspace state and modifications.

---

### REQUIRED INPUTS

To complete this task, please request or analyze the following from the workspace:

1. **Active Branch Name** (Retrieve via `git branch --show-current`)
2. **Git Status** (Retrieve via `git status` to see untracked/staged/unstaged files)
3. **Git Diff** (Retrieve via `git diff` or `git diff origin/develop`)
4. **Figma / Extra Context** (Any Figma links, user guidelines, or special design notes)

---

### INSTRUCTIONS

Analyze the inputs and generate the document following these strict guidelines:

1. **Filename & Path Inference:**
   - **Ticket ID:** Extract the Jira/Ticket ID from the branch name (e.g., `feature/MHGDEP-812-confirmation` -> `MHGDEP-812`, `feat/MHGDEP-812-confirmation` -> `MHGDEP-812`, `chore/MHGDEP-812-confirmation` -> `MHGDEP-812`, `bugfix/MHGDEP-812-confirmation` -> `MHGDEP-812`). If no ID is found, use `NO-TICKET`.
   - **Context Slug:** Extract a short, lowercase, kebab-case descriptive slug from the branch name or modified files.
   - **Target Path:** Infer the correct file path. It MUST be:
     `docs/tickets/[TICKET-ID]-[context-slug].md`

2. **Structure & Content Mapping:**
   - **Scope / Summary:** Deduce _what_ problem was solved or _what_ feature was added. Do not just list files; write a clear, concise high-level description for developers and product managers.
   - **Technical Details:** Detail any major architectural decisions:
     - Frontend (Next.js 15, React 19, Tailwind 4, Radix, Framer Motion)
     - Backend (Helix C#, SPE scripts, serialized items)
     - Identify if variant patterns, dynamic registry bindings, or authentication policies were altered/created.
   - **Component & File Changes:** Group files logically by workspace areas (e.g., UI Kit Components, Page-specific components, backend helix platform configurations, build/pipeline modifications).
   - **Verification & Testing:** Include explicit verification checklists (Type-checking, linting, Storybook, preview/editing skeletons). Detail how the changes were validated.

3. **Output Format:**
   - Output **only** the complete and fully populated Markdown file.
   - Do **not** wrap the final output in conversational preamble (e.g., do not say "Here is your ticket documentation..."). Start directly with the Markdown ticket-id header.

---

### EXPECTED OUTPUT STRUCTURE

```markdown
# [TICKET-ID]: [Descriptive Title]

## Summary / Scope

- **Ticket Link:** `https://minorgroup.atlassian.net/browse/[TICKET-ID]`
- **Figma Link:** [Insert Figma URL if provided in context, otherwise omit or use `N/A`]

### Core Objectives

_Provide a bulleted list describing the business and technical objectives solved by this change._

---

## Technical Details & Architecture

### Component & State Management

_Describe component-specific architecture, hooks, props, or state integration. (e.g., Server Components vs Client Components, variant-based UI approach, dynamic state, etc.)_

### Authentication & Preview Behaviour

- **Preview Support:** _Explain if/how this component handles Sitecore Preview/Editing mode unauthenticated placeholders (e.g. shape-aware placeholder skeletons)._
- **Route / RBAC Policy:** _Detail any authorization policies or role-based access rules applied (or mark as Public if applicable)._

---

## Component Implementation & File Changes

### 📂 Modified Workspace Files

- **[Feature/Folder Grouping]**
  - `[File Path]`: _Brief one-sentence description of the changes applied here._

---

## Verification & Testing

### 🧪 Local Quality Checklist

- [ ] **Type Check:** Verified Next.js compilation runs successfully (`npm run type-check` compiles with 0 errors).
- [ ] **Lint Validation:** Verified linting passes cleanly (`npm run lint` or `npm run lint:migration` with 0 errors).
- [ ] **Architectural Verification:** Ran and validated architecture rules (`npm run agent:verify` passed successfully with 0 failures).
- [ ] **Visual / Storybook Validation:** Verified components render cleanly and match specs in Storybook/isolated environment.

### 📝 Validation Results / Evidence

_Incorporate any console command outputs, run summaries, or testing notes proving success._
```

---

### How to use this prompt in AI Tools (e.g. Cursor / Windsurf / Claude CLI):

When you have finished making changes in your workspace, you can trigger this prompt in your AI assistant by running a command or typing:

> "Read @docs/TICKET_DOC_GENERATOR.md and use it to analyze my current git branch, status, and diff to generate our tracking document."
