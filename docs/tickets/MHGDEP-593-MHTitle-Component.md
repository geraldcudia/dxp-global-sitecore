# MHGDEP-593: Create MHTitle Component

## Summary

This document outlines the creation of a new Sitecore component named `MHTitle`. This component is designed to provide a flexible and reusable way to display titles and headings throughout the website, leveraging the existing `Typography` UI kit for consistent styling. It is implemented using a variant-based approach to support different visual treatments selectable within Sitecore.

## Technical Details

### Component Implementation

A new component was created at `rendering/src/components/MHTitle/MHTitle.tsx`. The implementation follows a variant pattern, with a base component (`MHTitleBase`) that contains the core logic, and several exported variants that provide specific styles.

**Variants:**

-   **Body M**: Renders a standard `body-m` style.
-   **Hero**: Renders a large, prominent "hero" style title.
-   **Subheading**: Renders a subheading style.

This structure allows for easy extension with new variants as needed.

### Sitecore Fields

The `MHTitle` component is driven by the following Sitecore fields:

-   `titleText` (Single-Line Text): The text to be displayed.
-   `color` (Droplist): A selection of predefined colors from the UI kit (e.g., `primary`, `secondary`, `white`).
-   `italic` (Checkbox): A boolean to render the text in italics.
-   `as` (Single-Line Text): The HTML element to use for rendering (e.g., `h1`, `h2`, `h3`, `p`, `span`).

The `variant` field is no longer needed in the datasource, as the variant is selected by choosing the corresponding rendering in Sitecore.

## Verification

To verify the component:

1.  Create a Sitecore datasource item based on the `MHTitle` template.
2.  Populate the fields with desired values for text, color, etc.
3.  Add the `MHTitle` rendering to a page in the Sitecore Experience Editor, and select one of the available variants (e.g., Default, Hero, Subheading).
4.  Assign the created datasource to the component.
5.  Observe the rendered title on the page, and confirm that it reflects the styles of the selected variant.
6.  Test the link functionality.
7.  Verify that all variants behave correctly in both normal and editing modes.
