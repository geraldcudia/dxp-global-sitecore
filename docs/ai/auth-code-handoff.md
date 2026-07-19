# Auth-Code Handoff

This doc captures the current MH auth-code handoff model for cross-channel and cross-domain sign-in work.

Use this doc when the task involves any of the following:

- `sign-in-with-auth-code`
- cross-domain login handoff
- China `.cn` to Global `.com` booking entry
- Mobile App or WeChat Mini Program opening MH web in WebView
- staff impersonation or Echo handoff

## External References

- Confluence: [MH Web Login with Auth Code](https://MHit.atlassian.net/wiki/spaces/CDP1/pages/1070891035/MH+Web+Login+with+Auth+Code)
- Confluence: [Login code API - Allow interoperability between App/Mini-program and Web](https://MHit.atlassian.net/wiki/spaces/CDP1/pages/1072562177)

## Canonical Terms

- Prefer `auth-code handoff` over `login without code`
- Prefer `short-lived auth code` over `token in URL`
- Public web entry route is `/sign-in-with-auth-code`
- Legacy `/signin-with-token` and `/sign-in-with-token` paths are compatibility aliases, not the preferred public wording

## Supported Modes

The current design supports two source modes that converge on the same frontend handoff route:

1. Mobile App / WeChat Mini Program login code
2. Staff impersonation (Echo)

In both modes, the source system requests a short-lived code from BFF, then opens MH web through `/sign-in-with-auth-code`, and the web app exchanges that code for tokens, validates profile state, creates the web session, and redirects to the requested callback URL.

## Login Clients And Modes

Use this matrix to distinguish source clients, web entry routes, and frontend login modes.

| Source client | User state before web entry | Upstream contract | Web entry | Frontend mode |
| --- | --- | --- | --- | --- |
| Normal web user | Not signed in to MH web | `POST /v1/signin?method=password` through the credentials provider | `/login` | `existing-account` |
| Web social login user | Not signed in to MH web | `GET /api/auth/social/start?method=<provider>` starts `POST /v1/signin?method=<provider>` upstream | `/login` then `/login/social-callback` | `existing-account` |
| Invited or activating web user | Has invitation token | `POST /v1/signin?method=password` with `invitationToken`, or social invitation start with `invitationToken` | `/login?mode=account-activation&token=...` | `account-activation` |
| Mobile App WebView | Already authenticated in Mobile App | `POST {base_url}/user/{version}/auth/login-code` with app bearer token | `/sign-in-with-auth-code?code=...&callbackUrl=...` | auth-code handoff |
| WeChat Mini Program WebView | Already authenticated in Mini Program | `POST {base_url}/user/{version}/auth/login-code` with Mini Program bearer token | `/sign-in-with-auth-code?code=...&callbackUrl=...` | auth-code handoff |
| Staff or Echo impersonation | Internal staff/support source creates delegated sign-in | Staff impersonation or Echo flow creates a short-lived code through BFF | `/sign-in-with-auth-code?code=...&callbackUrl=...` | auth-code handoff |
| Legacy handoff links | Depends on upstream source | Compatibility path for older token/code handoff links | `/signin-with-token` or `/sign-in-with-token` | compatibility alias; prefer `/sign-in-with-auth-code` |

Important distinction:

- `WeChat Mini Program WebView` is a source client for auth-code handoff.
- `wechat` is also a supported social login provider method.
- Do not treat those as the same flow. Mini Program WebView enters web with a short-lived code after upstream authentication; WeChat social login starts from the web login page as a provider-based sign-in.

Supported social provider methods in the frontend social-start route are:

- `google`
- `facebook`
- `linkedin`
- `apple`
- `yahoo`
- `yahoojapan`
- `wechat`
- `weibo`

## Meeting Context For China And Global Domains

The current working business direction discussed in meetings is:

- keep `anantaravacationclub.com.cn` as the China-facing domain to leverage the existing ICP filing
- use Cloudflare and related infra controls to redirect China traffic from `minorvacationclub.com` to the `.cn` experience
- keep subsequent informational pages on the China domain and China-hosted stack
- send booking and other transactional journeys back to the Global domain `minorvacationclub.com`
- preserve a seamless logged-in experience between the China site and the Global booking journey through auth-code handoff

This means the auth-code handoff is the key bridge between the China content experience and the Global transactional experience.

## Current Repo Implementation

Relevant runtime and ticket files in this repo include:

- `rendering/src/app/sign-in-with-auth-code/page.tsx`
- `rendering/src/app/[site]/[locale]/sign-in-with-auth-code/page.tsx`
- `rendering/src/app/[site]/[locale]/signin-with-token/SignInWithTokenClient.tsx`
- `rendering/src/app/[site]/[locale]/control-panel/ControlPanelClient.tsx`
- `rendering/src/middleware.ts`
- `rendering/docs/tickets/DEV-1814-sign-in-with-auth-code-handoff.md`
- `rendering/docs/tickets/DEV-1490-impersonate-signin-with-token.md`
- `rendering/docs/tickets/NO-TICKET-impersonate-short-code-handoff.md`

Current runtime behavior:

- canonical public route is `/sign-in-with-auth-code`
- root entry redirects into site/locale-aware `/{site}/{locale}/sign-in-with-auth-code`
- frontend exchanges the code through local route `/api/auth/signin-with-token/exchange`
- frontend validates profile state through `/api/auth/signin-with-token/validate`
- frontend creates the web session via NextAuth and then redirects to the resolved callback target

## Important Constraint In Current Frontend

The current frontend normalizes redirect targets to same-origin relative URLs only.

Implication:

- same-origin booking redirects on the target domain are supported
- cross-origin callback redirects are intentionally rejected by the current frontend

For the China-to-Global journey, the supported pattern is:

1. the China-side source obtains a short-lived auth code from BFF
2. the source sends the user into the Global site handoff route
3. the Global site creates the Global web session
4. the Global site redirects to a Global booking path on the same origin

Do not assume the current implementation supports creating a `.com` session and then redirecting back out to a different origin as part of the same callback flow.

## Mobile App And WeChat Mini Program Details

From the current BFF design:

- source: Mobile App or WeChat Mini Program
- API: `POST {base_url}/user/{version}/auth/login-code`
- auth: `Authorization: Bearer <token>`
- response: short-lived `code`
- caller responsibility: build the final WebView URL

Expected pattern:

`/sign-in-with-auth-code?code=...&callbackUrl=...`

The client app or Mini Program owns the target callback URL because booking pages can require dynamic query string values such as booking identifiers.

The web frontend, not the app or Mini Program, is responsible for:

- exchanging the code
- validating the returned tokens and profile
- creating the web session

## Staff Impersonation And Echo Details

The other supported source mode is staff impersonation through Echo or related internal tooling.

That flow uses the same frontend handoff route after BFF creates the code.

Keep the source-mode distinction clear:

- Mobile App / WeChat Mini Program login code is a user-token-based source flow
- Staff impersonation is an internal or support-source flow

They share the same frontend handoff destination, but they are not the same upstream request contract.

## Guidance For Future Work

When discussing this flow with stakeholders or in project notes:

- say `auth-code handoff`
- say `short-lived auth code`
- say `seamless login between China site and Global booking`
- avoid describing it as passing raw tokens in the URL
- avoid saying the existing flow supports arbitrary cross-origin callback redirects unless that behavior is intentionally implemented later

When changing runtime behavior in this area:

- update this doc if the supported source modes or domain assumptions change
- update the related ticket doc under `rendering/docs/tickets/`
- verify whether callback handling remains same-origin or is being intentionally expanded

