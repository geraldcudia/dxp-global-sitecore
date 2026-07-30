"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { ComponentProps } from "lib/component-props";
import { Field, LinkField } from "@sitecore-content-sdk/nextjs";
import { PropertyListingContainer } from "@mhadm/ui-kit/components/molecules";
import {
  usePropertyListing,
  usePropertyListingFilters,
} from "../../app/[site]/[locale]/property-listing/_state/usePropertyListingState";
import { PropertyListingStateProvider } from "../../app/[site]/[locale]/property-listing/_state/PropertyListingStateProvider";
import { PropertyListingRouteSync } from "../../app/[site]/[locale]/property-listing/_components/PropertyListingRouteSync";
import { isPropertyListingPath } from "../../app/[site]/[locale]/property-listing/_state/property-listing-flow.config";

export interface RateType {
  id: string;
  name: string;
  description: string;
  tags: string[];
  breakfastPrice: number;
  earnDiscovery: string;
  payDiscovery: string;
  originalPrice: number;
  discountedPrice: number;
  nights: number;
  isDiscoveryRate: boolean;
}

export interface PropertyDetailsType {
  description: string;
  images: string[];
  accommodations: {
    title: string;
    desc: string;
    size: string;
    beds: string;
    image: string;
  }[];
  experiences: { title: string; desc: string; image: string }[];
  amenities: { name: string; icon: string }[];
}

export interface Property {
  id: string;
  title: string;
  imageUrl: string;
  rating: number;
  reviewCount: number;
  tags: string[];
  location: string;
  currency: string;
  pricePerNight: number;
  totalNights: number;
  totalPrice: number;
  exploreUrl: string;
  bookingUrl: string;
  sizeSqm: number;
  beds: string[];
  amenities: string[];
  mapX: number;
  mapY: number;
  rates?: RateType[];
  details?: PropertyDetailsType;
}

export interface SortValueItem {
  name: string;
  displayName: string;
  fields: {
    Value: Field<string>;
  };
}

export interface FilterItems {
  name: string;
  displayName: string;
  fields: {
    Value: Field<string>;
  };
}

export interface PropertyListingFields {
  ViewRoomRateLabel: Field<string>;
  RatesFromLabel: Field<string>;
  PerNightLabel: Field<string>;

  // Search & Filter Panel Labels
  DestinationLabel: Field<string>;
  FilterButtonLabel: Field<string>;
  DatesLabel: Field<string>;
  ListViewLabel: Field<string>;
  MapViewLabel: Field<string>;
  RoomsLabel: Field<string>;
  SearchPanelButtonLabel: Field<string>;
  PriceRangeMin: Field<number>;
  PriceRangeMax: Field<number>;
  ModalTitleLabel: Field<string>;
  PriceRangeLabel: Field<string>;
  MinPriceLabel: Field<string>;
  MaxPriceLabel: Field<string>;
  StarRatingSectionLabel: Field<string>;
  BrandsSectionLabel: Field<string>;
  ShowMoreBrandsLabel: Field<string>;
  AmenitiesSectionLabel: Field<string>;
  PropertyTypeSectionLabel: Field<string>;
  ClearAllLabel: Field<string>;
  ApplyLabel: Field<string>;

  // Maps Labels
  MapApiKeyRequiredLabel: Field<string>;
  MapInvalidCoordinatesLabel: Field<string>;
  NewLabel: Field<string>;
  NoImageAvailableLabel: Field<string>;
  PreviousImageLabel: Field<string>;
  NextImageLabel: Field<string>;
  MapZoomControlsLabel: Field<string>;
  ZoomInLabel: Field<string>;
  ZoomOutLabel: Field<string>;

  // Occupancy Picker Labels & Help Texts
  RoomLabel: Field<string>;
  AdultLabel: Field<string>;
  ChildrenLabel: Field<string>;
  InfantLabel: Field<string>;
  AdultHelpText: Field<string>;
  ChildrenHelpText: Field<string>;
  InfantHelpText: Field<string>;

  // Complex Sitecore Fields
  PromoCodeLink: LinkField; // Maps to the nested jsonValue link object structure

  // Filter Options Fields
  Brand: FilterItems[];
  ShowBrand: Field<boolean>;
  Amenities: FilterItems[];
  ShowAmenities: Field<boolean>;
  PropertyType: FilterItems[];
  ShowPropertyType: Field<boolean>;
  StarRating: FilterItems[];
  ShowStarRating: Field<boolean>;

  //Sorting
  PropertySortByLabel: Field<string>;
  PropertySortOptions: SortValueItem[];
  RoomSortByLabel: Field<string>;
  RoomSortOptions: SortValueItem[];

  PropertyDetailUrl: LinkField;
}

export interface PropertyListingProps extends ComponentProps {
  fields: PropertyListingFields;
}

// ─── FALLBACK CONSTANTS ──────────────────────────────────────────────────────
const FALLBACKS = {
  viewRoomRateLabel: { value: "VIEW ROOM RATE" },
  ratesFromLabel: { value: "Rates from" },
  perNightLabel: { value: "/ night" },

  // Search & Filter Panel Labels
  destinationLabel: { value: "Destination" },
  filterButtonLabel: { value: "Filters" },
  datesLabel: { value: "Check-In & Out" },
  listViewLabel: { value: "List View" },
  mapViewLabel: { value: "Map View" },
  roomsLabel: { value: "Rooms & Guests" },
  searchPanelButtonLabel: { value: "Find Hotels" },
  priceRangeMin: { value: 0 },
  priceRangeMax: { value: 10000 },
  modalTitleLabel: { value: "Filters" },
  priceRangeLabel: { value: "Price Range" },
  minPriceLabel: { value: "Min" },
  maxPriceLabel: { value: "Max" },
  starRatingSectionLabel: { value: "Star Rating" },
  brandsSectionLabel: { value: "Brands" },
  showMoreBrandsLabel: { value: "Show More" },
  amenitiesSectionLabel: { value: "Amenities" },
  propertyTypeSectionLabel: { value: "Property Type" },
  clearAllLabel: { value: "Clear All" },
  applyLabel: { value: "Apply" },

  // Occupancy Picker Labels & Help Texts
  roomLabel: { value: "Rooms" },
  adultLabel: { value: "Adults" },
  childrenLabel: { value: "Children" },
  infantLabel: { value: "Infants" },
  adultHelpText: { value: "Ages 12 and above" },
  childrenHelpText: { value: "Ages 0 to 11" },
  infantHelpText: { value: "Ages under 2" },

  // Maps Labels
  mapApiKeyRequiredLabel: { value: "Google Maps API key is required." },
  mapInvalidCoordinatesLabel: { value: "Map center coordinates are invalid." },
  newLabel: { value: "New" },
  noImageAvailableLabel: { value: "No image available" },
  previousImageLabel: { value: "Previous image" },
  nextImageLabel: { value: "Next image" },
  mapZoomControlsLabel: { value: "Map zoom controls" },
  zoomInLabel: { value: "Zoom in" },
  zoomOutLabel: { value: "Zoom out" },

  promoCodeLink: { value: { href: "#", text: "Have a Promo Code?" } },
  propertyDetailUrl: {
    value: {
      href: "/property-details/{propertyId}",
      text: "View Property Details",
    },
  },
};

const PropertyListingContent = (props: PropertyListingProps) => {
  const { fields } = props;

  // ─── FIELD GUARDS (RIGHT BEFORE THE RENDERING BLOCK) ───────────────────────
  const viewRoomRateLabel =
    fields?.ViewRoomRateLabel ?? FALLBACKS.viewRoomRateLabel;
  const ratesFromLabel = fields?.RatesFromLabel ?? FALLBACKS.ratesFromLabel;
  const perNightLabel = fields?.PerNightLabel ?? FALLBACKS.perNightLabel;

  const destinationLabel =
    fields?.DestinationLabel ?? FALLBACKS.destinationLabel;
  const filterButtonLabel =
    fields?.FilterButtonLabel ?? FALLBACKS.filterButtonLabel;
  const datesLabel = fields?.DatesLabel ?? FALLBACKS.datesLabel;
  const listViewLabel = fields?.ListViewLabel ?? FALLBACKS.listViewLabel;
  const mapViewLabel = fields?.MapViewLabel ?? FALLBACKS.mapViewLabel;
  const roomsLabel = fields?.RoomsLabel ?? FALLBACKS.roomsLabel;
  const searchPanelButtonLabel =
    fields?.SearchPanelButtonLabel ?? FALLBACKS.searchPanelButtonLabel;
  const priceRangeMin = fields?.PriceRangeMin ?? FALLBACKS.priceRangeMin;
  const priceRangeMax = fields?.PriceRangeMax ?? FALLBACKS.priceRangeMax;
  const modalTitleLabel = fields?.ModalTitleLabel ?? FALLBACKS.modalTitleLabel;
  const priceRangeLabel = fields?.PriceRangeLabel ?? FALLBACKS.priceRangeLabel;
  const minPriceLabel = fields?.MinPriceLabel ?? FALLBACKS.minPriceLabel;
  const maxPriceLabel = fields?.MaxPriceLabel ?? FALLBACKS.maxPriceLabel;
  const starRatingSectionLabel =
    fields?.StarRatingSectionLabel ?? FALLBACKS.starRatingSectionLabel;
  const brandsSectionLabel =
    fields?.BrandsSectionLabel ?? FALLBACKS.brandsSectionLabel;
  const showMoreBrandsLabel =
    fields?.ShowMoreBrandsLabel ?? FALLBACKS.showMoreBrandsLabel;
  const amenitiesSectionLabel =
    fields?.AmenitiesSectionLabel ?? FALLBACKS.amenitiesSectionLabel;
  const propertyTypeSectionLabel =
    fields?.PropertyTypeSectionLabel ?? FALLBACKS.propertyTypeSectionLabel;
  const clearAllLabel = fields?.ClearAllLabel ?? FALLBACKS.clearAllLabel;
  const applyLabel = fields?.ApplyLabel ?? FALLBACKS.applyLabel;

  const roomLabel = fields?.RoomLabel ?? FALLBACKS.roomLabel;
  const adultLabel = fields?.AdultLabel ?? FALLBACKS.adultLabel;
  const childrenLabel = fields?.ChildrenLabel ?? FALLBACKS.childrenLabel;
  const infantLabel = fields?.InfantLabel ?? FALLBACKS.infantLabel;
  const adultHelpText = fields?.AdultHelpText ?? FALLBACKS.adultHelpText;
  const childrenHelpText =
    fields?.ChildrenHelpText ?? FALLBACKS.childrenHelpText;
  const infantHelpText = fields?.InfantHelpText ?? FALLBACKS.infantHelpText;

  const mapApiKeyRequiredLabel =
    fields?.MapApiKeyRequiredLabel ?? FALLBACKS.mapApiKeyRequiredLabel;
  const mapInvalidCoordinatesLabel =
    fields?.MapInvalidCoordinatesLabel ?? FALLBACKS.mapInvalidCoordinatesLabel;
  const newLabel = fields?.NewLabel ?? FALLBACKS.newLabel;
  const noImageAvailableLabel =
    fields?.NoImageAvailableLabel ?? FALLBACKS.noImageAvailableLabel;
  const previousImageLabel =
    fields?.PreviousImageLabel ?? FALLBACKS.previousImageLabel;
  const nextImageLabel = fields?.NextImageLabel ?? FALLBACKS.nextImageLabel;
  const mapZoomControlsLabel =
    fields?.MapZoomControlsLabel ?? FALLBACKS.mapZoomControlsLabel;
  const zoomInLabel = fields?.ZoomInLabel ?? FALLBACKS.zoomInLabel;
  const zoomOutLabel = fields?.ZoomOutLabel ?? FALLBACKS.zoomOutLabel;

  const promoCodeLink = fields?.PromoCodeLink ?? FALLBACKS.promoCodeLink;
  const propertyDetailUrl =
    fields?.PropertyDetailUrl ?? FALLBACKS.propertyDetailUrl;
  const brand = Array.isArray(fields?.Brand) ? fields.Brand : [];
  const showBrand = fields?.ShowBrand ?? { value: false };
  const amenities = Array.isArray(fields?.Amenities) ? fields.Amenities : [];
  const showAmenities = fields?.ShowAmenities ?? { value: false };
  const propertyType = Array.isArray(fields?.PropertyType)
    ? fields.PropertyType
    : [];
  const showPropertyType = fields?.ShowPropertyType ?? { value: false };
  const starRating = Array.isArray(fields?.StarRating) ? fields.StarRating : [];
  const showStarRating = fields?.ShowStarRating ?? { value: false };
  const propertySortByLabel = fields?.PropertySortByLabel ?? "";
  const propertySortOptions = Array.isArray(fields?.PropertySortOptions)
    ? fields.PropertySortOptions
    : [];
  const roomSortByLabel = fields?.RoomSortByLabel ?? "";
  const roomSortOptions = Array.isArray(fields?.RoomSortOptions)
    ? fields.RoomSortOptions
    : [];
  const guardedFields: PropertyListingFields = {
    ViewRoomRateLabel: viewRoomRateLabel,
    RatesFromLabel: ratesFromLabel,
    PerNightLabel: perNightLabel,

    DestinationLabel: destinationLabel,
    FilterButtonLabel: filterButtonLabel,
    DatesLabel: datesLabel,
    ListViewLabel: listViewLabel,
    MapViewLabel: mapViewLabel,
    RoomsLabel: roomsLabel,
    SearchPanelButtonLabel: searchPanelButtonLabel,
    PriceRangeMin: priceRangeMin,
    PriceRangeMax: priceRangeMax,
    ModalTitleLabel: modalTitleLabel,
    PriceRangeLabel: priceRangeLabel,
    MinPriceLabel: minPriceLabel,
    MaxPriceLabel: maxPriceLabel,
    StarRatingSectionLabel: starRatingSectionLabel,
    BrandsSectionLabel: brandsSectionLabel,
    ShowMoreBrandsLabel: showMoreBrandsLabel,
    AmenitiesSectionLabel: amenitiesSectionLabel,
    PropertyTypeSectionLabel: propertyTypeSectionLabel,
    ClearAllLabel: clearAllLabel,
    ApplyLabel: applyLabel,

    RoomLabel: roomLabel,
    AdultLabel: adultLabel,
    ChildrenLabel: childrenLabel,
    InfantLabel: infantLabel,
    AdultHelpText: adultHelpText,
    ChildrenHelpText: childrenHelpText,
    InfantHelpText: infantHelpText,

    MapApiKeyRequiredLabel: mapApiKeyRequiredLabel,
    MapInvalidCoordinatesLabel: mapInvalidCoordinatesLabel,
    NewLabel: newLabel,
    NoImageAvailableLabel: noImageAvailableLabel,
    PreviousImageLabel: previousImageLabel,
    NextImageLabel: nextImageLabel,
    MapZoomControlsLabel: mapZoomControlsLabel,
    ZoomInLabel: zoomInLabel,
    ZoomOutLabel: zoomOutLabel,

    PromoCodeLink: promoCodeLink,
    PropertyDetailUrl: propertyDetailUrl,
    Brand: brand,
    ShowBrand: showBrand,
    Amenities: amenities,
    ShowAmenities: showAmenities,
    PropertyType: propertyType,
    ShowPropertyType: showPropertyType,
    StarRating: starRating,
    ShowStarRating: showStarRating,
    PropertySortByLabel: propertySortByLabel,
    PropertySortOptions: propertySortOptions,
    RoomSortByLabel: roomSortByLabel,
    RoomSortOptions: roomSortOptions,
  };

  const { data: properties, status, error, filterData } = usePropertyListing();
  const { filters, setFilters } = usePropertyListingFilters();

  // Dynamic price limits from API filter data
  const priceRangeLimit = filterData
    ? {
        min: filterData.priceMin ?? 0,
        max: filterData.priceMax ?? 100000,
        currency: properties[0]?.currency || "USD",
      }
    : undefined;

  const hasFilterData = !!filterData;

  // Option for filter comes from Sitecore data, disabled if not present in the search API's results
  const brandOptions =
    brand?.map((item) => {
      const id = item.fields?.Value?.value || item.name;
      const name = item.displayName || item.name;
      const activeBrand = filterData?.brands?.find(
        (ab) => ab.name.toLowerCase() === name.toLowerCase(),
      );
      const isActive = !hasFilterData || !!activeBrand;
      return {
        id,
        name,
        logoUrl: activeBrand?.logo?.url,
        disabled: !isActive,
      };
    }) || [];

  // Amenity options based on Sitecore, disabled if not present in active amenities
  const amenityOptions =
    amenities?.map((item) => {
      const id = item.fields?.Value?.value || item.name;
      const label = item.displayName || item.name;
      const activeAmenity = filterData?.amenities?.find(
        (aa) => aa.code.toLowerCase() === id.toLowerCase(),
      );
      const isActive = !hasFilterData || !!activeAmenity;
      return {
        id,
        label,
        iconName: activeAmenity?.icon || id.toLowerCase(),
        disabled: !isActive,
      };
    }) || [];

  // Property type options based on Sitecore, disabled if not present in active property types
  const propertyTypeOptions =
    propertyType?.map((item) => {
      const id = item.fields?.Value?.value || item.name;
      const label = item.displayName || item.name;
      const activePt = filterData?.propertyTypes?.find(
        (apt) => apt.code.toLowerCase() === id.toLowerCase(),
      );
      const isActive = !hasFilterData || !!activePt;
      return {
        id,
        label,
        disabled: !isActive,
      };
    }) || [];

  // Star rating options based on Sitecore, disabled if not present in active properties' star ratings
  const fullStarRatingOptions = starRating?.length
    ? starRating.map((item) => {
        const valueStr = item.fields?.Value?.value || item.name;
        const value = parseInt(valueStr, 10) || 5;
        const label = item.displayName || valueStr;
        return { value, label };
      })
    : [
        { value: 5, label: "5" },
        { value: 4, label: "4" },
        { value: 3, label: "3" },
      ];

  const activeStarRatings = new Set(
    properties
      ?.map((p) => p.hotelStars)
      .filter((stars): stars is number => typeof stars === "number") || [],
  );

  const starRatingOptions = fullStarRatingOptions.map((r) => {
    const isActive = !hasFilterData || activeStarRatings.has(r.value);
    return {
      ...r,
      disabled: !isActive,
    };
  });

  // Sort options based on Sitecore
  const sortOptions = propertySortOptions?.length
    ? propertySortOptions.map((item) => ({
        id: item.name || item.fields?.Value?.value,
        label: item.displayName || item.name,
      }))
    : undefined;

  if (status === "loading") {
    return (
      <div className="flex flex-col items-center justify-center py-40 select-none">
        <div className="size-10 border-4 border-base-brand border-t-transparent rounded-full animate-spin"></div>
        <span className="text-sm text-gray-500 mt-4 font-sans font-medium uppercase tracking-[1.2px]">
          Loading Properties...
        </span>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="max-w-md mx-auto my-20 p-6 bg-white border border-gray-100 text-center shadow-sm rounded">
        <span className="text-5xl">⚠️</span>
        <h3 className="text-lg font-bold text-text-on-light-strong mt-4 uppercase tracking-wide">
          Error Loading Catalog
        </h3>
        <p className="text-sm text-gray-500 mt-2">{error}</p>
      </div>
    );
  }
  const rawPropertyDetailUrl =
    guardedFields.PropertyDetailUrl?.value?.href ||
    guardedFields.PropertyDetailUrl?.value?.url;
  const propertyDetailUrlString =
    typeof rawPropertyDetailUrl === "string" ? rawPropertyDetailUrl : undefined;

  return (
    <PropertyListingContainer
      properties={properties}
      filters={filters}
      onFiltersChange={setFilters}
      priceRangeLimit={priceRangeLimit}
      brandOptions={brandOptions}
      amenityOptions={amenityOptions}
      propertyTypeOptions={propertyTypeOptions}
      starRatingOptions={starRatingOptions}
      sortOptions={sortOptions}
      sortByLabel={guardedFields.PropertySortByLabel?.value}
      showBrand={guardedFields.ShowBrand?.value}
      showStarRating={guardedFields.ShowStarRating?.value}
      showAmenities={guardedFields.ShowAmenities?.value}
      showPropertyType={guardedFields.ShowPropertyType?.value}
      bookingLabel={guardedFields.ViewRoomRateLabel?.value}
      ratesFromLabel={guardedFields.RatesFromLabel?.value}
      perNightLabel={guardedFields.PerNightLabel?.value}
      filtersLabel={guardedFields.FilterButtonLabel?.value}
      listLabel={guardedFields.ListViewLabel?.value}
      mapLabel={guardedFields.MapViewLabel?.value}
      propertyDetailUrl={propertyDetailUrlString}
      mapApiKeyRequiredLabel={guardedFields.MapApiKeyRequiredLabel?.value}
      mapInvalidCoordinatesLabel={
        guardedFields.MapInvalidCoordinatesLabel?.value
      }
      newLabel={guardedFields.NewLabel?.value}
      noImageAvailableLabel={guardedFields.NoImageAvailableLabel?.value}
      previousImageLabel={guardedFields.PreviousImageLabel?.value}
      nextImageLabel={guardedFields.NextImageLabel?.value}
      mapZoomControlsLabel={guardedFields.MapZoomControlsLabel?.value}
      zoomInLabel={guardedFields.ZoomInLabel?.value}
      zoomOutLabel={guardedFields.ZoomOutLabel?.value}
    />
  );
};

export const Default = (props: PropertyListingProps) => {
  const pathname = usePathname() || "";
  const segments = pathname.split("/").filter(Boolean);
  const isListingPath = isPropertyListingPath(segments);

  if (isListingPath) {
    return <PropertyListingContent {...props} />;
  }

  return (
    <PropertyListingStateProvider>
      <PropertyListingRouteSync />
      <PropertyListingContent {...props} />
    </PropertyListingStateProvider>
  );
};
