# Tech Debt Garbage Collection

Use this checklist for periodic cleanup or after agent-heavy implementation work.

## Cadence

Run a cleanup pass when:

- a feature branch accumulates multiple compatibility wrappers
- an agent adds or updates several docs
- UI kit work creates new local-only components
- generated artifacts changed unexpectedly
- a dashboard/auth flow has repeated verification failures

## Checklist

- Run `npm run agent:verify:docs` from `rendering/`.
- Run `npm run agent:verify:architecture` from `rendering/`.
- Check for stale local artifacts: `output/`, incidental `.sitecore/*`, `.next*`, Storybook output.
- Check for TODOs without ticket context in touched files.
- Move reusable page-local UI into the UI kit when appropriate.
- Remove compatibility wrappers that are no longer referenced.
- Update related Storybook stories after UI kit API changes.
- Update ticket docs with decisions, verification, and follow-up debt.

## Debt Recording

Use one of:

- an existing `rendering/docs/tickets/DEV-xxx-*.md`
- a new `rendering/docs/tickets/NO-TICKET-*.md`
- `docs/ai/agent-architecture-known-debt.md` for cross-cutting policy exceptions

Debt entries should include:

- path or scope
- why the debt exists
- what must happen before removing it
- owner or ticket when known

## What Not To Do

- Do not expand agent instruction files to hide stale docs.
- Do not bypass verification scripts because existing debt exists; document the baseline and prevent new drift.
- Do not commit generated/local artifacts unless they are intentional deliverables.
