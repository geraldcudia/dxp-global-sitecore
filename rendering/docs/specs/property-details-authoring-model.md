# Property Details Authoring Model

## Purpose

Define a clear authoring and integration model for the Property Details experience so all teams (Sitecore, FE, BE/BFF, Mobile, WeChat) implement consistently.

## Core decisions

1. Property Details uses one dynamic wrapper page, not one page per hotel.
2. BFF is the single source of truth for dynamic content aggregation.
3. Inline editing is limited to static labels/text in Sitecore-managed components.
4. Dynamic hotel data and media are edited at the source system (Content Hub or dedicated CMS forms), not inline on page.

## Definitions

### Static page/component

- Manually created/configured in Sitecore.
- Supports inline editing in Sitecore Experience Editor.
- Typical use: static labels/text such as section titles.

### Dynamic page/component

- Data comes from BFF aggregation (Sitecore GraphQL + Content Hub + MH systems).
- Does not support inline editing for dynamic payload sections.
- Content updates happen in upstream systems (Content Hub or dedicated CMS forms).

## Wrapper page approach

- Canonical route pattern: `/properties/{property_id}`.
- Do not create separate pages for each property (for example 500 pages).
- Wrapper page can contain:
  - static components (inline-editable labels/text)
  - dynamic components (BFF-driven data blocks)

## Data source matrix (Property Details)

| Page area | System of record | Delivery path to FE | Inline editable on page |
|---|---|---|---|
| Hotel basic info + media (banner/gallery/description) | Sitecore Content Hub | BFF aggregation | No |
| Experiences at the resort | Seekda / property service | BFF API | No |
| Experiences around property (POI redemption) | Echo (list) + CMS (content/geolocation) | BFF API (location-based query) | No |
| Dynamic map (hotel + nearby POI) | Seekda (hotel coordinates) + CMS (POI coordinates) | BFF API | No |
| Owner Stories | CMS form/content tagged by Property ID | BFF API | No |
| FAQ + destinations around location | BFF (city-level lookup + CMS thumbnail mapping) | BFF API | No |
| Static labels (for example section headings) | Sitecore datasource fields | Sitecore SDK rendering | Yes |

## Integration approach by channel

- Web: Sitecore SDK for static labels + BFF API for dynamic content.
- Mobile: BFF API only.
- WeChat: BFF API only.

## Editorial rules

- Do not allow inline editing for dynamic hotel/media payload blocks.
- For dynamic updates, content authors must update:
  - Content Hub (media and hotel content), or
  - designated CMS forms (for example Owner Stories).
- Ensure property tagging and geolocation metadata are correct for dynamic matching.

## Client communication notes

- Clarify that Property Details is dynamic and centrally managed.
- Explain why inline editing is intentionally restricted for dynamic blocks:
  - reduces mapping complexity
  - avoids content drift across channels
  - keeps Web/Mobile/WeChat consistent through one BFF payload

