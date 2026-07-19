import { atom } from "jotai";
import {
  fetchReservation,
  type ReservationData,
} from "src/mh-web-core/sdk-api/src/reservation-api";

export type ConfirmationStatus = "idle" | "loading" | "success" | "error";

type LoadConfirmationInput = {
  reservationId: string;
};

function asErrorMessage(error: unknown, fallback: string): string {
  if (error instanceof Error && error.message.trim().length > 0) {
    return error.message;
  }
  return fallback;
}

export const confirmationStatusAtom = atom<ConfirmationStatus>("idle");
export const confirmationErrorAtom = atom<string | null>(null);
export const confirmationReservationDataAtom =
  atom<ReservationData | null>(null);
/** Tracks the most recently requested reservation ID to deduplicate fetches. */
export const confirmationRequestKeyAtom = atom<string>("");

export const loadConfirmationAtom = atom(
  null,
  async (get, set, input: LoadConfirmationInput) => {
    const { reservationId } = input;

    const requestKey = reservationId;
    const currentKey = get(confirmationRequestKeyAtom);
    const currentStatus = get(confirmationStatusAtom);

    // Skip if already loading or successfully loaded for the same key
    if (
      currentKey === requestKey &&
      (currentStatus === "loading" || currentStatus === "success")
    ) {
      return;
    }

    set(confirmationRequestKeyAtom, requestKey);
    set(confirmationStatusAtom, "loading");
    set(confirmationErrorAtom, null);

    try {
      const reservationData = await fetchReservation(reservationId);
      set(confirmationReservationDataAtom, reservationData);
      set(confirmationStatusAtom, "success");
    } catch (error) {
      set(confirmationReservationDataAtom, null);
      set(confirmationStatusAtom, "error");
      set(
        confirmationErrorAtom,
        asErrorMessage(error, "Failed to load reservation"),
      );
    }
  },
);

export const resetConfirmationAtom = atom(null, (_get, set) => {
  set(confirmationStatusAtom, "idle");
  set(confirmationErrorAtom, null);
  set(confirmationReservationDataAtom, null);
  set(confirmationRequestKeyAtom, "");
});
