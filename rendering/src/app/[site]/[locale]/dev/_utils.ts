import { notFound } from "next/navigation";

const DEV_PLAYGROUND_FLAG = "true";

/**
 * Dev playground routes are blocked in production by default.
 * To temporarily allow them in production-like environments, set:
 * ENABLE_DEV_PLAYGROUND=true
 */
export function ensureDevLandingEnabled() {
  const isProduction = process.env.NODE_ENV === "production";
  const isExplicitlyEnabled =
    process.env.ENABLE_DEV_PLAYGROUND === DEV_PLAYGROUND_FLAG;

  if (isProduction && !isExplicitlyEnabled) {
    notFound();
  }
}
