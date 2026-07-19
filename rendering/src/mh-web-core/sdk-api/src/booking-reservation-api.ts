/**
 * API facade for Reservation/Booking endpoints.
 * Separates client components from the raw generated API directory structure.
 */

export {
  getReservation,
  confirmReservation,
} from "./generated/reservation/reservations/reservations";

export {
  getReferenceNationalities,
  getReferenceCountryCodes,
} from "./generated/reservation/reference/reference";

export type { GetReservationData } from "./generated/reservation/models/getReservationData";
export type { Nationality } from "./generated/reservation/models/nationality";
export type { CountryCode } from "./generated/reservation/models/countryCode";
export type { ConfirmReservationRequest } from "./generated/reservation/models/confirmReservationRequest";
