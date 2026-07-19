# AI Project Docs

These docs capture project-specific conventions that are too detailed to keep in the root `AGENTS.md`.

Use them together with `AGENTS.md`:

- [`agent-harness.md`](./agent-harness.md)
- [`agent-architecture-known-debt.md`](./agent-architecture-known-debt.md)
- [`auth-code-handoff.md`](./auth-code-handoff.md)
- [`browser-runtime-verification.md`](./browser-runtime-verification.md)
- [`cn-web-and-acceleration.md`](./cn-web-and-acceleration.md)
- [`dashboard-integration.md`](./dashboard-integration.md)
- [`dashboard-sections.md`](./dashboard-sections.md)
- [`git-workflow-current.md`](./git-workflow-current.md)
- [`invitation-email-scenarios.md`](./invitation-email-scenarios.md)
- [`environment-quirks.md`](./environment-quirks.md)
- [`rendering-workspace.md`](./rendering-workspace.md)
- [`sitecore-authoring-model.md`](./sitecore-authoring-model.md)
- [`sitecore-component-wrapper.md`](./sitecore-component-wrapper.md)
- [`tech-debt-garbage-collection.md`](./tech-debt-garbage-collection.md)
- [`uikit-first.md`](./uikit-first.md)
- [`figma-verification.md`](./figma-verification.md)
- [`local-verification.md`](./local-verification.md)
- [`rbac-auth-context.md`](./rbac-auth-context.md)

Preferred reading order for dashboard work:

1. `AGENTS.md`
2. `docs/ai/agent-harness.md`
3. `rendering/AGENTS.md` when working inside `rendering/`
4. `rendering/docs/specs/index.md`
5. `docs/ai/sitecore-authoring-model.md`
6. `docs/ai/uikit-first.md`
7. `docs/ai/rendering-workspace.md`
8. `docs/ai/dashboard-integration.md`
9. `docs/ai/dashboard-sections.md`
10. `docs/ai/figma-verification.md`
11. `docs/ai/local-verification.md`
12. `docs/ai/browser-runtime-verification.md`
13. `docs/ai/environment-quirks.md`
14. `docs/ai/git-workflow-current.md`

Conditional reading:

- For auth handoff, cross-domain login, WeChat WebView entry, or China `.cn` to Global `.com` booking work, read `docs/ai/auth-code-handoff.md`.
- For CN Web deployment, Ali Cloud `DockerfileCN`, `.com.cn` hosts, ESA/global transactional web acceleration, or CN-specific public env handling, read `docs/ai/cn-web-and-acceleration.md`.
- For invitation email scenarios, resend activation links, password-reset delivery ownership, or Cognito account creation timing, read `docs/ai/invitation-email-scenarios.md`.

Maintenance:

- Use `docs/ai/tech-debt-garbage-collection.md` for cleanup passes.
- Use `docs/ai/agent-architecture-known-debt.md` when architecture checks need a temporary allowlist entry.
