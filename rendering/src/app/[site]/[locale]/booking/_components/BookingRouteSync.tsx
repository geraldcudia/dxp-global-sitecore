"use client";

import { useSetAtom } from "jotai";
import { useEffect } from "react";
import { useParams, useSearchParams } from "next/navigation";

import {
  loadBookingDataAtom,
  resetBookingStateAtom,
} from "../_state/booking-state";

export function BookingRouteSync() {
  const params = useParams<{ locale?: string | string[]; reservationId?: string }>();
  const searchParams = useSearchParams();

  const loadBooking = useSetAtom(loadBookingDataAtom);
  const resetBooking = useSetAtom(resetBookingStateAtom);

  const pathReservationId = params?.reservationId?.trim() || "";
  const queryReservationId =
    searchParams.get("reservationId")?.trim() ||
    searchParams.get("dynamicId")?.trim() ||
    "";
  const reservationId = pathReservationId || queryReservationId;

  useEffect(() => {
    if (!reservationId) {
      resetBooking();
      return;
    }

    void loadBooking(reservationId);
  }, [reservationId, loadBooking, resetBooking]);

  return null;
}
