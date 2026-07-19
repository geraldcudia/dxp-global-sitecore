"use client";

import React from "react";
import { ensureDevLandingEnabled } from "../_utils";
import { BookingContainer } from "@mhadm/ui-kit/components/molecules";
import { Header } from "@mhadm/ui-kit/components/layout/Header";

export default function MinorHotelPage() {
  ensureDevLandingEnabled();

  return (
    <main>
      <Header theme="light" position="sticky" />
      <BookingContainer />
    </main>
  );
}
