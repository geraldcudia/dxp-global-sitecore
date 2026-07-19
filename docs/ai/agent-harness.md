# Agent Harness

This repository is optimized for multiple coding agents, not only Codex.

The shared pattern is:

1. Keep canonical knowledge in docs and executable checks.
2. Keep new tool-specific instruction files as thin adapters.
3. Prefer commands that pass or fail over prose-only rules.
4. Track known debt explicitly so checks can prevent new drift without blocking the existing baseline.

## Canonical Sources

Use these as the source of truth:

- `docs/ai/*` for MH workflow, Sitecore, dashboard, Figma, and local verification guidance
- `rendering/AGENTS.md` for rendering-specific rules
- `rendering/docs/specs/*` for runtime architecture, testing, conventions, and integration policy
- `rendering/docs/tickets/*` for task decisions and follow-up debt
- `rendering/scripts/*` for executable verification
- `rendering/package.json` for supported commands

Do not copy long policy sections into new agent-specific files. Link to the canonical docs instead.

## Tool Adapters

Thin adapters should point back to the same docs:

- Codex and other AGENTS-aware tools: `AGENTS.md`
- Cursor: `.cursor/rules/project.mdc`
- GitHub Copilot and VS Code Copilot: `.github/copilot-instructions.md`

Claude Code currently uses the existing `CLAUDE.md` as a team-owned instruction file. Keep it backwards-compatible until the team explicitly agrees to migrate it into a thin adapter.

When a rule changes, update the canonical doc first. Only update thin adapters when the map or critical command list changes. If a rule must affect Claude immediately, coordinate with the team before changing `CLAUDE.md`.

## Verification Commands

Run from `rendering/`:

```bash
npm run agent:verify
```

Scoped commands:

```bash
npm run agent:verify:docs
npm run agent:verify:architecture
npm run agent:verify:ui
npm run agent:verify:api
npm run agent:verify:auth
```

Use scoped verification during iteration and `agent:verify` before handing off broad changes.

`agent:verify:api` uses the existing generated API verification flow. That flow runs `sync-api` and can leave generated/spec files dirty when backend OpenAPI has drifted. If it fails, inspect and clean up generated side effects before continuing unrelated work.

## Agent-Friendly Documentation Rules

- Keep entry-point files short and navigational.
- Prefer one source of truth per topic.
- Add explicit verification commands near implementation rules.
- Keep paths current and use relative links when possible.
- Record debt in a ticket doc or `docs/ai/agent-architecture-known-debt.md`.
- Avoid stale future-state workflow guidance in active instructions; link to `docs/ai/git-workflow-current.md`.

## Agent-Friendly Code Rules

- Put enforceable architecture policies in scripts or ESLint rules.
- Keep allowlists small and documented.
- When a new violation is intentional, record why and create follow-up debt.
- When a violation is accidental, fix the code instead of expanding the allowlist.

## Runtime Feedback Loop

For UI and Sitecore rendering work, follow:

- `docs/ai/local-verification.md`
- `docs/ai/browser-runtime-verification.md`
- `docs/ai/figma-verification.md` when Figma parity is involved

The preferred loop is: start the dev server, verify the component route, inspect browser errors, capture evidence in `output/`, fix, and repeat. Do not commit `output/` unless the user explicitly asks for evidence artifacts.

