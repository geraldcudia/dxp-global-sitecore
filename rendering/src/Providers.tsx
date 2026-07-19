"use client";
import React from "react";
import {
  ComponentPropsCollection,
  ComponentPropsContext,
  Page,
  SitecoreProvider,
} from "@sitecore-content-sdk/nextjs";
import scConfig from "sitecore.config";
import { clientComponentMap as components } from "src/sitecore-component-map";
import { PropertyListingStateProvider } from "./app/[site]/[locale]/property-listing/_state/PropertyListingStateProvider";
import { PropertyListingRouteSync } from "./app/[site]/[locale]/property-listing/_components/PropertyListingRouteSync";
import { isPropertyListingPath } from "./app/[site]/[locale]/property-listing/_state/property-listing-flow.config";
import { PropertyDetailsStateProvider } from "./app/[site]/[locale]/property-details/_state/PropertyDetailsStateProvider";
import { PropertyDetailsRouteSync } from "./app/[site]/[locale]/property-details/_components/PropertyDetailsRouteSync";
import { isPropertyDetailsPath } from "./app/[site]/[locale]/property-details/_state/property-details-flow.config";
import { BookingStateProvider } from "./app/[site]/[locale]/booking/_state/BookingStateProvider";
import { BookingRouteSync } from "./app/[site]/[locale]/booking/_components/BookingRouteSync";
import { isBookingPath } from "./app/[site]/[locale]/booking/_state/booking-flow.config";
import type { GetReservationData } from "./mh-web-core/sdk-api/src/generated/reservation/models/getReservationData";
import type { Nationality } from "./mh-web-core/sdk-api/src/generated/reservation/models/nationality";
import type { CountryCode } from "./mh-web-core/sdk-api/src/generated/reservation/models/countryCode";
import type { PropertyDetailContainerProps } from "./mh-web-core/ui-kit/src/components/molecules/PropertyDetailContainer/property-detail-container";
import { BookingConfirmationStateProvider } from "./app/[site]/[locale]/confirmation/_state/BookingConfirmationStateProvider";
import { BookingConfirmationRouteSync } from "./app/[site]/[locale]/confirmation/_components/BookingConfirmationRouteSync";
import { isConfirmationPath } from "./app/[site]/[locale]/confirmation/_state/confirmation-flow.config";

export default function Providers({
  children,
  page,
  componentProps = {},
  pathSegments = [],
  initialPropertyDetailsState,
  initialBookingState,
  initialConfirmationState,
}: {
  children: React.ReactNode;
  page: Page;
  componentProps?: ComponentPropsCollection;
  pathSegments?: string[];
  initialPropertyDetailsState?: {
    containerProps?: PropertyDetailContainerProps | null;
    error?: string | null;
  };
  initialBookingState?: {
    reservationId?: string;
    detail?: GetReservationData | null;
    nationalities?: Nationality[] | null;
    countryCodes?: CountryCode[] | null;
    error?: string | null;
  };
  initialConfirmationState?: {
    reservationData?: GetReservationData | null;
    error?: string | null;
  };
}) {
  const shouldUsePropertyListingState = isPropertyListingPath(pathSegments);
  const shouldUsePropertyDetailsState =
    isPropertyDetailsPath(pathSegments) ||
    initialPropertyDetailsState !== undefined;
  const shouldUseBookingState =
    isBookingPath(pathSegments) || initialBookingState !== undefined;
  const shouldUseConfirmationState =
    isConfirmationPath(pathSegments) || initialConfirmationState !== undefined;

  const content = (
    <ComponentPropsContext value={componentProps}>
      {children}
    </ComponentPropsContext>
  );

  const contentWithPropertyListingState = shouldUsePropertyListingState ? (
    <PropertyListingStateProvider>
      <PropertyListingRouteSync />
      {content}
    </PropertyListingStateProvider>
  ) : (
    content
  );

  const contentWithPropertyDetailsState = shouldUsePropertyDetailsState ? (
    <PropertyDetailsStateProvider initialState={initialPropertyDetailsState}>
      <PropertyDetailsRouteSync />
      {contentWithPropertyListingState}
    </PropertyDetailsStateProvider>
  ) : (
    contentWithPropertyListingState
  );

  const contentWithBookingState = shouldUseBookingState ? (
    <BookingStateProvider initialState={initialBookingState}>
      <BookingRouteSync />
      {contentWithPropertyDetailsState}
    </BookingStateProvider>
  ) : (
    contentWithPropertyDetailsState
  );

  const contentWithConfirmationState = shouldUseConfirmationState ? (
    <BookingConfirmationStateProvider initialState={initialConfirmationState}>
      <BookingConfirmationRouteSync />
      {contentWithBookingState}
    </BookingConfirmationStateProvider>
  ) : (
    contentWithBookingState
  );

  return (
    <SitecoreProvider
      api={scConfig.api}
      componentMap={components}
      page={page}
      loadImportMap={() => import(".sitecore/import-map.client")}
    >
      {contentWithConfirmationState}
    </SitecoreProvider>
  );
}
