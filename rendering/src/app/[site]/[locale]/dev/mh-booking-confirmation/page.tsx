"use client";

import React from "react";
import { Header } from "@mhadm/ui-kit/components/layout/Header";
import { ensureDevLandingEnabled } from "../_utils";
import { BookingConfirmationContainer } from "@mhadm/ui-kit/components/molecules";
import type { BookingConfirmationContainerProps } from "src/mh-web-core/ui-kit/src/components/molecules/BookingConfirmationContainer/BookingConfirmationContainer.types";
import mockData from "src/mh-web-core/ui-kit/src/components/molecules/BookingConfirmationContainer/mock-data.json";

export default function MinorHotelBookingConfirmationPage() {
  ensureDevLandingEnabled();

  return (
    <main>
      <Header theme="light" size="small" />

      <BookingConfirmationContainer {...(mockData as BookingConfirmationContainerProps)} />
    </main>
  );
}
