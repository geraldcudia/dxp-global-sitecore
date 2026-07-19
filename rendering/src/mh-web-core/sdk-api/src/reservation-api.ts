import {
  getReservation as getReservationGenerated,
  confirmReservation as confirmReservationGenerated,
  createReservation as createReservationGenerated,
} from "./generated/reservation/reservations/reservations";
import type { GetReservationData } from "./generated/reservation/models";
import type { ConfirmReservationRequest } from "./generated/reservation/models";
import type { ConfirmReservationResponse } from "./generated/reservation/models";
import type { CreateReservationRequest } from "./generated/reservation/models";
import type { CreateReservationResponse } from "./generated/reservation/models";

function generateIdempotencyKey(): string {
  if (typeof globalThis.crypto?.randomUUID === "function") {
    return globalThis.crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 14)}`;
}

export type ReservationData = GetReservationData;
export type ConfirmReservationRequestBody = ConfirmReservationRequest;
export type ConfirmReservationResult = ConfirmReservationResponse;
export type CreateReservationRequestBody = CreateReservationRequest;
export type CreateReservationResult = CreateReservationResponse;

/**
 * Fetches reservation details by reservation ID.
 * Returns the unwrapped ReservationData on success, throws on failure.
 */
export async function fetchReservation(
  reservationId: string,
  options?: RequestInit,
): Promise<ReservationData> {
  const response = await getReservationGenerated(reservationId, options);
  if (response.status !== 200) {
    throw new Error(`Failed to fetch reservation: ${response.status}`);
  }
  return response.data.data;
}

/**
 * Confirms a reservation with primary guest and room preferences.
 * Returns the unwrapped ConfirmReservationResponse on success, throws on failure.
 */
export async function confirmReservation(
  reservationId: string,
  body: ConfirmReservationRequestBody,
  options?: RequestInit,
): Promise<ConfirmReservationResult> {
  const response = await confirmReservationGenerated(
    reservationId,
    body,
    {
      ...options,
      headers: {
        "Idempotency-Key": generateIdempotencyKey(),
        ...options?.headers,
      },
    },
  );
  if (response.status !== 200) {
    throw new Error(`Failed to confirm reservation: ${response.status}`);
  }
  return response.data;
}

/**
 * Creates a new reservation from property-detail rate selection.
 * Returns the reservationId on success, throws on failure.
 */
export async function createNewReservation(
  body: CreateReservationRequestBody,
  options?: RequestInit,
): Promise<string> {
  const response = await createReservationGenerated(body, {
    ...options,
    headers: {
      "Idempotency-Key": generateIdempotencyKey(),
      ...options?.headers,
    },
  });
  if (response.status !== 201) {
    throw new Error(`Failed to create reservation: ${response.status}`);
  }
  return response.data.data.reservationId;
}
