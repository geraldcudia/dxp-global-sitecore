# DEV-1819 - API icon URL fallback

## Scope

- Align API-backed icon rendering with the DAB icon payload shape.
- Support nested API icons shaped as `icon: { id, url }`.
- Preserve URL fallback rendering when an API icon id is not present in the generated frontend icon registry.
- Sync API specs and generated models from the latest DAB/user OpenAPI definitions.
- Document the icon rendering convention for future agents.

## Technical Decisions

- Use `DynamicIcon` as the default render path for API-backed icons.
- Resolve API icon ids first through the generated icon registry.
- Always pass the API icon URL as the `DynamicIcon` `url` fallback.
- Normalize nested API payloads into `iconId` and `iconUrl` at adapter/rendering boundaries.
- Keep generated API files under `rendering/src/MH-web-core/sdk-api/src/generated/*` generated-only.

## File List

- `rendering/AGENTS.md`
- `rendering/src/MH-web-core/ui-kit/src/assets/icons/README.md`
- `rendering/src/MH-web-core/sdk-api/src/booking-your-stay-api.ts`
- `rendering/src/components/MHBooking/MHBookingYourStay.tsx`
- `rendering/src/MH-web-core/ui-kit/src/components/layout/*`
- `rendering/src/MH-web-core/ui-kit/src/components/sections/ServiceList/*`
- `rendering/src/MH-web-core/ui-kit/src/components/ui/BookingDetail/*`
- `rendering/src/MH-web-core/ui-kit/src/components/ui/BookingSummary/*`
- `rendering/src/MH-web-core/ui-kit/src/components/ui/RoomTypeModal/*`
- `rendering/src/MH-web-core/ui-kit/src/components/ui/SummaryCard/*`
- `rendering/src/MH-web-core/sdk-api/src/specs/*`
- `rendering/src/MH-web-core/sdk-api/src/generated/*`

## Verification Performed

- `npm run sync-api`
- `npm run type-check`
- Targeted ESLint on changed runtime/UI-kit files
- `npm run cutover:verify`
- `npm run api:verify`
- DAB API icon fallback audit against generated icon registry for fetchable no-param GET endpoints

