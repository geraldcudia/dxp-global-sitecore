"use client";

import { useAtom, useAtomValue, useSetAtom } from "jotai";
import {
  loadPropertyListingAtom,
  propertyListingDataAtom,
  propertyListingErrorAtom,
  propertyListingStatusAtom,
  resetPropertyListingAtom,
  propertyListingFilterDataAtom,
  propertyListingFilterValuesAtom,
} from "./property-listing-state";

/**
 * Returns the current property listing data, status, and error from shared state.
 */
export function usePropertyListing() {
  return {
    data: useAtomValue(propertyListingDataAtom),
    status: useAtomValue(propertyListingStatusAtom),
    error: useAtomValue(propertyListingErrorAtom),
    filterData: useAtomValue(propertyListingFilterDataAtom),
  };
}

/**
 * Returns the active filter values and the setter function.
 */
export function usePropertyListingFilters() {
  const [filters, setFilters] = useAtom(propertyListingFilterValuesAtom);
  return {
    filters,
    setFilters,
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
