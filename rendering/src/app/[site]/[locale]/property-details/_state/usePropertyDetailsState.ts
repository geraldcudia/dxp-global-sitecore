"use client";

import { useAtomValue, useSetAtom } from "jotai";
import {
  loadPropertyDetailsAtom,
  propertyDetailRawAtom,
  propertyDetailsContainerPropsAtom,
  propertyDetailsErrorAtom,
  propertyDetailsStatusAtom,
  resetPropertyDetailsAtom,
  searchCheckInAtom,
  searchCheckOutAtom,
  searchAdultsAtom,
  searchChildrenAtom,
} from "./property-details-state";

/**
 * Returns the current property details container props, status, and error from shared state.
 */
export function usePropertyDetails() {
  return {
    containerProps: useAtomValue(propertyDetailsContainerPropsAtom),
    rawProperty: useAtomValue(propertyDetailRawAtom),
    status: useAtomValue(propertyDetailsStatusAtom),
    error: useAtomValue(propertyDetailsErrorAtom),
  };
}

/**
 * Returns the write atoms for loading and resetting property details state.
 */
export function usePropertyDetailsActions() {
  return {
    loadDetails: useSetAtom(loadPropertyDetailsAtom),
    reset: useSetAtom(resetPropertyDetailsAtom),
  };
}

/**
 * Returns search param values and setters for check-in/out dates and guest counts.
 */
export function usePropertySearchParams() {
  return {
    checkIn: useAtomValue(searchCheckInAtom),
    checkOut: useAtomValue(searchCheckOutAtom),
    adults: useAtomValue(searchAdultsAtom),
    children: useAtomValue(searchChildrenAtom),
    setCheckIn: useSetAtom(searchCheckInAtom),
    setCheckOut: useSetAtom(searchCheckOutAtom),
    setAdults: useSetAtom(searchAdultsAtom),
    setChildren: useSetAtom(searchChildrenAtom),
  };
}