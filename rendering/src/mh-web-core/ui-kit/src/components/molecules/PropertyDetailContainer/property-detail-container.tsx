"use client";

import React, { useState, useCallback, useMemo } from "react";
import { DynamicIcon } from "../../../assets/icons/DynamicIcon";
import { cn } from "../../../lib/utils";
import {
  PropertyDetailSummary,
  type PropertyDetailSummaryProps,
} from "../../atoms/PropertyDetailSummary";
import {
  RoomListingFilter,
  type RoomListingFilterValues,
  type RoomTypeOption,
  type RoomAmenityOption,
} from "../../atoms/RoomListingFilter/room-listing-filter";
import { RoomCards } from "../../atoms/RoomCards/room-cards";
import { RoomDetail } from "../../atoms/RoomDetail/room-detail";
import type {
  RoomDetailHighlightItem,
  RoomDetailAmenityItem,
} from "../../atoms/RoomDetail/room-detail";
import { RoomRate } from "../../atoms/RoomRate/room-rate";
import type { RateCardData } from "../../atoms/RoomRate/room-rate";
import mockData from "./mock-data.json";

/* -------------------------------------------------------------------------- */
/*                                    Types                                   */
/* -------------------------------------------------------------------------- */

type RoomDetailData = {
  roomName: string;
  description?: string;
  images?: string[];
  highlights?: RoomDetailHighlightItem[];
  highlightsItems?: RoomDetailAmenityItem[];
  amenitiesItems?: RoomDetailAmenityItem[];
  bathroomAmenitiesItems?: RoomDetailAmenityItem[];
};

type RoomItem = {
  roomId: string;
  roomName: string;
  images: string[];
  highlights?: Array<{ icon: string; label: string }>;
  facilities?: string[];
  badge?: string;
  remainingRooms?: number;
  price: number;
  currency?: string;
  duration?: string;
  brandId?: string;
  roomDetail?: RoomDetailData;
  rates?: RateCardData[];
};

type FilterConfig = {
  priceRangeLimit?: { min: number; max: number; currency: string };
  roomTypeOptions?: RoomTypeOption[];
  roomAmenityOptions?: RoomAmenityOption[];
};

export type PropertyDetailContainerProps = {
  className?: string;

  summary?: PropertyDetailSummaryProps;

  rooms?: RoomItem[];
  filterConfig?: FilterConfig;

  // Room card labels
  viewDetailsLabel?: string;
  showAllRatesLabel?: string;
  fromLabel?: string;

  // Rooms section heading
  roomsHeadingLabel?: string;

  // Filter labels
  filtersLabel?: string;
  modalTitleLabel?: string;
  priceRangeLabel?: string;
  minPriceLabel?: string;
  maxPriceLabel?: string;
  roomTypeSectionLabel?: string;
  roomAmenitiesSectionLabel?: string;
  clearAllLabel?: string;
  applyLabel?: string;

  // Filter aria-labels
  selectCurrencyAriaLabel?: string;
  closeFiltersAriaLabel?: string;
  minPriceSliderAriaLabel?: string;
  maxPriceSliderAriaLabel?: string;

  // Rate overlay labels
  memberTierName?: string;
  memberTierPrefix?: string;
  memberTierSuffix?: string;
  benefit1Label?: string;
  benefit2Label?: string;
  closeRateAriaLabel?: string;

  // Detail modal labels
  detailModalTitle?: string;
  detailCloseAriaLabel?: string;

  // Detail modal amenity group labels
  amenityHighlightsGroupLabel?: string;
  amenityServicesGroupLabel?: string;
  amenityBathroomGroupLabel?: string;

  // Detail modal aria-labels
  noImageLabel?: string;

  // Room card aria-labels
  prevImageAriaLabel?: string;
  nextImageAriaLabel?: string;
  viewGalleryAriaLabel?: string;
  view360AriaLabel?: string;

  // PropertyDetailSummary aria-labels
  brandLogoAlt?: string;
  prevSlideAriaLabel?: string;
  nextSlideAriaLabel?: string;

  // Empty state
  emptyStateLabel?: string;
};

/* -------------------------------------------------------------------------- */
/*                              Mock Data                                     */
/* -------------------------------------------------------------------------- */

const coercedMock = mockData as Record<string, unknown>;
const defaultSummary: PropertyDetailSummaryProps =
  (coercedMock.summary as PropertyDetailSummaryProps) ?? {
    fields: {
      hero: {
        hotelName: "",
        photoLibraryLabel: "",
        view360Label: "",
        shareLabel: "",
      },
      location: { addressLabel: "" },
      description: "",
      readMoreLabel: "",
      readLessLabel: "",
      allAmenitiesLabel: "",
      modalTitle: "",
      amenitiesYoullEnjoyTitleLabel: "",
      moreAmenitiesTitleLabel: "",
      closeLabel: "",
      featuresTitleLabel: "",
      policiesTitleLabel: "",
      checkInLabel: "",
      checkOutLabel: "",
    },
    heroImages: [],
    amenities: [],
    features: [],
    policies: { checkInTime: "", checkOutTime: "" },
  };
const defaultRooms: RoomItem[] = (coercedMock.rooms as RoomItem[]) ?? [];
const defaultFilterConfig: FilterConfig =
  (coercedMock.filterConfig as FilterConfig) ?? {};

/* -------------------------------------------------------------------------- */
/*                              Component                                     */
/* -------------------------------------------------------------------------- */

export const PropertyDetailContainer: React.FC<
  PropertyDetailContainerProps
> = ({
  className,
  summary = defaultSummary,
  rooms = defaultRooms,
  filterConfig = defaultFilterConfig,
  viewDetailsLabel = "View room details",
  showAllRatesLabel = "Show all rates",
  fromLabel,
  roomsHeadingLabel = "Rooms",
  filtersLabel,
  modalTitleLabel,
  priceRangeLabel,
  minPriceLabel,
  maxPriceLabel,
  roomTypeSectionLabel,
  roomAmenitiesSectionLabel,
  clearAllLabel,
  applyLabel,
  selectCurrencyAriaLabel,
  closeFiltersAriaLabel,
  minPriceSliderAriaLabel,
  maxPriceSliderAriaLabel,
  memberTierName = "Silver Tier",
  memberTierPrefix,
  memberTierSuffix,
  benefit1Label,
  benefit2Label,
  closeRateAriaLabel,
  detailModalTitle,
  detailCloseAriaLabel,
  amenityHighlightsGroupLabel,
  amenityServicesGroupLabel,
  amenityBathroomGroupLabel,
  noImageLabel,
  prevImageAriaLabel,
  nextImageAriaLabel,
  viewGalleryAriaLabel,
  view360AriaLabel,
  brandLogoAlt,
  prevSlideAriaLabel,
  nextSlideAriaLabel,
  emptyStateLabel = "No rooms available",
}) => {
  /* --------------------------------- State -------------------------------- */

  const [activeDetailRoomId, setActiveDetailRoomId] = useState<string | null>(
    null,
  );
  const [activeRateRoomId, setActiveRateRoomId] = useState<string | null>(null);
  const [filterModalOpen, setFilterModalOpen] = useState(false);
  const [filters, setFilters] = useState<RoomListingFilterValues>({
    priceRange: [
      filterConfig.priceRangeLimit?.min ?? 5000,
      filterConfig.priceRangeLimit?.max ?? 50000,
    ],
    roomTypes: [],
    roomAmenities: [],
  });

  /* ----------------------------- Callbacks -------------------------------- */

  const handleOpenDetail = useCallback((roomId: string) => {
    setActiveDetailRoomId((prev) => (prev === roomId ? null : roomId));
  }, []);

  const handleCloseDetail = useCallback(() => {
    setActiveDetailRoomId(null);
  }, []);

  const handleOpenRate = useCallback((roomId: string) => {
    setActiveRateRoomId((prev) => (prev === roomId ? null : roomId));
  }, []);

  const handleCloseRate = useCallback(() => {
    setActiveRateRoomId(null);
  }, []);

  /* ----------------------------- Filtering -------------------------------- */

  const filteredRooms = useMemo(() => {
    return rooms.filter((room) => {
      if (
        filters.roomTypes.length > 0 &&
        !filters.roomTypes.includes(
          room.roomName.toLowerCase().replace(/\s+/g, "-"),
        )
      ) {
        return false;
      }
      if (
        filters.roomAmenities.length > 0 &&
        room.facilities &&
        room.facilities.length > 0
      ) {
        const hasMatchingAmenity = filters.roomAmenities.some((amenityId) =>
          room.facilities?.some(
            (f) => f.toLowerCase().replace(/\s+/g, "-") === amenityId,
          ),
        );
        if (!hasMatchingAmenity) return false;
      }
      if (
        room.price < filters.priceRange[0] ||
        room.price > filters.priceRange[1]
      ) {
        return false;
      }
      return true;
    });
  }, [rooms, filters]);

  /* ----------------------------- Derived data ----------------------------- */

  const activeDetailRoom = useMemo(
    () => rooms.find((r) => r.roomId === activeDetailRoomId) ?? null,
    [rooms, activeDetailRoomId],
  );

  /* -------------------------------- Render -------------------------------- */

  return (
    <div className={cn("w-full", className)}>
      {/* PropertyDetailSummary (vertical layout with hero images) */}
      <PropertyDetailSummary
        {...summary}
        layout="vertical"
        brandLogoAlt={brandLogoAlt}
        prevSlideAriaLabel={prevSlideAriaLabel}
        nextSlideAriaLabel={nextSlideAriaLabel}
      />

      {/* Rooms section */}
      <div className="bg-base-secondary-lower flex flex-col gap-stack-lg items-center justify-center py-padding-4xl px-padding-lg sm:px-padding-5xl w-full">
        {/* Rooms heading */}
        <h2 className="typography-h4 text-text-on-light-strong font-heading font-bold text-left self-stretch w-full max-w-[1344px] mx-auto">
          {roomsHeadingLabel}
        </h2>

        {/* Filter row */}
        <div className="flex flex-col gap-stack-lg items-start w-full max-w-[1344px] mx-auto">
          <RoomListingFilter
            selectedValues={filters}
            onSelectedValuesChange={setFilters}
            isModalOpen={filterModalOpen}
            onModalOpenChange={setFilterModalOpen}
            priceRangeLimit={
              filterConfig.priceRangeLimit ?? {
                min: 5000,
                max: 50000,
                currency: "THB",
              }
            }
            roomTypeOptions={filterConfig.roomTypeOptions}
            roomAmenityOptions={filterConfig.roomAmenityOptions}
            filtersLabel={filtersLabel}
            modalTitleLabel={modalTitleLabel}
            priceRangeLabel={priceRangeLabel}
            minPriceLabel={minPriceLabel}
            maxPriceLabel={maxPriceLabel}
            roomTypeSectionLabel={roomTypeSectionLabel}
            roomAmenitiesSectionLabel={roomAmenitiesSectionLabel}
            clearAllLabel={clearAllLabel}
            applyLabel={applyLabel}
            selectCurrencyAriaLabel={selectCurrencyAriaLabel}
            closeFiltersAriaLabel={closeFiltersAriaLabel}
            minPriceSliderAriaLabel={minPriceSliderAriaLabel}
            maxPriceSliderAriaLabel={maxPriceSliderAriaLabel}
          />
        </div>

        {/* Room cards */}
        {filteredRooms.length > 0 ? (
          <div className="flex flex-col gap-stack-lg items-center w-full max-w-[1344px] mx-auto">
            {filteredRooms.map((room) => (
              <div key={room.roomId} className="flex flex-col w-full">
                <RoomCards
                  roomName={room.roomName}
                  images={room.images}
                  highlights={room.highlights}
                  facilities={room.facilities}
                  badge={room.badge}
                  price={room.price}
                  currency={room.currency}
                  duration={room.duration}
                  brandId={room.brandId}
                  fromLabel={fromLabel}
                  viewDetailsLabel={viewDetailsLabel}
                  showAllRatesLabel={showAllRatesLabel}
                  noImageLabel={noImageLabel}
                  prevImageAriaLabel={prevImageAriaLabel}
                  nextImageAriaLabel={nextImageAriaLabel}
                  viewGalleryAriaLabel={viewGalleryAriaLabel}
                  view360AriaLabel={view360AriaLabel}
                  onViewDetails={() => handleOpenDetail(room.roomId)}
                  onShowAllRates={() => handleOpenRate(room.roomId)}
                />

                {/* RoomRate overlay (inline below card, full width) */}
                {activeRateRoomId === room.roomId && room.rates && (
                  <RoomRate
                    isOpen={true}
                    onClose={handleCloseRate}
                    rates={room.rates}
                    memberTierName={memberTierName}
                    memberTierPrefix={memberTierPrefix}
                    memberTierSuffix={memberTierSuffix}
                    benefit1Label={benefit1Label}
                    benefit2Label={benefit2Label}
                    closeAriaLabel={closeRateAriaLabel}
                  />
                )}
              </div>
            ))}
          </div>
        ) : (
          /* Empty state */
          <div className="w-full max-w-[1344px] bg-base-surface border border-outline-ghost py-padding-7xl px-padding-lg text-center shadow-sm select-none rounded-md flex flex-col items-center justify-center gap-stack-md mx-auto">
            <DynamicIcon
              name="search"
              className="size-12 text-text-on-light-muted mx-auto mb-spacing-stack-md"
              aria-hidden
            />
            <h3 className="typography-subheading-lg font-bold text-text-on-light-strong uppercase tracking-wide">
              {emptyStateLabel}
            </h3>
          </div>
        )}
      </div>

      {/* RoomDetail modal (rendered once, data from active room) */}
      {activeDetailRoom && activeDetailRoom.roomDetail && (
        <RoomDetail
          isOpen={true}
          onClose={handleCloseDetail}
          roomName={activeDetailRoom.roomDetail.roomName}
          description={activeDetailRoom.roomDetail.description}
          images={activeDetailRoom.roomDetail.images}
          highlights={activeDetailRoom.roomDetail.highlights}
          amenityGroups={[
            {
              label: amenityHighlightsGroupLabel ?? "Highlights",
              items: activeDetailRoom.roomDetail.highlightsItems ?? [],
            },
            {
              label: amenityServicesGroupLabel ?? "Amenities & Services",
              items: activeDetailRoom.roomDetail.amenitiesItems ?? [],
            },
            {
              label: amenityBathroomGroupLabel ?? "Bath & Bathroom",
              items: activeDetailRoom.roomDetail.bathroomAmenitiesItems ?? [],
            },
          ]}
          modalTitle={detailModalTitle}
          closeButtonAriaLabel={detailCloseAriaLabel}
          noImageLabel={noImageLabel}
        />
      )}
    </div>
  );
};

export default PropertyDetailContainer;
