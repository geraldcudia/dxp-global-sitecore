"use client";

import { useAtomValue, useSetAtom } from "jotai";
import {
  loadConfirmationAtom,
  confirmationReservationDataAtom,
  confirmationErrorAtom,
  confirmationStatusAtom,
  resetConfirmationAtom,
} from "./confirmation-state";

/**
 * Returns the current confirmation reservation data, status, and error from shared state.
 */
export function useBookingConfirmation() {
  return {
    reservationData: useAtomValue(confirmationReservationDataAtom),
    status: useAtomValue(confirmationStatusAtom),
    error: useAtomValue(confirmationErrorAtom),
  };
}

/**
 * Returns the write atoms for loading and resetting confirmation state.
 */
export function useBookingConfirmationActions() {
  return {
    loadConfirmation: useSetAtom(loadConfirmationAtom),
    reset: useSetAtom(resetConfirmationAtom),
  };
}
