/**
 * Path detection utilities for the property listing flow.
 */

const PROPERTY_LISTING_SEGMENTS = new Set(["property-listing"]);

/**
 * Returns true when the route is a property listing page, identified by any
 * path segment matching a known property-listing slug.
 */
export function isPropertyListingPath(pathSegments: readonly string[]): boolean {
  return pathSegments.some((seg) => PROPERTY_LISTING_SEGMENTS.has(seg));
}
