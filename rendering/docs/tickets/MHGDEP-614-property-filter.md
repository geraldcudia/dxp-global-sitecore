# MHGDEP-614 Property Filter Component

## Scope
- Update the property filter component (`PropertyFilter.tsx`) to remove all pre-selected/initially selected filters on load.
- Ensure the filter count starts at 0 and no filter pills are active initially, giving a clean slate when the component loads.
- Introduce a centralized constant variable for all filter selection options (`FILTER_OPTIONS`) so that the options can be easily updated or replaced with actual/dynamic API data in the future.
- Remove all hardcoded array literals from the JSX rendering logic to make the component modular and easy to maintain.

## Implementation
1. **Extracted Centralized `FILTER_OPTIONS` Constant:**
   - Introduced a new `FILTER_OPTIONS` object at the top of `rendering/src/components/property-filter/PropertyFilter.tsx`:
     ```typescript
     const FILTER_OPTIONS = {
       members: ["Non-Member Price", "Member Price"],
       bedTypes: ["King Bed", "Twin Bed"],
       refunds: ["Free Cancellation", "Non-Refundable"],
       paymentTerms: ["Pay Now", "Pay at Hotel"],
       rateTypes: [
         "Flexible rate room only",
         "With Breakfast",
         "With Breakfast and dinner",
         "With Spa package",
       ],
       roomCategories: ["Standard", "Superior", "Deluxe"],
     };
     ```
2. **Dynamic Checkbox Option Rendering:**
   - Refactored the drawer sections (*members*, *bed types*, *refunds*, *payment terms*, *rate types*, and *room categories*) to dynamically map over `FILTER_OPTIONS` (e.g. `FILTER_OPTIONS.members.map(...)`) instead of hardcoded array literals.
3. **Clean Slate Initialization:**
   - Defined `INITIAL_FILTER_STATE` initialized with completely empty filter choice arrays so that the component starts on load with zero filters selected:
     ```typescript
     const INITIAL_FILTER_STATE: FilterState = {
       priceMin: 0,
       priceMax: 999999,
       members: [],
       bedTypes: [],
       refunds: [],
       paymentTerms: [],
       rateTypes: [],
       roomCategories: [],
     };
     ```

## Verification
1. Run `npm run type-check` to verify that there are no compilation errors or type inconsistencies. (Status: Passed)
2. Run `npm run lint` to confirm ESLint checks pass with zero errors. (Status: Passed)
3. Run the full validation suite `npm run agent:verify` to verify full architectural and codebase compliance. (Status: Passed)
