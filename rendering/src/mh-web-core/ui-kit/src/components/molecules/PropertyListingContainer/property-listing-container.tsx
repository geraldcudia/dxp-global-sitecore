"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import { cn } from "../../../lib/utils";
import {
  PropertyListingFilter,
  PropertyListingFilterValues,
  StarRatingOption,
  BrandOption,
  AmenityOption,
  PropertyTypeOption,
  SortOption,
} from "../../atoms/PropertyListingFilter/property-listing-filter";
import { PropertyCard } from "../../atoms/PropertyCard/property-card";
import { Maps } from "../../atoms/Maps/maps";
import type { MarkerData } from "../../atoms/Maps/maps.types";
import { useRouter } from "next/navigation";

import type { PropertyListItem } from "./property-listing-container.types";

export type { PropertyListItem };

export interface PropertyListingContainerProps {
  className?: string;
  properties?: PropertyListItem[];
  defaultViewMode?: "list" | "map";
  priceRangeLimit?: {
    min: number;
    max: number;
    currency: string;
  };

  // PropertyListingFilter options
  starRatingOptions?: StarRatingOption[];
  brandOptions?: BrandOption[];
  amenityOptions?: AmenityOption[];
  propertyTypeOptions?: PropertyTypeOption[];

  // PropertyListingFilter labels
  filtersLabel?: string;
  listLabel?: string;
  mapLabel?: string;
  modalTitleLabel?: string;
  priceRangeLabel?: string;
  minPriceLabel?: string;
  maxPriceLabel?: string;
  starRatingSectionLabel?: string;
  brandSectionLabel?: string;
  showMoreBrandsLabel?: string;
  showLessBrandsLabel?: string;
  amenitiesSectionLabel?: string;
  propertyTypeSectionLabel?: string;
  clearAllLabel?: string;
  applyLabel?: string;

  // PropertyCard labels passed down
  bookingLabel?: string;
  ratesFromLabel?: string;
  perNightLabel?: string;

  propertyDetailUrl?: string;

  showBrand?: boolean;
  showStarRating?: boolean;
  showAmenities?: boolean;
  showPropertyType?: boolean;
  sortOptions?: SortOption[];
  sortByLabel?: string;

  // Maps integrations
  googleMapsApiKey?: string;
  googleMapId?: string;
  mapCenter?: { lat: number; lng: number };

  // Maps labels
  mapApiKeyRequiredLabel?: string;
  mapInvalidCoordinatesLabel?: string;
  newLabel?: string;
  noImageAvailableLabel?: string;
  previousImageLabel?: string;
  nextImageLabel?: string;
  mapZoomControlsLabel?: string;
  zoomInLabel?: string;
  zoomOutLabel?: string;

  // Internal component labels
  noPropertiesMatchedLabel?: string;
  noPropertiesMatchedDescription?: string;
  resetAllFiltersLabel?: string;
  noMatchingPropertiesLabel?: string;
  noMatchingPropertiesDescription?: string;
  interactiveMapLabel?: string;
  interactiveMapDescription?: string;
  propertiesTrackedTemplate?: string;

  // Controlled Filter State (optional)
  filters?: PropertyListingFilterValues;
  onFiltersChange?: (values: PropertyListingFilterValues) => void;
}

const defaultMapCenter = {
  lat: 0,
  lng: 0,
};

export const PropertyListingContainer: React.FC<
  PropertyListingContainerProps
> = ({
  className,
  properties = [],
  defaultViewMode = "list",
  priceRangeLimit = { min: 1500, max: 38000, currency: "THB" },

  // PropertyListingFilter options
  starRatingOptions,
  brandOptions,
  amenityOptions,
  propertyTypeOptions,

  // PropertyListingFilter labels
  filtersLabel,
  listLabel,
  mapLabel,
  modalTitleLabel,
  priceRangeLabel,
  minPriceLabel,
  maxPriceLabel,
  starRatingSectionLabel,
  brandSectionLabel,
  showMoreBrandsLabel,
  showLessBrandsLabel,
  amenitiesSectionLabel,
  propertyTypeSectionLabel,
  clearAllLabel,
  applyLabel,

  // PropertyCard labels
  bookingLabel,
  ratesFromLabel,
  perNightLabel,

  propertyDetailUrl,

  showBrand,
  showStarRating,
  showAmenities,
  showPropertyType,
  sortOptions,
  sortByLabel,

  // Maps integration
  googleMapsApiKey,
  googleMapId,
  mapCenter = defaultMapCenter,

  // Maps labels
  mapApiKeyRequiredLabel,
  mapInvalidCoordinatesLabel,
  newLabel,
  noImageAvailableLabel,
  previousImageLabel,
  nextImageLabel,
  mapZoomControlsLabel,
  zoomInLabel,
  zoomOutLabel,

  // Internal/container labels
  noPropertiesMatchedLabel = "No Properties Matched Your Filters",
  noPropertiesMatchedDescription = "Try widening your price range, toggling ratings, or checking other hotel brands.",
  resetAllFiltersLabel = "Reset All Filters",
  noMatchingPropertiesLabel = "No Matching Properties",
  noMatchingPropertiesDescription = "Try widening your price range or other filter categories.",

  // Controlled Filter State
  filters,
  onFiltersChange,
}) => {
  const router = useRouter();
  const [viewMode, setViewMode] = useState<"list" | "map">(defaultViewMode);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mapMounted, setMapMounted] = useState(false);

  useEffect(() => {
    setMapMounted(true);
  }, []);

  const [localFilters, setLocalFilters] = useState<PropertyListingFilterValues>(
    () => ({
      priceRange: [priceRangeLimit.min, priceRangeLimit.max],
      starRatings: [],
      brands: [],
      amenities: [],
      propertyTypes: [],
      sort: "best-match",
    }),
  );

  const activeFilters = filters !== undefined ? filters : localFilters;
  const handleFiltersChange =
    onFiltersChange !== undefined ? onFiltersChange : setLocalFilters;

  // Sync state if priceRangeLimit prop changes (only in uncontrolled mode)
  useEffect(() => {
    if (filters === undefined) {
      setLocalFilters((prev) => ({
        ...prev,
        priceRange: [priceRangeLimit.min, priceRangeLimit.max],
      }));
    }
  }, [priceRangeLimit.min, priceRangeLimit.max, filters]);

  const filteredProperties = useMemo(() => {
    const filtered = properties.filter((property) => {
      // 1. Price Range filter
      const price = property.pricePerNight;
      if (price !== undefined) {
        if (
          price < activeFilters.priceRange[0] ||
          price > activeFilters.priceRange[1]
        ) {
          return false;
        }
      }

      // 2. Star Ratings filter
      if (activeFilters.starRatings.length > 0) {
        const stars = property.hotelStars;
        if (stars === undefined || !activeFilters.starRatings.includes(stars)) {
          return false;
        }
      }

      // 3. Brands filter
      if (activeFilters.brands.length > 0) {
        const matchesBrand = activeFilters.brands.some(
          (selectedBrandId: string) => {
            const brandOption = brandOptions?.find(
              (b) => b.id === selectedBrandId,
            );
            const brandName = brandOption?.name || selectedBrandId;
            const brandNameLower = brandName.toLowerCase();

            // Try matching propertyBrand.name first
            const propBrandNameLower =
              property.propertyBrand?.name?.toLowerCase() || "";
            if (propBrandNameLower) {
              return (
                propBrandNameLower.includes(brandNameLower) ||
                brandNameLower.includes(propBrandNameLower)
              );
            }

            // Fallback to title matching if propertyBrand name is not available
            const propertyTitleLower = property.title?.toLowerCase() || "";
            return propertyTitleLower.includes(brandNameLower);
          },
        );
        if (!matchesBrand) {
          return false;
        }
      }

      // 4. Amenities filter
      if (activeFilters.amenities.length > 0) {
        const propertyTags = property.tags || [];
        const hasAllAmenities = activeFilters.amenities.every(
          (selectedAmenityCode: string) => {
            const selLower = selectedAmenityCode.toLowerCase();
            return propertyTags.some(
              (tag) =>
                tag.value?.toLowerCase() === selLower ||
                tag.label?.toLowerCase() === selLower,
            );
          },
        );
        if (!hasAllAmenities) {
          return false;
        }
      }

      // 5. Property Type filter
      if (activeFilters.propertyTypes.length > 0) {
        const propertyTags = property.tags || [];
        const matchesType = activeFilters.propertyTypes.some(
          (selectedTypeCode: string) => {
            const selLower = selectedTypeCode.toLowerCase();
            return propertyTags.some(
              (tag) =>
                tag.value?.toLowerCase() === selLower ||
                tag.label?.toLowerCase() === selLower,
            );
          },
        );
        if (!matchesType) {
          return false;
        }
      }

      return true;
    });

    // Frontend Sorting
    const sorted = [...filtered];
    if (activeFilters.sort === "top-guest-rating") {
      sorted.sort((a, b) => {
        const ratingA = a.tripadvisorReviewScore ?? 0;
        const ratingB = b.tripadvisorReviewScore ?? 0;
        return ratingB - ratingA;
      });
    } else if (activeFilters.sort === "price-low-to-high") {
      sorted.sort((a, b) => {
        const priceA = a.pricePerNight ?? 0;
        const priceB = b.pricePerNight ?? 0;
        return priceA - priceB;
      });
    } else if (activeFilters.sort === "price-high-to-low") {
      sorted.sort((a, b) => {
        const priceA = a.pricePerNight ?? 0;
        const priceB = b.pricePerNight ?? 0;
        return priceB - priceA;
      });
    } else if (activeFilters.sort === "recommendation") {
      sorted.sort((a, b) => {
        const recA = a.isRecommended ? 1 : 0;
        const recB = b.isRecommended ? 1 : 0;
        return recB - recA;
      });
    }

    return sorted;
  }, [properties, activeFilters, brandOptions]);

  const getBookingUrl = useCallback(
    (property: PropertyListItem) => {
      const propertyId = property.propertyId || "";
      if (!propertyDetailUrl) {
        return `#rates-${propertyId}`;
      }
      let baseUrl: string;
      if (propertyDetailUrl.includes("{propertyId}")) {
        baseUrl = propertyDetailUrl.replace("{propertyId}", propertyId);
      } else {
        const base = propertyDetailUrl.endsWith("/")
          ? propertyDetailUrl.slice(0, -1)
          : propertyDetailUrl;
        baseUrl = `${base}/${propertyId}`;
      }

      if (typeof window !== "undefined") {
        const currentParams = new URLSearchParams(window.location.search);
        const qs = currentParams.toString();
        if (qs) return `${baseUrl}?${qs}`;
      }
      return baseUrl;
    },
    [propertyDetailUrl],
  );

  const markers = useMemo<MarkerData[]>(
    () =>
      filteredProperties
        .filter(
          (p) =>
            typeof p.location?.coordinates?.latitude === "number" &&
            typeof p.location?.coordinates?.longitude === "number",
        )
        .map((p) => ({
          id: p.propertyId || p.propertyCode || p.searchId,
          latitude: p.location!.coordinates!.latitude,
          longitude: p.location!.coordinates!.longitude,
          variant: "compact" as const,
          rate: p.pricePerNight?.toLocaleString("en-US") || "",
          price: p.pricePerNight?.toLocaleString("en-US") || "",
          currencyCode: p.currency || "",
          currency: p.currency,
          tripadvisorReviewScore: p.tripadvisorReviewScore,
          hotelName: p.title || "",
          images:
            p.media?.gallery?.map((img) => ({
              id: img.id,
              url: img.url,
              alt: img.altText,
            })) || [],
          bookingUrl: getBookingUrl(p),
        })),
    [filteredProperties, getBookingUrl],
  );

  const resolvedMapCenter = useMemo(() => {
    const firstWithCoords = filteredProperties.find(
      (p) =>
        typeof p.location?.coordinates?.latitude === "number" &&
        typeof p.location?.coordinates?.longitude === "number",
    );
    if (firstWithCoords && firstWithCoords.location?.coordinates) {
      return {
        lat: firstWithCoords.location.coordinates.latitude,
        lng: firstWithCoords.location.coordinates.longitude,
      };
    }
    return mapCenter;
  }, [filteredProperties, mapCenter]);

  const handleClearFilters = () => {
    handleFiltersChange({
      priceRange: [priceRangeLimit.min, priceRangeLimit.max],
      starRatings: [],
      brands: [],
      amenities: [],
      propertyTypes: [],
      sort: "best-match",
    });
  };

  return (
    <div className={className}>
      <div
        className={cn(
          "w-full flex flex-col gap-6 py-10 px-4 md:py-8 md:px-12 bg-base-secondary-lower",
        )}
      >
        <PropertyListingFilter
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          isModalOpen={isModalOpen}
          onModalOpenChange={setIsModalOpen}
          selectedValues={activeFilters}
          onSelectedValuesChange={handleFiltersChange}
          priceRangeLimit={priceRangeLimit}
          filtersLabel={filtersLabel}
          starRatingOptions={starRatingOptions}
          brandOptions={brandOptions}
          amenityOptions={amenityOptions}
          propertyTypeOptions={propertyTypeOptions}
          showBrand={showBrand}
          showStarRating={showStarRating}
          showAmenities={showAmenities}
          showPropertyType={showPropertyType}
          sortOptions={sortOptions}
          sortByLabel={sortByLabel}
          listLabel={listLabel}
          mapLabel={mapLabel}
          modalTitleLabel={modalTitleLabel}
          priceRangeLabel={priceRangeLabel}
          minPriceLabel={minPriceLabel}
          maxPriceLabel={maxPriceLabel}
          starRatingSectionLabel={starRatingSectionLabel}
          brandSectionLabel={brandSectionLabel}
          showMoreBrandsLabel={showMoreBrandsLabel}
          showLessBrandsLabel={showLessBrandsLabel}
          amenitiesSectionLabel={amenitiesSectionLabel}
          propertyTypeSectionLabel={propertyTypeSectionLabel}
          clearAllLabel={clearAllLabel}
          applyLabel={applyLabel}
        />

        {viewMode === "map" ? (
          <div className="w-full flex flex-col lg:flex-row gap-4 items-start justify-between">
            {/* Left Column: Stack of Vertical Property Cards (440px wide on desktop) */}
            <div className="hidden md:flex md:w-[440px] flex-col gap-4 shrink-0">
              {filteredProperties.length > 0 ? (
                filteredProperties.map((property) => (
                  <PropertyCard
                    key={
                      property.propertyId ||
                      property.propertyCode ||
                      property.searchId
                    }
                    title={property.title || ""}
                    rating={property.tripadvisorReviewScore || 0}
                    stars={property.hotelStars || 0}
                    isRecommended={property.isRecommended}
                    propertyBrand={property.propertyBrand}
                    location={property.locationName || property.cityName || ""}
                    images={
                      property.media?.gallery?.map((img) => ({
                        url: img.url,
                        alt: img.altText || `${property.title || "Property"} view`,
                      })) || []
                    }
                    currency={property.currency}
                    pricePerNight={property.pricePerNight}
                    tags={
                      (property.tags || [])
                        .map((t) => t.label)
                        .filter(Boolean) as string[]
                    }
                    bookingUrl={getBookingUrl(property)}
                    variant="vertical"
                    bookingLabel={bookingLabel}
                    ratesFromLabel={ratesFromLabel}
                    perNightLabel={perNightLabel}
                  />
                ))
              ) : (
                <div className="w-full bg-white border border-gray-100 py-16 px-6 text-center shadow-sm select-none">
                  <span className="text-5xl">🔍</span>
                  <h3 className="text-lg font-bold text-text-on-light-strong mt-4 uppercase tracking-wide">
                    {noMatchingPropertiesLabel}
                  </h3>
                  <p className="text-sm text-gray-500 mt-2">
                    {noMatchingPropertiesDescription}
                  </p>
                </div>
              )}
            </div>

            {/* Right Column: Google Maps */}
            <div className="grow min-w-0 min-h-[460px] h-[600px] lg:h-[786px] w-full sticky top-4">
              {mapMounted && (
                <Maps
                  apiKey={googleMapsApiKey}
                  mapId={googleMapId}
                  center={resolvedMapCenter}
                  zoom={12}
                  variant="light"
                  markers={markers}
                  className="h-full w-full"
                  perNightLabel={perNightLabel}
                  viewRoomRateLabel={bookingLabel}
                  mapApiKeyRequiredLabel={mapApiKeyRequiredLabel}
                  mapInvalidCoordinatesLabel={mapInvalidCoordinatesLabel}
                  newLabel={newLabel}
                  noImageAvailableLabel={noImageAvailableLabel}
                  previousImageLabel={previousImageLabel}
                  nextImageLabel={nextImageLabel}
                  mapZoomControlsLabel={mapZoomControlsLabel}
                  zoomInLabel={zoomInLabel}
                  zoomOutLabel={zoomOutLabel}
                  onViewRoomRate={(markerId) => {
                    const marker = markers.find((m) => m.id === markerId);
                    if (marker?.bookingUrl && marker.bookingUrl !== "#") {
                      router.push(marker.bookingUrl);
                    }
                  }}
                />
              )}
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-6 w-full">
            {filteredProperties.length > 0 ? (
              filteredProperties.map((property) => (
                <PropertyCard
                  key={
                    property.propertyId ||
                    property.propertyCode ||
                    property.searchId
                  }
                  title={property.title || ""}
                  rating={property.tripadvisorReviewScore || 0}
                  stars={property.hotelStars || 0}
                  isRecommended={property.isRecommended}
                  propertyBrand={property.propertyBrand}
                  location={property.locationName || property.cityName || ""}
                  images={
                    property.media?.gallery?.map((img) => ({
                      url: img.url,
                      alt: img.altText || `${property.title || "Property"} view`,
                    })) || []
                  }
                  currency={property.currency}
                  pricePerNight={property.pricePerNight}
                  tags={
                    (property.tags || [])
                      .map((t) => t.label)
                      .filter(Boolean) as string[]
                  }
                  bookingUrl={getBookingUrl(property)}
                  variant="horizontal"
                  bookingLabel={bookingLabel}
                  ratesFromLabel={ratesFromLabel}
                  perNightLabel={perNightLabel}
                />
              ))
            ) : (
              <div className="w-full bg-white border border-gray-100 py-16 px-6 text-center shadow-sm select-none">
                <span className="text-5xl">🔍</span>
                <h3 className="text-lg font-bold text-text-on-light-strong mt-4 uppercase tracking-wide">
                  {noPropertiesMatchedLabel}
                </h3>
                <p className="text-sm text-gray-500 mt-2 max-w-sm mx-auto">
                  {noPropertiesMatchedDescription}
                </p>
                <button
                  onClick={handleClearFilters}
                  className="mt-6 bg-base-brand hover:bg-brand-minor-navy-800 text-white text-[14px] font-sans font-medium uppercase tracking-[1.2px] py-2.5 px-6 transition-colors duration-200 cursor-pointer outline-none border-0"
                >
                  {resetAllFiltersLabel}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default PropertyListingContainer;
