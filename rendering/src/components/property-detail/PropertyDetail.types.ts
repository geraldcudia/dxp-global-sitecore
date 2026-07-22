import { ComponentProps } from "lib/component-props";
import { Field, LinkField } from "@sitecore-content-sdk/nextjs";

export interface PropertyDetailFields {
  ViewRoomDetailsLabel?: Field<string>;
  ShowAllRatesLabel?: Field<string>;
  RatesFromLabel?: Field<string>;
  PropertyInfoCTALabel?: Field<string>;
  PropertyInfoAllAmenitiesLabel?: Field<string>;

  // Rooms section heading
  RoomsHeadingLabel?: Field<string>;

  // Empty state
  NoImageLabel?: Field<string>;
  EmptyStateLabel?: Field<string>;

  // Room card aria-labels
  PrevImageAriaLabel?: Field<string>;
  NextImageAriaLabel?: Field<string>;
  ViewGalleryAriaLabel?: Field<string>;
  View360AriaLabel?: Field<string>;

  // PropertyDetailSummary aria-labels
  BrandLogoAlt?: Field<string>;
  PrevSlideAriaLabel?: Field<string>;
  NextSlideAriaLabel?: Field<string>;

  // Filter aria-labels
  SelectCurrencyAriaLabel?: Field<string>;
  CloseFiltersAriaLabel?: Field<string>;
  MinPriceSliderAriaLabel?: Field<string>;
  MaxPriceSliderAriaLabel?: Field<string>;

  // Room Details Modal Fields
  RoomDetailsModalTitleLabel?: Field<string>;
  RoomDetailsModalAmenitiesLabel?: Field<string>;
  RoomDetailsModalHighlightsLabel?: Field<string>;

  // RoomDetail amenity group labels
  AmenityHighlightsGroupLabel?: Field<string>;
  AmenityServicesGroupLabel?: Field<string>;
  AmenityBathroomGroupLabel?: Field<string>;

  // Summary hero labels
  PhotoLibraryLabel?: Field<string>;
  View360Label?: Field<string>;
  ShareLabel?: Field<string>;

  // Summary body labels
  ReadLessLabel?: Field<string>;
  AmenitiesModalTitleLabel?: Field<string>;
  AmenitiesYoullEnjoyTitleLabel?: Field<string>;
  MoreAmenitiesTitleLabel?: Field<string>;
  AmenitiesCloseLabel?: Field<string>;
  FeaturesTitleLabel?: Field<string>;
  PoliciesTitleLabel?: Field<string>;
  CheckInLabel?: Field<string>;
  CheckOutLabel?: Field<string>;

  // Rate overlay labels
  MemberTierPrefix?: Field<string>;
  MemberTierSuffix?: Field<string>;
  Benefit1Label?: Field<string>;
  Benefit2Label?: Field<string>;

  // Detail modal labels
  DetailCloseAriaLabel?: Field<string>;

  // Badge template
  RemainingRoomsBadgeLabel?: Field<string>;

  BookingFormUrl?: LinkField;
}

export interface PropertyDetailRenderingParams {
  CSSStyles?: string;
}

export interface PropertyDetailProps extends ComponentProps {
  fields?: PropertyDetailFields;
  params: ComponentProps["params"] & PropertyDetailRenderingParams;
}
