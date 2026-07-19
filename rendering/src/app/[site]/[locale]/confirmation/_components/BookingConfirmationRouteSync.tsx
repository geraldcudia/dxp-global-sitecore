"use client";

import { useSetAtom } from "jotai";
import { useEffect } from "react";
import { useParams } from "next/navigation";

import {
  loadConfirmationAtom,
  resetConfirmationAtom,
} from "../_state/confirmation-state";

export function BookingConfirmationRouteSync() {
  const params = useParams<{
    locale?: string | string[];
    confirmationId?: string;
  }>();

  const loadConfirmation = useSetAtom(loadConfirmationAtom);
  const resetConfirmation = useSetAtom(resetConfirmationAtom);

  const confirmationId =
    typeof params?.confirmationId === "string"
      ? params.confirmationId.trim()
      : "";

  useEffect(() => {
    if (!confirmationId) {
      resetConfirmation();
      return;
    }

    void loadConfirmation({ reservationId: confirmationId });
  }, [confirmationId, loadConfirmation, resetConfirmation]);

  return null;
}
