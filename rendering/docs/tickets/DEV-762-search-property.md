Build a production-ready React + TypeScript component called SearchProperty that matches the provided Figma pixel-perfectly. Follow the Figma exactly for spacing, typography, colors, borders, shadows, animations, and responsive behavior. Do not make design assumptions or simplify the UI.

Tech Stack
React
TypeScript
Tailwind CSS
Accessible (ARIA compliant)
Mobile-first responsive design
No inline styles
Reusable components
Clean separation of logic and presentation
Component Overview

The component initially appears as a search input.

When the user clicks anywhere on the search input:

Desktop (>= md):
Open a modal panel that slides in from the right side (half screen)
The rest of the page should have a dimmed backdrop
Clicking outside closes the modal
Mobile (< md):
Open a full-screen modal
Animate from the bottom (or match Figma animation)
Include a top navigation/header with a Back button and Close button if shown in Figma

The modal acts as a multi-step flow.

Flow Screens

The modal contains four screens.

Step 1 — Destination

Allow users to search properties.

Include:

Search input
Placeholder from Figma
Search icon
Clear button
Recent searches (if shown)
Popular destinations
Experiences section

Users can search by:

Destination
Hotel
Experience

Selecting an item proceeds to the next step.

Step 2 — Dates

Display date selection UI exactly like Figma.

Requirements:

Check-in
Check-out
Calendar
Selected state
Hover state
Disabled dates
Minimum stay logic if applicable
Highlight selected range

Footer contains:

Clear
Continue
Step 3 — Rooms & Guests

Allow editing:

Rooms

Adults

Children

Children ages (if shown)

Use increment/decrement controls.

Prevent:

Adults < 1
Rooms < 1

Respect any limits shown in the design.

Footer:

Continue
Step 4 — Summary

Display a summary of all selections.

Example:

Destination

Dates

Rooms

Guests

Promo code (if available)

Buttons:

Edit
Search

Clicking Search calls:

onSearch(searchData)

where

interface SearchData {
destination: string;
checkIn: string;
checkOut: string;
rooms: number;
adults: number;
children: number;
childAges?: number[];
selectedExperience?: string;
}
Modal Behavior

Maintain navigation between steps.

Support:

Next
Back
Close

Closing the modal should preserve selections unless explicitly reset.

State Management

Manage state internally using React hooks.

Suggested state:

const [step, setStep] = useState<
"destination" |
"dates" |
"guests" |
"summary"

> ();

const [searchData, setSearchData] = useState<SearchData>();

Avoid duplicated state.

Component Structure

Split into reusable components.

Example:

SearchProperty
│
├── SearchInput
├── SearchModal
│
├── DestinationStep
├── DateStep
├── GuestStep
├── SummaryStep
│
├── ModalHeader
├── ModalFooter
├── StepNavigation
├── SearchResultItem
├── GuestCounter
├── Calendar

Each component should have a single responsibility.

Animations

Use smooth transitions.

Desktop:

Slide in from right
Fade backdrop

Mobile:

Full screen transition
Match Figma

Switching between steps should animate without flickering.

Accessibility

Support:

Escape closes modal
Focus trap
Keyboard navigation
Proper aria attributes
Screen reader labels

Restore focus to the search input after closing.

Responsive Behavior

Desktop:

Right-side drawer
Fixed width matching Figma

Tablet:

Adjust width according to Figma

Mobile:

Full-screen modal
Sticky header
Sticky footer buttons
Scrollable content
Styling

Use Tailwind CSS only.

Match Figma exactly:

spacing
typography
icon sizes
border radius
shadows
hover states
active states
focus states
disabled states
transitions

Do not hardcode arbitrary values unless they exist in the design.

Code Quality

Requirements:

Strong TypeScript typing
No duplicated code
Reusable hooks where appropriate
Reusable UI components
Easy to maintain
Easy to extend
Clean folder structure
Descriptive variable names
Deliverables

Generate:

SearchProperty/
SearchProperty.tsx
SearchInput.tsx
SearchModal.tsx
ModalHeader.tsx
ModalFooter.tsx
DestinationStep.tsx
DateStep.tsx
GuestStep.tsx
SummaryStep.tsx
GuestCounter.tsx
Calendar.tsx
types.ts
hooks.ts
utils.ts

The implementation should be production-ready, maintainable, and closely follow the Figma design with pixel-perfect accuracy, responsive behavior, smooth animations, and accessible interactions.

Notes :

add props : isEdit if true, show the main bar :
https://www.figma.com/design/vERAdOLYJQxvTpoWtF1g5w/Design-Drops?node-id=2151-53816&m=dev

else : show only input :
https://www.figma.com/design/vERAdOLYJQxvTpoWtF1g5w/Design-Drops?node-id=1583-72959&m=dev

on click of the main bar or input it will show modal on the right side half screen (desktop), full screen (mobile)

the modal will have 4 steps :

1. destination :
   ## tab by destination :
   ### input empty : https://www.figma.com/design/vERAdOLYJQxvTpoWtF1g5w/Design-Drops?node-id=2024-30776&m=dev
   ### input filled : https://www.figma.com/design/vERAdOLYJQxvTpoWtF1g5w/Design-Drops?node-id=2024-27269&m=dev
   ## tab by experience :
   ### input empty : https://www.figma.com/design/vERAdOLYJQxvTpoWtF1g5w/Design-Drops?node-id=2024-30168&m=dev
2. dates : https://www.figma.com/design/vERAdOLYJQxvTpoWtF1g5w/Design-Drops?node-id=2024-36452&m=dev
3. rooms & guest : https://www.figma.com/design/vERAdOLYJQxvTpoWtF1g5w/Design-Drops?node-id=2024-31510&m=dev
   ## custom : https://www.figma.com/design/So0nWnnDqIiwBm6rl4UFMn/Design-Calibration?node-id=40001284-70870&m=dev
4. summary and promo code :https://www.figma.com/design/So0nWnnDqIiwBm6rl4UFMn/Design-Calibration?node-id=40000950-23888&m=dev
