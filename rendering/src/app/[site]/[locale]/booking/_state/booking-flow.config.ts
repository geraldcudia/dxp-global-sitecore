/**
 * Path detection utilities for the booking flow.
 */

const BOOKING_SEGMENTS = new Set([
  "booking",
]);

/**
 * Returns true when the route is a booking page, identified by any
 * path segment matching a known booking slug.
 *
 * Matches both the public URL slug "booking" and the Sitecore wildcard
 * item path segments ["booking", "*"].
 */
export function isBookingPath(
  pathSegments: readonly string[],
): boolean {
  const hasBookingSlug = pathSegments.some((seg) =>
    BOOKING_SEGMENTS.has(seg),
  );
  const isWildcardPath =
    pathSegments.includes("booking") &&
    pathSegments.includes("*");
  return hasBookingSlug || isWildcardPath;
}
