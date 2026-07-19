# Sitecore Authoring Model

This repository mixes Sitecore-owned pages with code-owned utility routes. Do not assume all routes should be created in code.

## Sitecore-Owned Pages

Most production pages are authored in Sitecore and rendered through the shared layout shell.

Implications:

- A page usually needs to be created in Sitecore, not as a new Next.js page file
- A component usually needs to be placed onto the page in Sitecore placeholders
- An empty route does not automatically mean a missing page file in code

## Code-Owned Routes

Some routes do exist primarily for engineering workflows, such as:

- `components-list/*`
- explicit `dev/*` routes
- dashboard page-local helpers and state files under `rendering/src/app/...`

These do not replace Sitecore-authored production pages.

## Rendering Ownership

Treat these locations differently:

- `rendering/src/components/*`: real Sitecore renderings mapped to Sitecore components
- `rendering/src/app/*`: route handlers, page shells, draft UIs, dev pages, state helpers, code-owned support files

If the user refers to the “Sitecore component”, start by checking `rendering/src/components/*`.

## Before Creating a New Page in Code

Confirm all of the following first:

1. The route is intended to be code-owned rather than Sitecore-authored
2. The page does not already exist in Sitecore
3. The missing output is not just caused by the rendering not being placed on the Sitecore page

If the request is a normal business page or dashboard page, assume Sitecore ownership unless the user explicitly says otherwise.
