import { ComponentProps } from "lib/component-props";
import { Field, LinkField } from "@sitecore-content-sdk/nextjs";

export interface PropertyDetailFields {
  ViewRoomDetailsLabel?: Field<string>;
  ShowAllRatesLabel?: Field<string>;
  RatesFromLabel?: Field<string>;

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

  BookingFormUrl?: LinkField;

  // Optional JSS integrated data wrapper mapping
  data?: {
    datasource?: PropertyDetailFields;
  };
}

export interface PropertyDetailRenderingParams {
  CSSStyles?: string;
}

export interface PropertyDetailProps extends ComponentProps {
  fields?: PropertyDetailFields;
  params: ComponentProps["params"] & PropertyDetailRenderingParams;
}
