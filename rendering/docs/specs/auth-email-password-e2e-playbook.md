# Auth Email/Password E2E Playbook

## Purpose

Use this document when you need to verify the full email/password authentication stack end to end across:

- real browser navigation
- Sitecore-managed auth routes
- BFF routes in `MH-web-sitecore`
- `MH-user` APIs
- invitation and password-reset token flows

This playbook is written so another engineer or AI agent can repeat the same workflow without reconstructing it from scratch.

## Scope

This guide covers the non-social auth routes that currently exist in Sitecore:

- `/login`
- `/forgot-password`
- `/create-password`
- `/account-activation`

It also covers the related control-panel APIs used for debugging and token generation, including the expired-invitation resend path behind `/v1/invitations/request`.

This guide does not cover:

- social login providers
- production deployments
- merging local-only `MH-user` test harness changes into `develop`

## When To Use Which Test Mode

Use one of these two modes depending on what you need to prove.

### Mode A: Dev-backed smoke verification

Use this when you want confidence that the web app still works against the dev backend without mutating sibling services locally.

What this mode proves:

- `/login` loads
- email/password sign-in works
- `Forgot password` navigation works
- forgot-password request works
- invalid `/create-password?token=...` shows the invalid-token state
- account-activation flow works against the dev backend as far as the environment allows

What this mode does not prove reliably:

- complete create-password success path using a real reset token from dev

### Mode B: Local full-token E2E verification

Use this when you need the full token-driven flow to finish in a browser, including:

- control-panel invitation request
- account activation with a real token
- sign-in with the activated account
- forgot-password request
- create-password with a real token
- sign-in with the new password

This mode requires a local-only test harness behavior in the sibling `MH-user` repo.

For expired invitation resend verification, this mode also requires an `MH-user` build that includes invitation resend support equivalent to Jira `DEV-1725`.

## Required Repositories

This playbook assumes both repositories exist side by side:

- web app: `/Users/bentheerapat/Desktop/work/deloitte/MH/MH-web-sitecore`
- API: `/Users/bentheerapat/Desktop/work/deloitte/MH/MH-user`

## Prerequisites

### Tooling

Run these checks first.

```bash
node --version
npm --version
command -v npx
```

### Web app prerequisites

From `/Users/bentheerapat/Desktop/work/deloitte/MH/MH-web-sitecore/rendering`:

```bash
npm install
```

The app should already have a valid `.env.local`.

### API prerequisites

From `/Users/bentheerapat/Desktop/work/deloitte/MH/MH-user`:

```bash
npx pnpm@10.27.0 install
```

The API repo should already have working local env files for normal development. For this playbook, local-only harness behavior matters more than mail delivery or persistent storage.

If you need to prove that the expired invitation resend flow posts into the real Teams channel, `TEAMS_WEBHOOK_URL` must be configured in `MH-user`. Without that env var, local mode can still prove FE/BFF behavior, but it cannot prove actual Teams delivery.

### Browser automation prerequisites

This repo uses the Playwright CLI wrapper shipped in Codex skills:

```bash
export CODEX_HOME="${CODEX_HOME:-$HOME/.codex}"
export PWCLI="$CODEX_HOME/skills/playwright/scripts/playwright_cli.sh"
"$PWCLI" --help
```

## Local-Only `MH-user` Harness Requirement

### Why this is needed

On this project, raw local `MH-user` may fail token flows because local persistence is not always available in the same way as dev. Typical symptoms are:

- `Unexpected error` on forgot-password request
- `Transactions are not supported by this deployment`
- `Server selection timeout`

If that happens, the frontend cannot finish the real token flow even though the FE code is correct.

### What the local harness must do

In local mode only, `MH-user` should support:

- invitation tokens using an in-memory store
- password-reset tokens using an in-memory store
- password-reset token logging to stdout
- non-blocking mail send in local mode

### Files to inspect in the sibling `MH-user` repo

Confirm that local-only harness behavior exists in these files:

- `/Users/bentheerapat/Desktop/work/deloitte/MH/MH-user/src/repositories/invitation.repository.ts`
- `/Users/bentheerapat/Desktop/work/deloitte/MH/MH-user/src/repositories/password-reset.ts`
- `/Users/bentheerapat/Desktop/work/deloitte/MH/MH-user/src/usecase/password-reset/index.ts`
- `/Users/bentheerapat/Desktop/work/deloitte/MH/MH-user/src/usecase/invitation/index.ts`

Expected local-only behavior:

- invitation repository uses in-memory create, lookup, update, and delete when `config.env === "local"`
- password-reset repository uses in-memory create, validate, get-by-token, and delete when `config.env === "local"`
- password-reset use case logs the created token and reset URL in local mode
- password-reset mail delivery failure is ignored in local mode so browser testing can continue
- invitation resend uses the latest non-accepted invitation for the supplied email and reissues a fresh account-activation link
- invitation resend attempts to post the regenerated link through the configured Teams webhook

Important:

- keep this behavior scoped to local mode only
- do not merge this harness behavior to `develop` unless the team explicitly wants it

## Recommended Port Convention

Use these ports for consistency with the verified flow in this repo.

- `3004`: web app pointing at dev backend
- `3005`: web app pointing at local `MH-user`
- `50860`: local `MH-user`

If a port is already in use, choose another one and keep the mapping consistent.

## Start The Services

### A. Start local `MH-user` for full-token E2E

From `/Users/bentheerapat/Desktop/work/deloitte/MH/MH-user`:

```bash
PORT=50860 \
REDIS_URL=redis://127.0.0.1:6379/0 \
ENV=local \
ONBOARDING_URL=http://localhost:3005/account-activation \
WEBSITE_URL=http://localhost:3005 \
RESET_PASSWORD_TTL=3600 \
RESET_PASSWORD_WINDOW_TIME_SECONDS=60 \
RESET_PASSWORD_LIMIT_PER_WINDOW_TIME=5 \
npx pnpm@10.27.0 dev
```

Keep this terminal open. You will use its logs to read password-reset tokens.

### B. Start the web app against the local API

From `/Users/bentheerapat/Desktop/work/deloitte/MH/MH-web-sitecore/rendering`:

```bash
PORT=3005 \
MH_USER_API_BASE_URL=http://127.0.0.1:50860 \
npm run dev
```

### C. Start the web app against the dev backend

From `/Users/bentheerapat/Desktop/work/deloitte/MH/MH-web-sitecore/rendering` in another terminal:

```bash
PORT=3004 \
npm run dev
```

Use this for dev-backed smoke checks.

## Canonical Route Expectations

These route expectations should remain true regardless of Sitecore link formatting:

- `Forgot password` should end up at `/forgot-password`
- `Back to login` should end up at `/login`
- legacy `/reset-password?token=...` should redirect to `/create-password?token=...`
- invitation accept links should use `/account-activation?token=...`

This matters because Sitecore links may sometimes include site and locale segments such as `/MH/en/forgot-password`. The FE should normalize these to the canonical auth routes above.

For the expired invitation page specifically:

- the resend form may be reached from an expired token
- or directly through `/account-activation?view=resend&email=<url-encoded-email>` for deterministic local verification
- both paths should use the same FE submit handler and the same backend endpoint: `/v1/invitations/request`

## Quality Gates Before Browser E2E

Run from `/Users/bentheerapat/Desktop/work/deloitte/MH/MH-web-sitecore/rendering`:

```bash
npm run type-check
npm run lint:migration
```

## Browser E2E Workflow

## 1. Dev-backed smoke verification

Open a real browser against `3004` and prove the route behavior first.

### 1.1 Open login and click `Forgot password`

```bash
"$PWCLI" open http://localhost:3004/login -s auth-dev
"$PWCLI" -s auth-dev snapshot
```

Find the `Forgot password` link ref from the snapshot, then click it.

```bash
"$PWCLI" -s auth-dev click <forgot-password-ref>
"$PWCLI" -s auth-dev snapshot
```

Expected result:

- browser navigates to the forgot-password page
- the snapshot shows the reset-password request form

### 1.2 Submit forgot-password request

Use a known working email.

```bash
"$PWCLI" -s auth-dev fill <email-input-ref> "owner@example.com"
"$PWCLI" -s auth-dev click <submit-ref>
"$PWCLI" -s auth-dev snapshot
```

Expected result:

- success state appears
- no runtime error is shown

### 1.3 Check invalid create-password token behavior

```bash
"$PWCLI" open "http://localhost:3004/create-password?token=invalid-token" -s auth-dev-invalid
"$PWCLI" -s auth-dev-invalid snapshot
```

Expected result:

- invalid or expired token state appears

### 1.4 Check legacy reset-password redirect

```bash
curl -L -I "http://localhost:3004/reset-password?token=test-token"
```

Expected result:

- final URL resolves to `/create-password?token=test-token`

## 2. Local full-token E2E

This is the authoritative browser flow when you need to prove the entire email/password system from invitation to password reset completion.

### 2.1 Request an invitation token from the control-panel API

Use a disposable email for the run. A timestamped address helps avoid confusion.

Example:

```bash
curl -s -X POST http://localhost:3005/api/control-panel/invitations/request \
  -H 'Content-Type: application/json' \
  --data '{
    "firstName": "Codex",
    "lastName": "LocalB",
    "ownerId": "test-owner",
    "email": "codex.local.e2e.20260409@example.com",
    "role": "OWNER",
    "tierId": "tier-1",
    "tierCode": "GOLD",
    "language": "en",
    "country": "TH",
    "clientId": "client-1",
    "contractId": "contract-1",
    "expiresIn": 86400,
    "apiKey": "control-panel-local"
  }'
```

Expected result:

- response contains `invitationLink`
- response contains `invitationToken`

### 2.2 Open the invitation link in a real browser

Use the returned token in:

```text
http://localhost:3005/account-activation?token=<url-encoded-token>
```

Then:

- fill the password
- submit activation

Expected result:

- the account becomes usable for sign-in
- after submit, the browser redirects away from `/account-activation` instead of falling back into the expired/resend screen

### 2.3 Sign in with the activated account

Open:

```text
http://localhost:3005/login
```

Then:

- fill the activated email
- fill the activation password
- submit

Expected result:

- the browser lands on an authenticated page
- the header shows the signed-in user

### 2.4 Verify expired invitation resend from the real page

Use the same email from the invitation run and open:

```text
http://localhost:3005/account-activation?view=resend&email=<url-encoded-email>
```

Then:

- confirm the screen shows the expired/resend state
- submit `Request new link`

Expected result:

- the browser shows the resend success state
- the FE request goes through `/api/control-panel/invitations/request`
- `MH-user` handles `/v1/invitations/request` and reissues a fresh activation link

To prove Teams delivery on local:

- configure `TEAMS_WEBHOOK_URL` in `MH-user`
- watch the real Teams channel for the new activation link message after submit

If `TEAMS_WEBHOOK_URL` is not configured:

- local mode can still prove FE and BFF behavior
- but it cannot prove channel delivery

### 2.5 Start forgot-password from the real login page

From `/login`, click `Forgot password` in the browser.

Expected result:

- it navigates to `/forgot-password`
- it does not navigate to `/MH/zh/forgot-password` or any site/locale-prefixed auth route

### 2.6 Submit forgot-password request

On `/forgot-password`:

- fill the same activated email
- submit the request

Expected result:

- success state appears

### 2.7 Read the reset token from local `MH-user` logs

Check the `MH-user` terminal output. In local harness mode it should log something like:

- token
- password reset URL
- email

Always use the latest token for that email. If the request was submitted more than once, older tokens may already be invalidated.

### 2.8 Open the create-password page with the real token

Use the latest token:

```text
http://localhost:3005/create-password?token=<url-encoded-token>
```

Or verify the legacy redirect path:

```text
http://localhost:3005/reset-password?token=<url-encoded-token>
```

Expected result:

- `/reset-password` redirects to `/create-password`
- the create-password form renders

### 2.9 Submit the new password

On `/create-password`:

- fill the new password
- fill the confirm password
- submit

Expected result:

- success state appears
- `Back to login` points to `/login`

### 2.10 Sign in with the new password

Open `/login` again and use:

- the same email
- the newly created password

Expected result:

- sign-in succeeds

This final sign-in is mandatory. Do not stop at the create-password success page.

## Control-Panel API Checks

These are useful for isolating FE issues from backend issues.

### Invitation request

```bash
curl -s -X POST http://localhost:3005/api/control-panel/invitations/request \
  -H 'Content-Type: application/json' \
  --data '<payload>'
```

Expected result:

- `status: success`
- token and link returned

### Invitation resend request

```bash
curl -s -X POST http://localhost:3005/api/control-panel/invitations/request \
  -H 'Content-Type: application/json' \
  --data '{
    "email": "user@example.com"
  }'
```

Expected result:

- `status: success`
- no token is returned to FE
- `MH-user` reissues a new activation link if an invitation already exists for that email
- if `TEAMS_WEBHOOK_URL` is configured, the real Teams channel receives the new activation link

### Sign-in

```bash
curl -s -X POST http://localhost:3005/api/control-panel/auth/signin \
  -H 'Content-Type: application/json' \
  --data '{
    "email": "user@example.com",
    "password": "Password123!"
  }'
```

Expected result:

- sign-in succeeds and returns tokens

### Password-reset request

```bash
curl -s -X POST http://localhost:3005/api/password-reset/request \
  -H 'Content-Type: application/json' \
  --data '{
    "email": "user@example.com"
  }'
```

### Password-reset validate

```bash
curl -s -X POST http://localhost:3005/api/password-reset/validate \
  -H 'Content-Type: application/json' \
  --data '{
    "token": "<token>"
  }'
```

### Password-reset confirm

```bash
curl -s -X POST http://localhost:3005/api/password-reset/confirm \
  -H 'Content-Type: application/json' \
  --data '{
    "token": "<token>",
    "password": "NewPassword123!"
  }'
```

## Playwright CLI Workflow

Use this interaction loop during browser verification.

```bash
"$PWCLI" open http://localhost:3005/login -s auth-run
"$PWCLI" -s auth-run snapshot
"$PWCLI" -s auth-run click e35
"$PWCLI" -s auth-run snapshot
```

Rules:

- always snapshot before using refs
- re-snapshot after navigation or major DOM changes
- use separate sessions for parallel flows if needed

Recommended session names:

- `auth-dev`
- `auth-local`
- `auth-reset`
- `auth-verify`

## What Counts As Passing E2E

The flow is only considered fully passed when all of these are true in the same run:

1. `Forgot password` navigation from `/login` works in the browser
2. invitation request succeeds
3. account activation with a real token succeeds
4. sign-in with the activated account succeeds
5. expired invitation resend succeeds from the real `/account-activation` resend page
6. forgot-password request succeeds
7. a real password-reset token is obtained
8. `/reset-password?token=...` redirects to `/create-password?token=...`
9. create-password submit succeeds
10. sign-in with the newly created password succeeds

If Teams delivery is in scope for the run, also require:

11. the resend invitation message arrives in the target Teams channel

If any step is inferred but not actually performed, the run is not full E2E.

## Known Issues To Watch

### Old password-reset tokens become invalid

If forgot-password is requested multiple times for the same email, older tokens can become invalid immediately.

Always use the latest token from the logs.

### Dev web may require preview auth

The deployed dev website may be protected by Basic Auth. If so:

- use a browser session that already has access
- or use the local web app against the dev backend for smoke verification

### Local-only harness is not product behavior

The local in-memory `MH-user` harness exists only to unblock FE verification.

Do not treat it as production-like persistence behavior.

## Recommended AI Agent Workflow

If an AI agent is asked to verify auth E2E, it should follow this exact order:

1. read this document
2. run `type-check` and `lint:migration`
3. start local `MH-user` if full-token E2E is required
4. start local web against `MH-user`
5. optionally start local web against dev backend for smoke verification
6. verify route navigation from the browser first
7. use control-panel APIs only to generate disposable tokens and isolate failures
8. complete the browser flow all the way through final sign-in
9. include the expired invitation resend page in local full-token runs
10. report only what was actually executed
11. call out any step that relied on a local-only harness
12. call out whether Teams delivery was actually proven or only the resend API path was proven

## Reporting Template

Use this structure when summarizing a run.

```md
# Auth E2E Result

## Environment
- web: `http://localhost:3005`
- api: `http://127.0.0.1:50860`
- mode: local full-token E2E

## Passed
- login route loaded
- invitation request succeeded
- account activation succeeded
- sign-in with the activated account succeeded
- expired invitation resend succeeded from `/account-activation`
- forgot-password navigation worked from the real login page
- forgot-password request succeeded
- create-password completed with a real token
- sign-in with the new password succeeded

## Failed
- Teams channel did not receive the resend invitation message

## Notes
- used local-only `MH-user` harness
- latest reset token was taken from `MH-user` logs
- if Teams delivery was not tested, say whether `TEAMS_WEBHOOK_URL` was missing or intentionally omitted
```

## Current Verified Baseline

This playbook has already been exercised successfully with:

- local web against dev backend for smoke verification
- local web against local `MH-user` harness for full-token E2E

Verified real-browser outcomes included:

- `Forgot password` click from `/login` navigated correctly
- account activation redirected away from the expired/resend screen after successful submit
- `/reset-password?token=...` redirected to `/create-password?token=...`
- create-password submission reached the success state
- final sign-in with the new password succeeded

