# Environment Quirks

These notes capture local environment behavior that can confuse AI agents during dashboard and Sitecore UI work.

## Local server expectations

- UI iteration is normally done against `http://localhost:3000`
- During active development, the user typically expects `localhost:3000` to be `next dev`
- If a build or production server run changes that state, restore the local dev server before finishing

## Build vs dev behavior

- `npm run build` can leave generated artifacts behind
- stale `.next` output can cause misleading route or page-data errors
- if a build failure looks inconsistent with source code, consider clearing `.next` and rebuilding

Do not assume a route problem is a code bug before checking whether the artifact state is stale.

## Generated files

Treat these carefully:

- `rendering/.sitecore/*` is generated and may change when dev/build/codegen runs
- include those changes only when they are intentional and required by the task

If `.sitecore/*` changed only because the app was started or built, do not commit those files by default.

## Verification artifacts

- `output/` is often used for screenshots and temporary verification assets
- do not commit `output/` unless the user explicitly asks for those files to be kept

## Browser verification

- Playwright verification is useful for desktop and mobile checks
- if a preferred browser bundle is unavailable locally, Chromium viewport verification is an acceptable fallback
- when verifying responsive UI, call out when the fallback browser/profile was used

## Shared dev environment

- Shared MH dev site: `https://MH-dev.nprd.anantaravacationclub.com/`
- This environment is protected by basic auth.
- Do not commit basic auth credentials to tracked docs, scripts, or source files.
- For local/browser automation, keep credentials in ignored local environment variables, for example:
  - `MH_DEV_BASIC_AUTH_USER`
  - `MH_DEV_BASIC_AUTH_PASSWORD`

When verifying this environment, pass credentials from local/private context only. Do not print the password in logs or final responses.

## Known environment hosts

Use this table as the current host context when discussing public web, Sitecore preview/rendering hosts, and Content Hub asset URLs. Keep unknown values as `TBD` instead of guessing.

| Env | Public web | Preview web | Content Hub asset URL |
| --- | --- | --- | --- |
| Dev | `https://MH-dev.nprd.anantaravacationclub.com/` | `https://xmc-misquaredli0442-MHweb77ee-dev0786.sitecorecloud.io/` | `https://msl-q-001.sitecorecontenthub.cloud` |
| UAT | `TBD` | `TBD` | `TBD` |
| Production | `TBD` | `TBD` | `TBD` |

Content Hub public asset URL examples:

- MH Content Hub: `https://msl-q-001.sitecorecontenthub.cloud/api/public/content/e6be223088b84cc985c7b6163a23d915?v=92d7b3cd`
- Mock/training sample: `https://dd-training-1.sitecoresandbox.cloud/api/public/content/b042b2ec0f3d4cd28258a2cd3b5caa58?v=d3f34710`

`MHImage` detects Content Hub URLs through `NEXT_PUBLIC_CONTENTHUB_BASE_URL` or `CONTENTHUB_BASE_URL`; if neither is set, the code default is `https://msl-q-001.sitecorecontenthub.cloud`. `dd-training-1.sitecoresandbox.cloud` is a mock/training host seen in older BFF/sample data. If an API still returns `dd-training-1` while the configured Content Hub base URL is `msl-q-001`, `MHImage` will render the image but will not generate Content Hub transformation `srcset` for it.

## Sitecore page placement

- a component can be correct on `/components-list/...` while the real page still looks empty
- that often means the Sitecore page item does not yet contain the rendering
- do not create a new code route just because the real page is blank

## Dashboard-specific reminder

- `/dashboard/*` pages are commonly Sitecore-authored pages
- the rendering component usually lives in `rendering/src/components/MHDashboard/*`
- the richer page UI often lives in `rendering/src/app/[site]/[locale]/dashboard/_components/*`

Verify ownership first, then edit the correct layer.

