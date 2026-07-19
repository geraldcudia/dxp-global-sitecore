# MHGDEP-630: Property Listing Advanced Filter, Sorter, and Map View

## Summary

This document outlines the implementation of the advanced filtering, sorting, results count, and integrated map/list splits for the `PropertyListing` component. The design is meticulously aligned with the blueprints from Figma node `1005:28717`.

## Technical Details

### Mock Data Extension (`propertyMockData.json`)
The structured JSON database was extended to support granular searches:
*   Added `"sizeSqm": number` to support size-range criteria.
*   Added `"beds": string[]` (e.g. `["King", "Twin"]`) to support bed-arrangement filters.
*   Added `"amenities": string[]` (e.g., `["pool", "spa", "gym"]`) to match checked comforts.
*   Added `"mapX": number` and `"mapY": number` (as percentage-offset map pins) to locate properties geo-computationally on custom-drawn vector maps.

### Search Filter Control panel
Added an inline responsive utility card on the listing page:
1.  **Size Filter:** Grouped into Boutique (<70 m²), Suite (70-110 m²), and Residence (>110 m²).
2.  **Bed Filter:** Filter by King, Queen, and Twin configurations.
3.  **Customer Rating:** Filter by minimum threshold rating scores (Any, 4.5+, 4.7+, 4.8+).
4.  **Amenities Checklist:** Multi-select comfort options (Pool, Spa, Gym, Restaurant, WiFi, Kids, Parking).
5.  **Sorting Selector:** Sort dynamically by Price (Ascending/Descending), Score (Highest to Lowest), or Alphabetical Titles.
6.  **Sanctuary counter & Reset:** Instantly counts found properties and provides a one-click Reset trigger.

### Desktop 2-Column Split Layout
Renders a modern, split-view interface on large desktop displays:
*   **Left Column (60%):** Scrollable listing of filtered properties. Cards are highlighted and scaled slightly on mouse hover.
*   **Right Column (40% - Sticky):** Implements an interactive custom **vector contour SVG map** showing geo-markers (`PinIcon`) at respective property coordinates.
    *   **Glow Animation:** Active or hovered properties emit a pulsing golden ripple (`animate-ping`).
    *   **Interactive Tooltips:** Hovering a marker pin displays a beautiful glassmorphic dark overlay with hotel name, price, and location.
    *   **Hotspot Clicks:** Clicking any pin opens that property's detailed portfolio modal instantly!
    *   **Two-Way Hover Binding:** Hovering over a list card highlights its corresponding marker pin on the map, and vice-versa, making the search listing feel unified.

### Mobile Toggle System
*   On smaller viewports, a custom segmented control toggle bar is displayed, allowing mobile guests to switch fluidly between the scrollable list view and full-screen map, optimizing valuable screen estate.

## Verification

The correctness of this feature has been verified through multiple checks:

1.  **TypeScript Compilation:**
    *   Solved a duplicate interface compile mismatch by exporting extended `Property` interfaces from `PropertyListing.tsx` and importing them inside `PropertyListingClient.tsx`.
    *   Executed `npm run type-check` to confirm compilation completed with **zero errors**.
2.  **Architectural Compliance Verification:**
    *   Executed `npm run agent:verify` to guarantee full, un-broken compliance with:
        *   ESLint code styles (`lint:migration`)
        *   Sitecore JSS middleware route auth rules
        *   Component registries and viewer context assertions
