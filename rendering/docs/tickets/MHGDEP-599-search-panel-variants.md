# MHGDEP-599 Search Panel Component Styling Updates (Figma Node `1404:28122`)

## Scope
Implement high-fidelity styling updates for the four variants of the Search Panel/Booking Bar component corresponding to Figma Node `1404:28122`:
1. **Dark variant when stick to top:** Background `#13213c` (surface inverse), drop shadow `[0px_4px_4px_rgba(0,0,0,0.16)]`, container horizontal padding 48px (`px-[48px]`), item vertical padding `py-3 md:py-4` (height ~96px). White text and solid white button with navy text.
2. **Dark variant when block:** Semi-transparent dark background (`bg-[#0e1934]/30 backdrop-blur-[4px]`), horizontal layout max-width `1344px`, item vertical padding `py-5 md:py-6` (height ~112px). White text and solid white button with navy text.
3. **Light variant when stick to top:** Background `#ffffff` (surface default), drop shadow `[0px_2px_2px_rgba(0,0,0,0.04)]`, container horizontal padding 48px (`px-[48px]`), item vertical padding `py-3 md:py-4` (height ~96px). Dark navy text (`text-[#13213c]`) and outlined white button with navy border and text.
4. **Light variant when block:** Solid white background (`bg-white shadow-[0px_4px_24px_rgba(0,0,0,0.08)]`), horizontal layout max-width `1344px`, item vertical padding `py-5 md:py-6` (height ~112px). Dark navy text (`text-[#13213c]`) and solid navy button with white text.

## Styling Refactor Details
- **Fonts and Spacing:**
  - Standardized font size of the labels (`DESTINATION`, `DATES`, `ROOMS & GUESTS`) to match Figma: `text-[14px] md:text-[16px]`.
  - Standardized font size of values ("Where to next?", dates, guest config) to match Figma: `text-[18px] md:text-[22px]` (font-medium/bold).
  - Standardized vertical padding: `py-3 md:py-4` for sticky (height 96px) and `py-5 md:py-6` for block (height 112px).
- **Separator Borders:**
  - Applied `border-white/10` for dark themes and `border-gray-200` for light themes.
- **Button Styling:**
  - Outlined button for Light Sticky: `bg-white border border-[#13213c] text-[#13213c] hover:bg-[#13213c]/5`.
  - Solid navy button for Light Block: `bg-[#13213c] text-white hover:bg-[#13213c]/90`.
  - Solid white button for Dark variants: `bg-white text-[#13213c] hover:bg-white/90`.

## Transition & Sticky Mechanism Refactor
- **Dynamic Sticky Measurement:** Avoided a hardcoded scroll threshold of `150px`. Implemented a scroll hook in `search-bar.tsx` that records the absolute layout offset top (`getBoundingClientRect().top + window.scrollY`) on mount. The SearchBar now enters sticky mode dynamically precisely when its position reaches the top of the viewport.
- **Fluid CSS Transitions:** Consolidated layout and decoration styling (background colors, shadows, borders, margins, widths, and border-radius) onto a single outer wrapper. This eliminates all sudden visual jumps when transitioning states, allowing the card to fluidly expand, change shape (rounded to flat), fade out side borders, and smoothly alter shadows/paddings over a transition duration of `500ms`.

## Verification & Testing
1. Successfully executed `npm run type-check` (TypeScript compiler) - passed with zero errors.
2. Successfully executed `npm run lint:migration` (ESLint audit) - passed with zero errors.
