# Booking Confirmation Mobile Responsive + ConfirmationCard Cleanup

## Scope
Add mobile web responsive support to all Booking Confirmation components using Tailwind mobile-first prefixes (`< md` = mobile target), without regressing desktop. Clean up `ConfirmationCard.tsx` to be a thin Sitecore wrapper that renders `BookingConfirmationContainer` instead of its own HTML.

## Part A — ConfirmationCard.tsx cleanup
`rendering/src/components/ConfirmationCard/ConfirmationCard.tsx`
- Rewrote as thin Sitecore wrapper: maps Sitecore fields to `BookingConfirmationContainerProps` and renders `<BookingConfirmationContainer>` instead of its own HTML.
- Removed `ConfirmationCardSkeleton`, `ConfirmationCardInner`, `renderEditableField`, and all inline HTML markup (~200 lines removed).
- Kept `FALLBACKS` with all label fallbacks + Figma mock image URL as `backgroundImage` placeholder.
- Kept `useSearchParams()` for dynamic bookingId/email/destination.
- Summary/Payment/Loyalty fall back to container's mock defaults.

## Part B — BookingConfirmationBanner mobile
- Root: `aspect-[375/428] md:h-[400px] md:aspect-auto` (375x428 mobile ratio).
- Eyebrow: `pt-6 md:pt-[40px]`. Content: `px-4 md:px-[48px]`.
- Title: `text-[54px] md:text-display-xl`, `leading-[60px] md:leading-[86px]`.

## Part C — BookingConfirmationSummary mobile
- Root: `py-6 md:py-10`.
- Columns row: `flex flex-col gap-6 md:flex-row md:gap-3` (stack vertically on mobile).
- SummaryColumn: label left (`shrink-0`), value+subtitle right (`items-end md:items-start text-right md:text-left`); restores column layout at `md:`.

## Part D — BookingConfirmationPaymentSummary mobile
- Root: `py-6 md:py-10`.
- Two-card row: `flex flex-col gap-4 md:flex-row md:items-stretch md:gap-3` (stack vertically on mobile).
- Each card: `w-full md:flex-1`.

## Part E — BookingConfirmationLoyaltySummary mobile
- Root: `px-4 py-6 md:px-[17px] md:py-[49px]`.
- Stat row gap: `gap-4 md:gap-8`. Tier items: `w-16 md:w-20`. Tier dot: `size-6 md:size-8`.
- ProgressBar: `left-8 md:left-10 right-4 md:right-6 top-[12px] md:top-[15px]`.
- Stat amount: `text-[24px] md:text-[30px]`. CTA label: `text-sm md:text-base`.

## Part F — Container mobile gutters
- Inner wrapper: `px-4 md:px-0` (16px mobile gutters, zero desktop).

## Files changed
- `rendering/src/components/ConfirmationCard/ConfirmationCard.tsx`
- `rendering/src/mh-web-core/ui-kit/src/components/atoms/BookingConfirmationBanner/BookingConfirmationBanner.tsx`
- `rendering/src/mh-web-core/ui-kit/src/components/atoms/BookingConfirmationSummary/BookingConfirmationSummary.tsx`
- `rendering/src/mh-web-core/ui-kit/src/components/atoms/BookingConfirmationPaymentSummary/BookingConfirmationPaymentSummary.tsx`
- `rendering/src/mh-web-core/ui-kit/src/components/atoms/BookingConfirmationLoyaltySummary/BookingConfirmationLoyaltySummary.tsx`
- `rendering/src/mh-web-core/ui-kit/src/components/molecules/BookingConfirmationContainer/BookingConfirmationContainer.tsx`

## Verification
- `npx eslint` on all 6 files — 0 errors (1 pre-existing unused-import warning in LoyaltySummary).
- `npx tsc --noEmit` — no errors in touched files.
- No horizontal scroll introduced — all sections stack vertically on mobile.
