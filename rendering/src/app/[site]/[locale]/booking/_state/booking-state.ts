import { atom } from "jotai";
import {
  getReservation,
  getReferenceNationalities,
  getReferenceCountryCodes,
} from "src/mh-web-core/sdk-api/src/booking-reservation-api";
import type {
  GetReservationData,
  Nationality,
  CountryCode,
} from "src/mh-web-core/sdk-api/src/booking-reservation-api";

export type BookingStatus = "idle" | "loading" | "success" | "error";

export const bookingStatusAtom = atom<BookingStatus>("idle");
export const bookingErrorAtom = atom<string | null>(null);
export const reservationDetailAtom = atom<GetReservationData | null>(null);
export const nationalitiesAtom = atom<Nationality[] | null>(null);
export const countryCodesAtom = atom<CountryCode[] | null>(null);
export const reservationIdAtom = atom<string>("");

function asErrorMessage(error: unknown, fallback: string): string {
  if (error instanceof Error && error.message.trim().length > 0) {
    return error.message;
  }
  return fallback;
}

export const loadBookingDataAtom = atom(
  null,
  async (get, set, reservationId: string) => {
    if (!reservationId) return;

    const currentId = get(reservationIdAtom);
    const currentStatus = get(bookingStatusAtom);

    // Skip if already loading or successfully loaded for the same reservationId
    if (
      currentId === reservationId &&
      (currentStatus === "loading" || currentStatus === "success")
    ) {
      return;
    }

    set(reservationIdAtom, reservationId);
    set(bookingStatusAtom, "loading");
    set(bookingErrorAtom, null);

    try {
      const [resResult, natResult, ccResult] = await Promise.all([
        getReservation(reservationId),
        getReferenceNationalities(),
        getReferenceCountryCodes(),
      ]);

      if (resResult.status === 200 && natResult.status === 200 && ccResult.status === 200) {
        set(reservationDetailAtom, resResult.data.data);
        set(nationalitiesAtom, natResult.data.data);
        set(countryCodesAtom, ccResult.data.data);
        set(bookingStatusAtom, "success");
      } else {
        throw new Error("One or more required API calls failed to return status 200");
      }
    } catch (error) {
      set(reservationDetailAtom, null);
      set(nationalitiesAtom, null);
      set(countryCodesAtom, null);
      set(bookingStatusAtom, "error");
      set(bookingErrorAtom, asErrorMessage(error, "Failed to load booking information"));
    }
  }
);

export const resetBookingStateAtom = atom(null, (_get, set) => {
  set(bookingStatusAtom, "idle");
  set(bookingErrorAtom, null);
  set(reservationDetailAtom, null);
  set(nationalitiesAtom, null);
  set(countryCodesAtom, null);
  set(reservationIdAtom, "");
});
