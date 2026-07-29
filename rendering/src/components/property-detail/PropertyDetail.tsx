"use client";

import React, { useCallback, useMemo } from "react";
import { useRouter, usePathname } from "next/navigation";
import { PropertyDetailContainer } from "@mhadm/ui-kit/components/molecules";
import type { RateCardData } from "src/mh-web-core/ui-kit/src/components/atoms/RoomRate/room-rate";
import { PropertyDetailsStateProvider } from "src/app/[site]/[locale]/property-details/_state/PropertyDetailsStateProvider";
import { PropertyDetailsRouteSync } from "src/app/[site]/[locale]/property-details/_components/PropertyDetailsRouteSync";
import {
  usePropertyDetails,
  usePropertySearchParams,
} from "src/app/[site]/[locale]/property-details/_state/usePropertyDetailsState";
import { createNewReservation } from "src/mh-web-core/sdk-api/src/reservation-api";
import { isPropertyDetailsPath } from "src/app/[site]/[locale]/property-details/_state/property-details-flow.config";
import type { PropertyDetailProps } from "./PropertyDetail.types";

// ─── HELPERS ─────────────────────────────────────────────────────────────────
function asFieldValue(value: string | undefined): { value: string } {
  return { value: value ?? "" };
}

// ─── FALLBACK CONSTANTS ──────────────────────────────────────────────────────
const FALLBACKS = {
  viewRoomDetailsLabel: { value: "VIEW ROOM DETAILS" },
  showAllRatesLabel: { value: "SHOW ALL RATES" },
  ratesFromLabel: { value: "From" },
  roomsHeadingLabel: { value: "Rooms" },
  noImageLabel: { value: "No image available" },
  emptyStateLabel: { value: "No rooms available" },
  prevImageAriaLabel: { value: "Previous image" },
  nextImageAriaLabel: { value: "Next image" },
  viewGalleryAriaLabel: { value: "View gallery" },
  view360AriaLabel: { value: "360 view" },
  brandLogoAlt: { value: "Minor Hotels" },
  prevSlideAriaLabel: { value: "Previous slide" },
  nextSlideAriaLabel: { value: "Next slide" },
  selectCurrencyAriaLabel: { value: "Select currency" },
  closeFiltersAriaLabel: { value: "Close Filters" },
  minPriceSliderAriaLabel: { value: "Minimum Price Limit" },
  maxPriceSliderAriaLabel: { value: "Maximum Price Limit" },
  roomDetailsModalTitleLabel: { value: "Room Details" },
  roomDetailsModalAmenitiesLabel: { value: "Amenities" },
  roomDetailsModalHighlightsLabel: { value: "Room Highlights" },
  bookingFormUrl: {
    value: {
      href: "/booking/{bookingId}",
      text: "Book Now",
    },
  },
  propertyInfoCTALabel: { value: "READ MORE" },
  propertyInfoAllAmenitiesLabel: { value: "All Amenities" },
  amenitiesModalTitleLabel: { value: "All Amenities" },
  amenitiesYoullEnjoyTitleLabel: { value: "Amenities You'll Enjoy" },
  moreAmenitiesTitleLabel: { value: "More Amenities" },
  closeLabel: { value: "Close" },
  featuresTitleLabel: { value: "Features" },
  readLessLabel: { value: "Read Less" },
  policiesTitleLabel: { value: "Policies" },
  checkInLabel: { value: "Check-in" },
  checkOutLabel: { value: "Check-out" },
  amenityHighlightsGroupLabel: { value: "Highlights" },
  amenityServicesGroupLabel: { value: "Amenities & Services" },
  amenityBathroomGroupLabel: { value: "Bath & Bathroom" },
  memberTierPrefix: { value: "You are enjoying " },
  memberTierSuffix: { value: " rate" },
  benefit1Label: { value: "Direct booking earn up to 200 credits" },
  benefit2Label: { value: "Best flexible rate guarantee" },
  detailCloseAriaLabel: { value: "Close" },
  remainingRoomsBadgeLabel: { value: "Only {count} rooms left" },
  breakfastAddonCurrency: { value: "THB" },
  breakfastAddonLabel: { value: "Add breakfast" },
  selectLabel: { value: "Select" },
  closeRateAriaLabel: { value: "Close rate details" },
};

const PropertyDetailContent = (props: PropertyDetailProps) => {
  const { fields } = props;
  const router = useRouter();

  // ─── FIELD GUARDS ───────────────────────────────────────────────────────────
  const viewRoomDetailsLabel =
    fields?.ViewRoomDetailsLabel ?? FALLBACKS.viewRoomDetailsLabel;
  const showAllRatesLabel =
    fields?.ShowAllRatesLabel ?? FALLBACKS.showAllRatesLabel;
  const roomsHeadingLabel =
    fields?.RoomsHeadingLabel ?? FALLBACKS.roomsHeadingLabel;
  const noImageLabel = fields?.NoImageLabel ?? FALLBACKS.noImageLabel;
  const emptyStateLabel = fields?.EmptyStateLabel ?? FALLBACKS.emptyStateLabel;
  const prevImageAriaLabel =
    fields?.PrevImageAriaLabel ?? FALLBACKS.prevImageAriaLabel;
  const nextImageAriaLabel =
    fields?.NextImageAriaLabel ?? FALLBACKS.nextImageAriaLabel;
  const viewGalleryAriaLabel =
    fields?.ViewGalleryAriaLabel ?? FALLBACKS.viewGalleryAriaLabel;
  const view360AriaLabel =
    fields?.View360AriaLabel ?? FALLBACKS.view360AriaLabel;
  const brandLogoAlt = fields?.BrandLogoAlt ?? FALLBACKS.brandLogoAlt;
  const prevSlideAriaLabel =
    fields?.PrevSlideAriaLabel ?? FALLBACKS.prevSlideAriaLabel;
  const nextSlideAriaLabel =
    fields?.NextSlideAriaLabel ?? FALLBACKS.nextSlideAriaLabel;
  const selectCurrencyAriaLabel =
    fields?.SelectCurrencyAriaLabel ?? FALLBACKS.selectCurrencyAriaLabel;
  const closeFiltersAriaLabel =
    fields?.CloseFiltersAriaLabel ?? FALLBACKS.closeFiltersAriaLabel;
  const minPriceSliderAriaLabel =
    fields?.MinPriceSliderAriaLabel ?? FALLBACKS.minPriceSliderAriaLabel;
  const maxPriceSliderAriaLabel =
    fields?.MaxPriceSliderAriaLabel ?? FALLBACKS.maxPriceSliderAriaLabel;
  const roomDetailsModalTitleLabel =
    fields?.RoomDetailsModalTitleLabel ?? FALLBACKS.roomDetailsModalTitleLabel;
  const amenityHighlightsGroupLabel =
    fields?.AmenityHighlightsGroupLabel ??
    FALLBACKS.amenityHighlightsGroupLabel;
  const amenityServicesGroupLabel =
    fields?.AmenityServicesGroupLabel ?? FALLBACKS.amenityServicesGroupLabel;
  const amenityBathroomGroupLabel =
    fields?.AmenityBathroomGroupLabel ?? FALLBACKS.amenityBathroomGroupLabel;
  const readMoreLabel =
    fields?.PropertyInfoCTALabel ?? FALLBACKS.propertyInfoCTALabel;
  const allAmenitiesLabel =
    fields?.PropertyInfoAllAmenitiesLabel ??
    FALLBACKS.propertyInfoAllAmenitiesLabel;
  const amenitiesModalTitleLabel =
    fields?.AmenitiesModalTitleLabel ?? FALLBACKS.amenitiesModalTitleLabel;
  const amenitiesYoullEnjoyTitleLabel =
    fields?.AmenitiesYoullEnjoyTitleLabel ??
    FALLBACKS.amenitiesYoullEnjoyTitleLabel;
  const moreAmenitiesTitleLabel =
    fields?.MoreAmenitiesTitleLabel ?? FALLBACKS.moreAmenitiesTitleLabel;
  const closeLabel = fields?.AmenitiesCloseLabel ?? FALLBACKS.closeLabel;
  const featuresTitleLabel =
    fields?.FeaturesTitleLabel ?? FALLBACKS.featuresTitleLabel;
  const readLessLabel = fields?.ReadLessLabel ?? FALLBACKS.readLessLabel;
  const policiesTitleLabel =
    fields?.PoliciesTitleLabel ?? FALLBACKS.policiesTitleLabel;
  const checkInLabel = fields?.CheckInLabel ?? FALLBACKS.checkInLabel;
  const checkOutLabel = fields?.CheckOutLabel ?? FALLBACKS.checkOutLabel;
  const fromLabel = fields?.RatesFromLabel ?? FALLBACKS.ratesFromLabel;
  const memberTierPrefix =
    fields?.MemberTierPrefix ?? FALLBACKS.memberTierPrefix;
  const memberTierSuffix =
    fields?.MemberTierSuffix ?? FALLBACKS.memberTierSuffix;
  const benefit1Label = fields?.Benefit1Label ?? FALLBACKS.benefit1Label;
  const benefit2Label = fields?.Benefit2Label ?? FALLBACKS.benefit2Label;
  const detailCloseAriaLabel =
    fields?.DetailCloseAriaLabel ?? FALLBACKS.detailCloseAriaLabel;
  const remainingRoomsBadgeLabel =
    fields?.RemainingRoomsBadgeLabel ?? FALLBACKS.remainingRoomsBadgeLabel;
  const breakfastAddonCurrency = FALLBACKS.breakfastAddonCurrency;
  const breakfastAddonLabel = FALLBACKS.breakfastAddonLabel;
  const selectLabel = FALLBACKS.selectLabel;
  const closeRateAriaLabel = FALLBACKS.closeRateAriaLabel;

  const { containerProps, status, error } = usePropertyDetails();
  const { checkIn, checkOut, adults, children } = usePropertySearchParams();

  // ─── SUMMARY WITH SITECORE LABEL OVERRIDES ────────────────────────────────
  const summaryWithLabels = useMemo(() => {
    if (!containerProps?.summary) return undefined;

    return {
      ...containerProps.summary,
      fields: {
        ...containerProps.summary.fields,
        hero: {
          ...containerProps.summary.fields.hero,
          photoLibraryLabel: asFieldValue(fields?.PhotoLibraryLabel?.value),
          view360Label: asFieldValue(fields?.View360Label?.value),
          shareLabel: asFieldValue(fields?.ShareLabel?.value),
        },
        readMoreLabel: asFieldValue(readMoreLabel.value),
        readLessLabel: asFieldValue(readLessLabel.value),
        allAmenitiesLabel: asFieldValue(allAmenitiesLabel.value),
        modalTitle: asFieldValue(amenitiesModalTitleLabel.value),
        amenitiesYoullEnjoyTitleLabel: asFieldValue(
          amenitiesYoullEnjoyTitleLabel.value,
        ),
        moreAmenitiesTitleLabel: asFieldValue(moreAmenitiesTitleLabel.value),
        closeLabel: asFieldValue(closeLabel.value),
        featuresTitleLabel: asFieldValue(featuresTitleLabel.value),
        policiesTitleLabel: asFieldValue(policiesTitleLabel.value),
        checkInLabel: asFieldValue(checkInLabel.value),
        checkOutLabel: asFieldValue(checkOutLabel.value),
      },
    };
  }, [
    containerProps?.summary,
    fields,
    readMoreLabel,
    readLessLabel,
    allAmenitiesLabel,
    amenitiesModalTitleLabel,
    amenitiesYoullEnjoyTitleLabel,
    moreAmenitiesTitleLabel,
    closeLabel,
    featuresTitleLabel,
    policiesTitleLabel,
    checkInLabel,
    checkOutLabel,
  ]);

  const handleRateSelect = useCallback(
    async (code: RateCardData["codeForReservation"]) => {
      if (!code) return;

      const from = checkIn;
      const to = checkOut;

      if (!from || !to) {
        console.error("Check-in and check-out dates are required");
        return;
      }

      try {
        const reservationId = await createNewReservation({
          from,
          to,
          codeForReservation: {
            propertyCode: code.propertyCode,
            roomCode: code.roomCode,
            ratePlanCode: code.ratePlanCode,
            rateGroupCode: code.rateGroupCode,
          },
          rooms: [
            {
              adultsCount: adults,
              childrenCount: children,
              childAges:
                children > 0 ? Array.from({ length: children }, () => 5) : [],
            },
          ],
        });

        router.push(`/booking/${reservationId}`);
      } catch (err) {
        console.error("Failed to create reservation", err);
      }
    },
    [checkIn, checkOut, adults, children, router],
  );

  // ─── ROOMS WITH ONSELECT WIRED + BADGE BUILT FROM TEMPLATE ────────────────
  const roomsWithHandlers = useMemo(() => {
    if (!containerProps?.rooms) return undefined;
    const badgeTemplate = remainingRoomsBadgeLabel?.value;
    return containerProps.rooms.map((room) => ({
      ...room,
      badge:
        badgeTemplate &&
        typeof room.remainingRooms === "number" &&
        room.remainingRooms > 0
          ? badgeTemplate.replace("{count}", String(room.remainingRooms))
          : undefined,
      rates: room.rates?.map((rate: RateCardData) => ({
        ...rate,
        breakfastAddonLabel: rate.breakfastAddonLabel || breakfastAddonLabel?.value,
        breakfastAddonCurrency: rate.breakfastAddonCurrency || breakfastAddonCurrency?.value,
        selectLabel: rate.selectLabel || selectLabel?.value,
        onSelect: () => handleRateSelect(rate.codeForReservation),
      })),
    }));
  }, [containerProps?.rooms, handleRateSelect, remainingRoomsBadgeLabel, breakfastAddonLabel, breakfastAddonCurrency, selectLabel]);

  if (status === "loading") {
    return (
      <div className="flex flex-col items-center justify-center py-40 select-none">
        <div className="size-10 border-4 border-base-brand border-t-transparent rounded-full animate-spin"></div>
        <span className="text-sm text-gray-500 mt-4 font-sans font-medium uppercase tracking-[1.2px]">
          Loading Property Details...
        </span>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="max-w-md mx-auto my-20 p-6 bg-white border border-gray-100 text-center shadow-sm rounded">
        <span className="text-5xl">⚠️</span>
        <h3 className="text-lg font-bold text-text-on-light-strong mt-4 uppercase tracking-wide">
          Error Loading Property
        </h3>
        <p className="text-sm text-gray-500 mt-2">{error}</p>
      </div>
    );
  }

  if (!containerProps) {
    return (
      <div className="max-w-md mx-auto my-20 p-6 bg-white border border-gray-100 text-center shadow-sm rounded">
        <span className="text-5xl">🔍</span>
        <h3 className="text-lg font-bold text-text-on-light-strong mt-4 uppercase tracking-wide">
          No Property Data
        </h3>
        <p className="text-sm text-gray-500 mt-2">
          No data available for this property.
        </p>
      </div>
    );
  }

  return (
    <PropertyDetailContainer
      summary={summaryWithLabels}
      rooms={roomsWithHandlers}
      filterConfig={containerProps.filterConfig}
      viewDetailsLabel={viewRoomDetailsLabel?.value}
      showAllRatesLabel={showAllRatesLabel?.value}
      detailModalTitle={roomDetailsModalTitleLabel?.value}
      amenityHighlightsGroupLabel={amenityHighlightsGroupLabel?.value}
      amenityServicesGroupLabel={amenityServicesGroupLabel?.value}
      amenityBathroomGroupLabel={amenityBathroomGroupLabel?.value}
      roomsHeadingLabel={roomsHeadingLabel?.value}
      noImageLabel={noImageLabel?.value}
      emptyStateLabel={emptyStateLabel?.value}
      prevImageAriaLabel={prevImageAriaLabel?.value}
      nextImageAriaLabel={nextImageAriaLabel?.value}
      viewGalleryAriaLabel={viewGalleryAriaLabel?.value}
      view360AriaLabel={view360AriaLabel?.value}
      brandLogoAlt={brandLogoAlt?.value}
      prevSlideAriaLabel={prevSlideAriaLabel?.value}
      nextSlideAriaLabel={nextSlideAriaLabel?.value}
      selectCurrencyAriaLabel={selectCurrencyAriaLabel?.value}
      closeFiltersAriaLabel={closeFiltersAriaLabel?.value}
      minPriceSliderAriaLabel={minPriceSliderAriaLabel?.value}
      maxPriceSliderAriaLabel={maxPriceSliderAriaLabel?.value}
      fromLabel={fromLabel?.value}
      memberTierPrefix={memberTierPrefix?.value}
      memberTierSuffix={memberTierSuffix?.value}
      benefit1Label={benefit1Label?.value}
      benefit2Label={benefit2Label?.value}
      closeRateAriaLabel={closeRateAriaLabel?.value}
      detailCloseAriaLabel={detailCloseAriaLabel?.value}
    />
  );
};

// ─── MAIN DEFAULT EXPORT ──────────────────────────────────────────────────────
export const Default = (props: PropertyDetailProps): React.JSX.Element => {
  const pathname = usePathname() || "";
  const segments = pathname.split("/").filter(Boolean);
  const isDetailsPath = isPropertyDetailsPath(segments);

  if (isDetailsPath) {
    return <PropertyDetailContent {...props} />;
  }

  return (
    <PropertyDetailsStateProvider>
      <PropertyDetailsRouteSync />
      <PropertyDetailContent {...props} />
    </PropertyDetailsStateProvider>
  );
};
