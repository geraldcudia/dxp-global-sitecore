# DEV-1831 Owner Benefits Tier Glance

## Scope

- Add the Owner Benefits "Tier benefits at a glance" UI to the internal dashboard owner benefits dev page.
- Match the provided Figma desktop comparison table and mobile tier-card carousel behavior.
- Keep the component reusable in the MH UI kit before Sitecore rendering integration.

## Technical Decisions

- Added a new UI-kit component under `TierBenefitsAtAGlance`.
- Reused the existing `TierName` and exported `TierBadgeIcon` from `YourTierBenefits` for consistent tier identity.
- Used `embla-carousel-react`, already present in the project, for mobile drag/swipe behavior.
- Added inline decorative mobile tier-card vector backgrounds based on the supplied SVG, using unique gradient IDs per card.
- Wired the component into the current internal dashboard owner benefits dev page only; no Sitecore rendering wrapper was added yet.

## File List

- `rendering/src/MH-web-core/ui-kit/src/components/ui/TierBenefitsAtAGlance/tier-benefits-at-a-glance.tsx`
- `rendering/src/MH-web-core/ui-kit/src/components/ui/TierBenefitsAtAGlance/tier-benefits-at-a-glance.stories.tsx`
- `rendering/src/MH-web-core/ui-kit/src/components/ui/TierBenefitsAtAGlance/index.ts`
- `rendering/src/MH-web-core/ui-kit/src/components/ui/YourTierBenefits/your-tier-benefits.tsx`
- `rendering/src/MH-web-core/ui-kit/src/components/ui/index.ts`
- `rendering/src/app/[site]/[locale]/dashboard/_components/DashboardOwnerBenefitsDraft.tsx`

## Verification

- `npm run type-check`
- Targeted ESLint for changed UI-kit and dev page files
- Playwright desktop verification at `1600x1200`
- Playwright mobile verification at `375x812`, including horizontal drag from Jade to Ruby/Diamond

