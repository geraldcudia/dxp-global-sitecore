import { ComponentProps } from "lib/component-props";
import { Field, LinkField } from "@sitecore-content-sdk/nextjs";

export interface BookingFields {
  // Notification Bar
  FreeCancellationNotice?: Field<string>;
  CancellationPolicyLink?: LinkField;

  // Booking Parameters Table (Left column summary)
  CheckInLabel?: Field<string>;
  CheckOutLabel?: Field<string>;
  RoomsLabel?: Field<string>;
  PaymentTermsLabel?: Field<string>;
  EditButtonLabel?: Field<string>;

  // Guest Details Accordion
  GuestDetailsHeading?: Field<string>;
  FirstNameLabel?: Field<string>;
  LastNameLabel?: Field<string>;
  EmailLabel?: Field<string>;
  NationalityLabel?: Field<string>;
  CountryCodeLabel?: Field<string>;
  PhoneNumberLabel?: Field<string>;
  AddGuestsLabel?: Field<string>;

  // Room Preferences Accordion
  RoomPreferencesHeading?: Field<string>;
  AccessibilityTitle?: Field<string>;
  WheelchairAccessLabel?: Field<string>;
  NearLiftLabel?: Field<string>;
  NoStepLabel?: Field<string>;
  FamilyBeddingTitle?: Field<string>;
  ExtraBedLabel?: Field<string>;
  ConnectingRoomsLabel?: Field<string>;
  RoomLocationTitle?: Field<string>;
  HighFloorLabel?: Field<string>;
  QuieterRoomLabel?: Field<string>;

  // Room Preferences Custom Labels
  BedTypeTitle?: Field<string>;
  BedTypeAnyLabel?: Field<string>;
  BedTypeKingLabel?: Field<string>;
  BedTypeTwinLabel?: Field<string>;
  SpecialOccasionTitle?: Field<string>;
  RoomLocationPreferenceTitle?: Field<string>;
  RoomLocationHighFloorLabel?: Field<string>;
  RoomLocationNearElevatorLabel?: Field<string>;
  RoomLocationNearGymLabel?: Field<string>;
  RoomLocationNonSmokingLabel?: Field<string>;
  RoomAmenitiesTitle?: Field<string>;
  AmenityPillowsLabel?: Field<string>;
  AmenityBlanketsLabel?: Field<string>;
  AmenityTowelsLabel?: Field<string>;
  AmenityCotLabel?: Field<string>;
  AmenitySlippersLabel?: Field<string>;
  AmenityBathrobeLabel?: Field<string>;
  AmenityRollawayLabel?: Field<string>;
  AmenityIronLabel?: Field<string>;
  ExpectedTimeTitle?: Field<string>;
  ExpectedTimeBefore12Label?: Field<string>;
  ExpectedTime12To3Label?: Field<string>;
  ExpectedTime3To6Label?: Field<string>;
  ExpectedTimeAfter9Label?: Field<string>;
  ExpectedTimeNotSureLabel?: Field<string>;
  AdditionalRequestTitle?: Field<string>;
  AdditionalRequestPlaceholder?: Field<string>;

  // Promo Code Section
  PromoCodeHeading?: Field<string>;
  PromoCodeDesc?: Field<string>;
  PromoCodeLabel?: Field<string>;
  PromoCodeApplyLabel?: Field<string>;

  // Use Discovery Dollars Section
  UseDiscoveryDollarsHeading?: Field<string>;
  SelectAmountLabel?: Field<string>;

  // Payment Options Accordion
  PaymentOptionsHeading?: Field<string>;
  PaymentRedirectNotice?: Field<string>;

  // Bottom Bar
  PriceBreakdownLinkLabel?: Field<string>;
  PayTodayLabel?: Field<string>;
  PayNowLabel?: Field<string>;

  // Price Summary Modal
  PriceSummaryTitleLabel?: Field<string>;
  RoomsHeaderLabel?: Field<string>;
  BreakfastLabel?: Field<string>;
  TaxesAndFeesHeaderLabel?: Field<string>;
  VatLabel?: Field<string>;
  FeesLabel?: Field<string>;
  DiscountsAppliedLabel?: Field<string>;
  PayTodayHeaderLabel?: Field<string>;
  PayTodaySubLabel?: Field<string>;
  PayAtHotelHeaderLabel?: Field<string>;
  PayAtHotelSubLabel?: Field<string>;
  TotalCostHeaderLabel?: Field<string>;
  TotalCostSubLabel?: Field<string>;
  DisclaimerLabel?: Field<string>;

  // Discovery Modal
  DiscoveryModalTitleLabel?: Field<string>;
  DiscoveryModalSelectAmountLabel?: Field<string>;
  DiscoveryModalCustomAmountLabel?: Field<string>;
  DiscoveryModalApplyButtonLabel?: Field<string>;

  BookingConfirmationUrl?: LinkField;
}

export interface BookingParams {
  [key: string]: string | undefined;
  Theme?: string; // "light" or "dark"
  CSSStyles?: string;
}

export interface BookingProps extends ComponentProps {
  fields: BookingFields;
  params: ComponentProps["params"] & BookingParams;
}
