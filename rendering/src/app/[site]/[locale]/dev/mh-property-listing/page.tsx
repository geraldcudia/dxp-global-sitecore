"use client";

import React from "react";
import { Header } from "@mhadm/ui-kit/components/layout/Header";
import { ensureDevLandingEnabled } from "../_utils";
import { PropertyListingContainer } from "@mhadm/ui-kit/components/molecules";

export default function MinorHotelPage() {
  ensureDevLandingEnabled();

  return (
    <main>
      <Header theme="light" size="small" />

      <PropertyListingContainer />
    </main>
  );
}
