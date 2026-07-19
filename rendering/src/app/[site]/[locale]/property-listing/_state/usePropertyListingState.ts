"use client";

import { useAtomValue, useSetAtom } from "jotai";
import {
  loadPropertyListingAtom,
  propertyListingDataAtom,
  propertyListingErrorAtom,
  propertyListingStatusAtom,
  resetPropertyListingAtom,
} from "./property-listing-state";

/**
 * Returns the current property listing data, status, and error from shared state.
 */
export function usePropertyListing() {
  return {
    data: useAtomValue(propertyListingDataAtom),
    status: useAtomValue(propertyListingStatusAtom),
    error: useAtomValue(propertyListingErrorAtom),
  };
}

/**
 * Returns the write atoms for loading and resetting property listing state.
 */
export function usePropertyListingActions() {
  return {
    loadListing: useSetAtom(loadPropertyListingAtom),
    reset: useSetAtom(resetPropertyListingAtom),
  };
}
