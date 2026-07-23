import { ComponentProps } from "lib/component-props";
import { Field, RichTextField, ImageField } from "@sitecore-content-sdk/nextjs";

/**
 * Represents the flat authorable fields of the ConfirmationDetails component in Sitecore
 */
export interface ConfirmationDetailsFields {
  // Banner Labels (owned by ConfirmationCard, kept for datasource compatibility)
  BookingConfirmedLabel?: Field<string>;
  BookingTitleLabel?: Field<string>;
  BookingRefLabel?: Field<string>;
  ConfirmationEmailLabel?: Field<string>;

  // Navigation / Action Labels
  ModifyBookingLabel?: Field<string>;
  DownloadInvoiceLabel?: Field<string>;

  // Stay Details Labels
  YourStayLabel?: Field<string>;
  CheckInLabel?: Field<string>;
  CheckOutLabel?: Field<string>;
  RoomsLabel?: Field<string>;

  // Price Summary Labels
  PriceSummaryTitle?: Field<string>;
  YouHavePaidTodayLabel?: Field<string>;
  PayAtHotelLabel?: Field<string>;
  CityTaxLabel?: Field<string>;
  PriceDisclaimerText?: RichTextField;

  // Bottom Rewards / Loyalty Section Labels
  MinorDiscoveryLogo?: ImageField;
  YouSavedLabel?: Field<string>;
  YouEarnedLabel?: Field<string>;
  PointsUnitLabel?: Field<string>;
  TierStatusSilverLabel?: Field<string>;
  TierStatusGoldLabel?: Field<string>;
  TierStatusPlatinumLabel?: Field<string>;
  TierStatusTitaniumLabel?: Field<string>;
  TierProgressTextLabel?: Field<string>;
}

/**
 * Represents the rendering parameters for the ConfirmationDetails component
 */
export interface ConfirmationDetailsParams {
  [key: string]: string | undefined;
  Theme?: "light" | "dark";
  CSSStyles?: string;
}

/**
 * Props for the ConfirmationDetails component with direct fields mapping
 */
export interface ConfirmationDetailsProps extends ComponentProps {
  fields: ConfirmationDetailsFields;
  params: ComponentProps["params"] & ConfirmationDetailsParams;
}
