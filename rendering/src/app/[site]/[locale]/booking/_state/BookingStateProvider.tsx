"use client";

import { Provider, createStore } from "jotai";
import { useRef, type ReactNode } from "react";
import type {
  GetReservationData,
  Nationality,
  CountryCode,
} from "src/mh-web-core/sdk-api/src/booking-reservation-api";

import {
  bookingStatusAtom,
  bookingErrorAtom,
  reservationDetailAtom,
  nationalitiesAtom,
  countryCodesAtom,
  reservationIdAtom,
} from "./booking-state";

type BookingStateProviderProps = {
  children: ReactNode;
  initialState?: {
    reservationId?: string;
    detail?: GetReservationData | null;
    nationalities?: Nationality[] | null;
    countryCodes?: CountryCode[] | null;
    error?: string | null;
  };
};

/**
 * Scopes the Jotai store to a single booking route, preventing state leakage.
 */
export function BookingStateProvider({
  children,
  initialState,
}: BookingStateProviderProps) {
  const storeRef = useRef<ReturnType<typeof createStore> | null>(null);

  if (!storeRef.current) {
    const store = createStore();
    if (initialState?.detail) {
      store.set(reservationIdAtom, initialState.reservationId || "");
      store.set(reservationDetailAtom, initialState.detail);
      store.set(nationalitiesAtom, initialState.nationalities || null);
      store.set(countryCodesAtom, initialState.countryCodes || null);
      store.set(bookingStatusAtom, "success");
      store.set(bookingErrorAtom, null);
    } else if (initialState?.error) {
      store.set(bookingStatusAtom, "error");
      store.set(bookingErrorAtom, initialState.error);
    } else {
      store.set(bookingStatusAtom, "idle");
    }
    storeRef.current = store;
  }

  return <Provider store={storeRef.current}>{children}</Provider>;
}
