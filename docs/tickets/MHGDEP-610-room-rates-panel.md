# MHGDEP-610: Room Rates Panel Integration

## Summary

This document outlines the implementation of the Room Rates panel (modal-drawer) in the `PropertyDetail` component. This panel is displayed when a user clicks the "SHOW ALL RATES" button on any room card. It displays multiple highly detailed room rate packages based on the Figma design ("Room rates", node `1006:23028`), allowing users to compare different rates (refundable/non-refundable, payment types), toggle Minor Discovery member-only rates, and select optional add-ons like breakfast in an interactive, dynamic checkout-like environment.

## Technical Details

### Component Enhancements

The primary component at `rendering/src/components/property-detail/PropertyDetail.tsx` was enhanced to support the Room Rates panel.

1.  **Type Declarations:**
    *   `RateType` was declared to capture the structural attributes of room packages.
    *   `RoomType` was extended to include an optional `rates?: RateType[]` array.

2.  **Mock Data Extensions (`property-detail.mock.json`):**
    *   Added a fully fleshed out `rates` list under each of the 5 suite items in the property-detail JSON dataset.
    *   Each rate captures real-world features like name (e.g. Room Rate A, B, or C), descriptive copy, breakfast pricing (e.g., `+500 THB`), discovery loyalty coin values, cancellation tags (`Non-refundable`, `Pay now`, `Free cancellation`, `Pay at hotel`), and pricing tiers.

3.  **RoomRatesModal Component:**
    *   **Header Bar:** Includes a brand-authentic *Minor DISCOVERY* loyalty header in deep inverse navy (`bg-[#13213c]`), displaying an info circular icon, gold member badges ("Save up to 12%"), and slate join prompts ("Join for free").
    *   **Interactive Switch ("Minor Discovery rates"):** An active toggle switch.
        *   When active (**ON**): Renders Member-exclusive discounted prices alongside original strikethroughs.
        *   When inactive (**OFF**): Standard/Original prices are displayed, and loyalty savings prompts can be made apparent.
    *   **Horizontal Card Slider:** Rate packages are displayed side-by-side in custom card layouts, styled after the Figma blueprint (`w-[440px] shrink-0`), which scroll horizontally with standard swipe touch gestures or custom desktop previous/next chevrons.
    *   **Breakfast Interactivity:** Selecting "Add breakfast" instantly calculates and adds the package's breakfast price multiplied by the reservation nights (e.g., `rate.nights`) to both the overall current price and the calculated nightly sub-total, updating the UI dynamically!
    *   **Loyalty Integration:** Renders custom vector SVG icons for Discovery loyalty benefits:
        *   `LoyaltyCoinIcon` (stylized "D$" coin) displaying Discovery Dollars earned.
        *   `WalletIcon` displaying maximum allowed Discovery Dollars redeemable as payment.
    *   **Direct Booking Benefits Attachment:** Attaches a dedicated, styled footer (`bg-[#f5f5f5]`) to the base of each card featuring a gift icon and an explicit value-add ("Earn USD 100 resort credit").
    *   **Modal Footer:** Shows a green/blue verified shield for "Best rate guarantee" alongside smooth-scrolling carousel slider chevrons.

## Verification

The correctness of this feature has been verified through multiple automated and manual tests:

1.  **TypeScript Compilation:**
    *   Executed `npm run type-check` to confirm that the order-of-definition of custom types, type assertions, and callback variables compile completely error-free.
2.  **Architectural Compliance Verification:**
    *   Executed the project's canonical verification pipeline (`npm run agent:verify`) which completed successfully, confirming complete compatibility of the updated code with:
        *   Eslint code formatting policies (`lint:migration`)
        *   Route authentication policies
        *   Component behavior registries
        *   Auth context resolution algorithms
3.  **Visual and Interactive Check:**
    *   Verified alignment of the markup with the Tailwind CSS layout rules.
    *   Verified smooth scrolling ref alignment in the modal.
    *   Verified State updates for both breakfast selection checkboxes and Minor Discovery membership pricing switches.
