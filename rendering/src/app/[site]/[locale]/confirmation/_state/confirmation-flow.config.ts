const CONFIRMATION_ROOT_SEGMENT = "confirmation";

/**
 * Returns true when the route is a confirmation page.
 */
export function isConfirmationPath(
  pathSegments: readonly string[],
): boolean {
  if (pathSegments[0] === CONFIRMATION_ROOT_SEGMENT) return true;

  if (
    pathSegments[0] === "components-list" &&
    typeof pathSegments[1] === "string" &&
    pathSegments[1].startsWith("booking-confirmation")
  ) {
    return true;
  }

  return false;
}
