/**
 * Path detection utilities for the property details flow.
 */

const PROPERTY_DETAILS_SEGMENTS = new Set([
  "property-details",
  "property",
  "details",
]);

/**
 * Returns true when the route is a property details page, identified by any
 * path segment matching a known property-details slug.
 *
 * Matches both the public URL slug "property-details" and the Sitecore wildcard
 * item path segments ["property", "details", "*"].
 */
export function isPropertyDetailsPath(
  pathSegments: readonly string[],
): boolean {
  const hasDetailsSlug = pathSegments.some((seg) =>
    PROPERTY_DETAILS_SEGMENTS.has(seg),
  );
  const isWildcardPath =
    pathSegments.includes("property") &&
    pathSegments.includes("details") &&
    pathSegments.includes("*");
  return hasDetailsSlug || isWildcardPath;
}