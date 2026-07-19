"use client";

import { useSetAtom } from "jotai";
import { useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { loadPropertyListingAtom, resetPropertyListingAtom } from "../_state/property-listing-state";

/**
 * Inner component that responds to search parameter updates.
 */
function PropertyListingRouteSyncInner() {
  const loadListing = useSetAtom(loadPropertyListingAtom);
  const resetListing = useSetAtom(resetPropertyListingAtom);
  const searchParams = useSearchParams();

  useEffect(() => {
    void loadListing();
  }, [loadListing, searchParams]);

  useEffect(() => {
    return () => {
      resetListing();
    };
  }, [resetListing]);

  return null;
}

/**
 * Invisible component that automatically triggers the property-listing
 * BFF fetch whenever route or query parameters are loaded/updated.
 */
export function PropertyListingRouteSync() {
  return (
    <Suspense fallback={null}>
      <PropertyListingRouteSyncInner />
    </Suspense>
  );
}
