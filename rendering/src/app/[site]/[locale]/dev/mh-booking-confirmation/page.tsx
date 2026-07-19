"use client";

import React from "react";
import { Header } from "@mhadm/ui-kit/components/layout/Header";
import { ensureDevLandingEnabled } from "../_utils";
import { BookingConfirmationContainer } from "@mhadm/ui-kit/components/molecules";

export default function MinorHotelBookingConfirmationPage() {
  ensureDevLandingEnabled();

  return (
    <main>
      <Header theme="light" size="small" />

      <BookingConfirmationContainer />
    </main>
  );
}
