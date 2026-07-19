"use client";

import { Provider, createStore } from "jotai";
import { useRef, type ReactNode } from "react";
import type { ReservationData } from "src/mh-web-core/sdk-api/src/reservation-api";

import {
  confirmationReservationDataAtom,
  confirmationErrorAtom,
  confirmationStatusAtom,
} from "./confirmation-state";

type BookingConfirmationStateProviderProps = {
  children: ReactNode;
  initialState?: {
    reservationData?: ReservationData | null;
    error?: string | null;
  };
};

/**
 * Provides an isolated Jotai store scoped to booking confirmation,
 * ensuring state does not bleed across page navigations.
 */
export function BookingConfirmationStateProvider({
  children,
  initialState,
}: BookingConfirmationStateProviderProps) {
  const storeRef = useRef<ReturnType<typeof createStore> | null>(null);

  if (!storeRef.current) {
    const store = createStore();
    if (initialState?.reservationData) {
      store.set(confirmationReservationDataAtom, initialState.reservationData);
      store.set(confirmationStatusAtom, "success");
      store.set(confirmationErrorAtom, null);
    } else if (initialState?.error) {
      store.set(confirmationReservationDataAtom, null);
      store.set(confirmationStatusAtom, "error");
      store.set(confirmationErrorAtom, initialState.error);
    } else {
      store.set(confirmationStatusAtom, "idle");
      store.set(confirmationReservationDataAtom, null);
      store.set(confirmationErrorAtom, null);
    }
    storeRef.current = store;
  }

  return <Provider store={storeRef.current}>{children}</Provider>;
}
