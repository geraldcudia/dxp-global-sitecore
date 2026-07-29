# DEV-calendar-active-month-fix: Focus Calendar Active Month on Check-In Date

This ticket tracks the fix for a bug in the SearchProperty `Calendar` component. When a user clicked "Edit" on the dates from the summary step, the calendar initialized focusing on the current month instead of focusing on the month containing the selected check-in date.

## Implementation Details

1. **Calendar Component (`Calendar.tsx`):**
   - Refactored `baseMonth` state initialization to dynamically look for a valid `checkIn` date prop first, starting the calendar's base month focus on the check-in month if present, and defaulting to the current month if not.
   - Added a `useEffect` hook listening to changes in the `checkIn` date prop. If an external date selection change occurs or the component receives updated dates (for instance, when editing from summary steps), the calendar's active base month updates automatically to match the check-in date's month.

## Verification Results

- Run `npm run type-check`: **Passed**.
- Run `npm run lint`: **Passed**.
- Run `npx jest Calendar.test.tsx`: All **3 test groups passed flawlessly** in <1.0s.
