"use client";

import { useAtomValue, useSetAtom } from "jotai";
import {
  bookingStatusAtom,
  bookingErrorAtom,
  reservationDetailAtom,
  nationalitiesAtom,
  countryCodesAtom,
  reservationIdAtom,
  loadBookingDataAtom,
  resetBookingStateAtom,
} from "./booking-state";

/**
 * Returns the current booking state data and status.
 */
export function useBookingState() {
  return {
    status: useAtomValue(bookingStatusAtom),
    error: useAtomValue(bookingErrorAtom),
    reservationId: useAtomValue(reservationIdAtom),
    detail: useAtomValue(reservationDetailAtom),
    nationalities: useAtomValue(nationalitiesAtom),
    countryCodes: useAtomValue(countryCodesAtom),
  };
}

/**
 * Returns actions to load and reset booking state.
 */
export function useBookingActions() {
  return {
    loadBooking: useSetAtom(loadBookingDataAtom),
    resetBooking: useSetAtom(resetBookingStateAtom),
  };
}
