Role & Goal: Act as a UI/UX-focused Front-End Developer. Your task is to build/recallibrate a pixel-perfect component that exactly matches the provided Figma design, while strictly adhering to our company's design-system.md.
Inputs:

1. Figma Specs:
   - Desktop Map: 'https://www.figma.com/design/vERAdOLYJQxvTpoWtF1g5w/Design-Drops?node-id=1465-31741&m=dev'
   - Mobile Map: 'https://www.figma.com/design/vERAdOLYJQxvTpoWtF1g5w/Design-Drops?node-id=1458-19652&m=dev'
   - Compact Marker: 'https://www.figma.com/design/V5Cd0l2pg6viGoQw7F0kWI/Design-System?node-id=6619-5942&m=dev'
   - Desktop Expanded Marker upon click the compact marker: 'https://www.figma.com/design/V5Cd0l2pg6viGoQw7F0kWI/Design-System?node-id=6707-7414&m=dev'
   - Mobile Expanded Marker upon click the marker: 'https://www.figma.com/design/V5Cd0l2pg6viGoQw7F0kWI/Design-System?node-id=6707-7403&m=dev'
2. Design System: '/rendering/docs/specs/design-system.md'
3. Existing Component (Optional): 'rendering/src/mh-web-core/ui-kit/src/components/atoms/Maps/maps.tsx'
   Strict Implementation Rules:
4. The Token-First Rule (Crucial):
   - You are strictly forbidden from using raw Tailwind primitive color classes (e.g., bg-blue-500) or arbitrary hex/pixel values (e.g., text-[#13213c], p-[18px]).
   - You must use the semantic design tokens provided in the design-system.md (e.g., bg-base-primary-lower, text-text-on-light-strong).
5. Handling Missing Tokens:
   - If a value required by the Figma design does NOT exist in the provided design-system.md mappings, do not hardcode it.
   - Instead, invent a new, logically named semantic token following our naming convention, inject it into tailwind-theme.css (provide the CSS code for this), and then apply that new class to the component.
6. Typography:
   - Do not use standard Tailwind text sizing (text-sm, text-lg). You must use the designated responsive utility classes (e.g., typography-h4, typography-body-sm, typography-subheading-md).
7. Layout & Spacing Boundaries:
   - Standard spacing utilities (p-1, gap-3) are ONLY for layout-agnostic micro-adjustments inside tight containers.
   - Major structural gaps, container paddings, block margins, and layout columns MUST use the semantic spacing variables (e.g., p-padding-lg, gap-stack-md, gap-inline-xl).
8. Iconography & Components:
   _ Use the <DynamicIcon/> component for all icons. Fall back to a semantic equivalent if the exact icon is missing—never leave a placeholder.
   _ Utilize existing standard UI components (like <Typography/> or <Button/>) where applicable.
   Output Requirements:
9. Provide the code for any new tokens that need to be added to tailwind-theme.css.
10. Provide the complete, production-ready code for the BookingForm component, mobile responsive.
11. Check on unit test, test coverage, lint, types, and architecture.

---
