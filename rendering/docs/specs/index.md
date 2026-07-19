# Rendering Specs Index

Use these specs as the source of truth for `rendering/` implementation work.

## Core Specs

- `architecture-overview.md` - runtime layers, request flow, and ownership boundaries
- `product.md` - product context and migration intent
- `structure.md` - directory ownership and important entry points
- `tech.md` - framework and runtime technology notes
- `conventions.md` - TypeScript, React, and naming conventions
- `design-system.md` - color theme, fonts scale, and global effects specification and component generating rule.
- `testing.md` - verification commands and smoke-check strategy
- `integration-packaging.md` - API, package, and migration integration rules
- `property-details-authoring-model.md` - property details authoring and dynamic data model

## Playbooks

- `auth-email-password-e2e-playbook.md` - auth flow browser verification

## Related Agent Docs

- `../tickets/` - ticket-specific decisions and verification notes
- `../../../docs/ai/agent-harness.md` from repo root - shared multi-agent harness model
- `../../../docs/ai/browser-runtime-verification.md` from repo root - browser/runtime verification loop

When a spec and local code disagree, inspect the implementation and update the spec or code as part of the same task. Do not leave stale instructions unmarked.
