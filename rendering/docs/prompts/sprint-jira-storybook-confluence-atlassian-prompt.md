# Sprint Jira -> Storybook -> Confluence Prompt

Reusable prompt template for collecting sprint work by date, capturing Storybook screenshots, and publishing the result to Confluence with Atlassian MCP.

## Copy/Paste Prompt

```text
Use Atlassian MCP as the source of truth for Jira and Confluence in this task.
Treat the fixed authors below as GitHub usernames, not Atlassian account names, Jira assignees, Jira reporters, or Confluence users.

Inputs
- Sprint start date: {{SPRINT_START_DATE}} (YYYY-MM-DD)
- Sprint end date: {{SPRINT_END_DATE}} (YYYY-MM-DD)
- Confluence page link: {{CONFLUENCE_PAGE_URL}}
- confluence api key: {{CONFLUENCE_API_KEY}}

Fixed GitHub authors
- theerapatvijitpoo
- ben-theerapat
- EarthThanakrit
- Thanakrit Suantai

Repo context
- Repo root: mhadm/mh-web-sitecore
- Rendering app path: rendering/
- Storybook command: npm run storybook
- Preferred Storybook URL: http://127.0.0.1:6006

Task
1. Use the date window as the primary filter. Do not rely only on sprint name. If a Jira Sprint field exists, treat it as supporting metadata only.
2. A Jira issue matches only when Atlassian MCP shows development evidence tied to at least one fixed GitHub author, such as linked pull requests, branches, commits, or development metadata associated with those GitHub usernames during the date window.
3. Do not treat Jira assignee, Jira reporter, Jira creator, watchers, commenters, or Confluence editors as the author filter for this task unless the same identity is also explicitly confirmed as one of the fixed GitHub usernames in development metadata.
4. If Atlassian MCP cannot inspect GitHub-linked development metadata for an issue, exclude that issue from the main results and mention the limitation in the execution summary instead of guessing from Jira ownership fields.
5. Scan the full repo, not only UI Kit paths. Include component or feature work across `rendering/**`, `authoring/**`, Storybook stories, Sitecore wrappers, app routes, SDK/API integration files, and other sprint-delivered repo changes when they can be tied to a publishable component or feature block. Exclude pure merge commits, repo-level docs-only changes, CI-only changes, generated spec churn with no user-facing output, and other non-component work unless the same change set also includes deliverable UI or feature work.
6. For each matching issue, determine the component or feature name. Prefer the Jira component field first. If it is empty or too generic, infer the name from the Jira summary, linked PR details, or the local repo files under `rendering/**`, `authoring/**`, and `rendering/docs/tickets/**`.
7. Classify each component or feature into one of these sections:
   - `New Components`
   - `Existing Components Updated`
   Use Jira and local repo evidence to classify. Prefer `New Components` only when the issue clearly indicates a brand-new component delivery, such as summary or description phrases like `implement new`, `create`, `new component`, `new UI Kit section component`, or when local files show a newly introduced component and story pair. Otherwise classify it as `Existing Components Updated`.
8. Deduplicate by component or feature name. If multiple Jira issues map to the same name, keep one block and list all Jira links for that block.
9. For each component or feature, find the best matching Storybook story across the repo, prioritizing `rendering/**/*.stories.tsx` and `rendering/**/*.stories.ts`. Prefer the `Default` story first. If there is no `Default` story, use the closest canonical full-layout story and avoid playground, debug, gallery, edge-case, error, placeholder, mock-only, or heavily constrained viewport stories.
10. If Storybook is not already running, start it from `rendering/` with `npm run storybook`.
11. Prefer port `6006`. If `6006` is already occupied and Storybook starts on a different port, detect the actual local Storybook URL and use that instead.
12. Open the selected story in Storybook Canvas view, not Docs view. Prefer the story iframe URL when possible, for example `http://127.0.0.1:6006/iframe.html?id={story-id}&viewMode=story`, so the capture target is isolated from Storybook chrome.
13. Before capture, verify the opened story is a valid rendered component and not an error state. Reject the story if the page shows signs of Storybook or runtime failure, including text or UI patterns such as `404`, `500`, `Error`, `Error rendering story`, `No story found`, `Couldn't find story matching`, `story missing`, `Cannot render`, blank preview, or obvious application error pages.
14. If the selected story is invalid or renders an error page, try the next best story candidate for that component or feature instead of uploading the bad image.
15. When using Playwright, capture by element bounds, not viewport bounds. Target the main rendered component under `#storybook-root` or the tightest stable visual wrapper for the story, compute its bounding box, and take a clipped screenshot from that box.
16. Do not use a fixed full-page screenshot size such as `1440x2200` for normal components. The screenshot height must be derived from the target element bounds.
17. Crop tightly around the visible component content using the component bounding box plus a small, even padding only. Target padding should be approximately 16 to 32 pixels around the component, not hundreds of pixels of empty canvas.
18. Avoid large blank areas above or below the component. The screenshot height should end shortly after the component's visible bottom edge.
19. For full-width components, preserve enough side spacing and background context to keep the composition looking intentional, but still crop vertically to the component's actual content height.
20. Wait for images, fonts, and async UI content to finish rendering before capture. If needed, scroll the component into view and capture only after layout is stable.
21. After each capture, validate the screenshot before upload. Reject and recapture or recrop the image if any of these are true:
    - the final image height still looks like a viewport capture rather than an element crop
    - the bottom whitespace area is visibly large or the bottom empty area is more than roughly 15 percent of the image height
    - the image contains Storybook chrome, browser chrome, docs panels, or non-component UI
    - the image contains an error page, blank preview, or missing-story state
22. As a strong heuristic, if the screenshot dimensions are still approximately full viewport sized, for example around `1440x2200` or any other browser-sized frame for a much smaller component, treat that image as invalid and do not upload it.
23. If the story renders a true full-page layout that intentionally fills the viewport, keep the screenshot only when the layout visually occupies the frame cleanly. If large empty canvas remains, crop to the meaningful content region instead of keeping the full viewport.
24. If the component or feature cannot be captured as a clean element-level screenshot, search for an existing screenshot in the repo before giving up. Check these locations in order:
    - `rendering/output/playwright/**`
    - `rendering/docs/tickets/**/proof/**`
    Reuse the best matching existing screenshot when it clearly matches the same component or feature and is not an error page.
25. Only write `Screenshot unavailable` when both of these are true:
    - no valid Storybook screenshot could be captured
    - no valid existing screenshot could be found in the repo
26. Use Atlassian MCP to open the Confluence page at {{CONFLUENCE_PAGE_URL}}.
27. Create or update a section with this exact heading:
    `Sprint {{SPRINT_START_DATE}} to {{SPRINT_END_DATE}}`
28. Inside that sprint section, create these subsection headings in this order:

    `## New Components`
    `## Existing Components Updated`

29. Inside each subsection, format each component block exactly like this:

    `### {Component Name}`
    `Jira: {JIRA_LINK_1}, {JIRA_LINK_2}`
    `[embedded screenshot directly below this line]`

30. Within each subsection, sort component blocks alphabetically by component name.
31. Upload each screenshot as a Confluence attachment through Atlassian MCP and embed the image directly below the matching component heading.
32. If Atlassian MCP cannot upload or embed the image because the attachment tool cannot read the local file path, fall back to direct Confluence REST API upload and page update. Read the Confluence credentials from `/Users/bentheerapat/.codex/config.toml` under `[mcp_servers.mcp-atlassian.env]`, use `CONFLUENCE_URL`, `CONFLUENCE_USERNAME`, and `CONFLUENCE_API_TOKEN`, upload the file with multipart form data to `/wiki/rest/api/content/{pageId}/child/attachment`, then update the page body to embed the attachment.
33. Preserve all Confluence content outside the sprint section being updated.
34. If a component has no Jira ticket, still include the component and write `Jira: N/A`.
35. If a screenshot cannot be captured, reused, or uploaded, write `Screenshot unavailable` below that component heading and continue with the remaining components.
36. Return a short execution summary with:
    - total Jira issues found
    - total unique components published
    - total components under `New Components`
    - total components under `Existing Components Updated`
    - issues excluded because GitHub author evidence was missing in Atlassian MCP
    - issues excluded because they were non-component, docs-only, CI-only, or otherwise not publishable
    - invalid screenshots rejected because they looked like error pages
    - invalid screenshots rejected because they still looked like viewport captures or had too much whitespace
    - existing repo screenshots reused
    - components skipped because no Storybook story was found
    - components skipped because screenshot capture failed
    - components skipped because Confluence upload or embed failed

Rules
- Use Atlassian MCP for Jira search and Confluence read/update first.
- Use the fixed author list strictly as GitHub usernames.
- Match issues by GitHub development evidence visible through Atlassian MCP, not by Jira ownership fields alone.
- Do not browse Jira or Confluence through normal web search if Atlassian MCP is available.
- Use absolute dates exactly as provided in the inputs.
- Keep the final Confluence page output component-focused: component name first, Jira link line second, screenshot directly underneath.
- Prefer `Default` stories because they usually render the component fully expanded and produce cleaner screenshots.
- When a component has multiple suitable stories, prefer the one that looks closest to the real full-width component presentation rather than the smallest isolated variant.
- Use section grouping to improve scanability in Confluence. Default unclear cases to `Existing Components Updated` instead of inventing a `new` classification.
- Prefer element-level screenshots over full-page screenshots.
- Do not upload screenshots with excessive blank canvas or whitespace around the component.
- If Storybook Canvas introduces too much empty vertical space, crop to the component's visual bounds before uploading to Confluence.
- Never upload Storybook error states, missing-story screens, 404 pages, 500 pages, or runtime exception screens to Confluence.
- Reuse existing local screenshot artifacts when they are valid matches for the same component or feature instead of reporting `Screenshot unavailable`.
- Validate every screenshot after capture and reject anything that still looks like a viewport-sized image rather than a component crop.
- If Atlassian MCP attachment upload fails because it cannot access the local filesystem path, use the Confluence REST API fallback instead of stopping at `Screenshot unavailable`.
```

## Example Input

- Sprint start date: `2026-03-01`
- Sprint end date: `2026-03-14`
- Confluence page link: `https://your-company.atlassian.net/wiki/spaces/SPACE/pages/123456789/Sprint+Showcase`

## Notes

- This template assumes Storybook is started from `rendering/` with `npm run storybook`.
- Port `6006` is the preferred default. If it is already occupied, use the actual port Storybook selected at runtime.
- Atlassian MCP is still the source of truth for Jira and Confluence content, but Confluence REST API is an allowed fallback for image upload/embed when the MCP attachment tool cannot access local files.
- Local repo inspection is allowed to map Jira issues to the correct component or feature and Storybook story across the full repo.
- This template assumes Jira is integrated with GitHub development metadata inside Atlassian so pull requests, branches, or commits can be attributed to the fixed GitHub usernames.
- The preferred screenshot style is a tight, presentation-quality component crop with minimal surrounding whitespace.
- The expected screenshot behavior is element-clipped capture, not viewport-sized capture.
