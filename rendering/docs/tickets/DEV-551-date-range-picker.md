Create/edit searchbar a React component from the selected Figma design using the Figma MCP. Create the component under atoms folder. Don't refer any component inside /ui. Just create one new in atoms folder (since we will be dump the ui folder - it's old)
Focus only on the search bar.

Create 2 variant: dark and light.

figma link : https://www.figma.com/design/aTZrVcKNBAsEbhJWPWsIbY/Design-Presentations?node-id=1404-28122&m=dev

split the component into 4 component :

- Destination
- Dates
- Room & Guest
- Promo Code

this is the figma for room & guest dropdown :
https://www.figma.com/design/aTZrVcKNBAsEbhJWPWsIbY/Design-Presentations?node-id=1404-27690&m=dev

Requirements:

1. Pixel-perfect implementation
   - Match the Figma design exactly.
   - Preserve all spacing, padding, margins, border radii, shadows, typography, colors, line heights, and sizing.
   - Do not approximate values. Use the exact values from Figma.
   - Ensure the final rendered component visually matches the design within 1–2px tolerance.

2. Component structure
   - Create a reusable SearchBar component.
   - Extract repeated UI patterns into subcomponents when appropriate.
   - Use clean, maintainable React code.

3. Figma inspection
   - Use Figma MCP to inspect all layers, frames, auto-layout settings, constraints, typography styles, effects, and spacing tokens.
   - Do not rely on screenshots alone.
   - Read the actual design properties from Figma.

4. Styling
   - Follow the existing project's styling system.
   - If the project uses Tailwind, generate Tailwind classes.
   - If the project uses CSS Modules, styled-components, or another styling solution, adapt accordingly.
   - Reuse existing design tokens when available.

5. Responsiveness
   - Preserve the desktop design exactly.
   - Implement responsive behavior based on Figma constraints and auto-layout.
   - Prevent layout shifts and text overflow.

6. Assets
   - Export and use the exact icons and images from Figma.
   - Preserve aspect ratios.
   - Use SVG when possible.

7. Accessibility
   - Use semantic HTML.
   - Add appropriate alt text.
   - Ensure keyboard accessibility.

8. Validation
   Before finishing:
   - Compare every spacing value against Figma.
   - Verify typography matches Figma exactly.
   - Verify colors match Figma exactly.
   - Verify component dimensions match Figma exactly.
   - Verify hover/focus states if present.

9. Output
   - Provide complete production-ready code.
   - Include imports.
   - Include types/interfaces if using TypeScript.
   - Do not use placeholder content if real content exists in Figma.
   - Do not omit any visible design elements.

Success criteria:
The resulting SearchBar should be visually indistinguishable from the Figma design when compared side-by-side at 100% zoom.
Create a React component from the selected Figma design using the Figma MCP.

Requirements:

1. Pixel-perfect implementation
   - Match the Figma design exactly.
   - Preserve all spacing, padding, margins, border radii, shadows, typography, colors, line heights, and sizing.
   - Do not approximate values. Use the exact values from Figma.
   - Ensure the final rendered component visually matches the design within 1–2px tolerance.

2. Component structure
   - Create a reusable SearchBar component.
   - Extract repeated UI patterns into subcomponents when appropriate.
   - Use clean, maintainable React code.

3. Figma inspection
   - Use Figma MCP to inspect all layers, frames, auto-layout settings, constraints, typography styles, effects, and spacing tokens.
   - Do not rely on screenshots alone.
   - Read the actual design properties from Figma.

4. Styling
   - Follow the existing project's styling system.
   - If the project uses Tailwind, generate Tailwind classes.
   - If the project uses CSS Modules, styled-components, or another styling solution, adapt accordingly.
   - Reuse existing design tokens when available.

5. Responsiveness
   - Preserve the desktop design exactly.
   - Implement responsive behavior based on Figma constraints and auto-layout.
   - Prevent layout shifts and text overflow.

6. Assets
   - Export and use the exact icons and images from Figma. registry the icon so we can use it thru DynamicIcon.
   - Preserve aspect ratios.
   - Use SVG when possible.

7. Accessibility
   - Use semantic HTML.
   - Add appropriate alt text.
   - Ensure keyboard accessibility.

8. Validation
   Before finishing:
   - Compare every spacing value against Figma.
   - Verify typography matches Figma exactly.
   - Verify colors match Figma exactly.
   - Verify component dimensions match Figma exactly.
   - Verify hover/focus states if present.

9. Output
   - Provide complete production-ready code.
   - Include imports.
   - Include types/interfaces if using TypeScript.
   - Do not use placeholder content if real content exists in Figma.
   - Do not omit any visible design elements.

Success criteria:
The resulting SearchBar should be visually indistinguishable from the Figma design when compared side-by-side at 100% zoom.

First inspect the current codebase and determine:

- Framework
- Styling approach
- Design system
- Existing UI components
- Utility functions

Then implement the SearchBar so it matches BOTH:

1. The Figma design exactly.
2. The project's existing architecture and styling conventions.

Do not introduce a new styling approach if one already exists.
