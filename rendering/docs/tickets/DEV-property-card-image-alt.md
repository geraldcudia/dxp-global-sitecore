# DEV-property-card-image-alt: Pass Dynamic Alt Text for PropertyCard Images

This ticket tracks the transition of the `PropertyCard` component's `images` prop from a simple `string[]` of URLs to a rich `PropertyImage[]` array of object structures containing both `url` and `alt` fields, and updating the container mappings to pass the correct image alt text dynamically from the API/Sitecore catalog records.

## Implementation Details

1. **PropertyCard Component (`property-card.tsx`):**
   - Defined the `PropertyImage` type representing the object structure `{ url: string; alt?: string; }`.
   - Updated the `PropertyCardProps` `images` field to accept `Array<string | PropertyImage>` for full backwards-compatibility.
   - Added a `React.useMemo` normalization block (`normalizedImages`) within the component body to convert any raw strings to `{ url, alt: `${title} view` }` structures and any objects to normalized image representations.
   - Refactored the rendered `<img>` source and alt attributes to use `normalizedImages` and dynamically render custom alternate text instead of hardcoded labels.

2. **PropertyListingContainer Component (`property-listing-container.tsx`):**
   - Configured both vertical and horizontal layouts to map over `property.media.gallery` and supply proper `url` and `alt` properties (mapping `img.altText` into the `alt` property, with a fallback to property title) to the `PropertyCard`'s `images` prop.

3. **PropertyCard Unit Tests (`property-card.test.tsx`):**
   - Added `isRecommended: true` to the default test suite mocks to align with the component's updated default parameters.

## Verification Results

- Run `npm run type-check`: **Passed**.
- Run `npm run lint`: **Passed**.
- Run `npx jest property-card.test.tsx`: All **16 tests passed flawlessly** in <1.2s.
