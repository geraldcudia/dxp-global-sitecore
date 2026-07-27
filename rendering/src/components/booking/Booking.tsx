"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Text, Link } from "@sitecore-content-sdk/nextjs";
import { BookingProps } from "./Booking.types";
import { BookingContainer } from "@mhadm/ui-kit/components/molecules";
import { useBookingState } from "../../app/[site]/[locale]/booking/_state/useBookingState";
import { confirmReservation } from "src/mh-web-core/sdk-api/src/booking-reservation-api";
import type { GuestInfo } from "src/mh-web-core/ui-kit/src/components/atoms/BookingForm/booking-form";

// Standard unified static fallbacks matching design specs
const FALLBACKS = {
  freeCancellationNotice:
    "Free cancellation until 11 June 2026 at 11:59 PM local time.",
  checkInLabel: "Check-in",
  checkOutLabel: "Check-out",
  roomsLabel: "Rooms",
  paymentTermsLabel: "Payment terms",
  editButtonLabel: "Edit",
  guestDetailsHeading: "Guest details",
  firstNameLabel: "First Name*",
  lastNameLabel: "Last Name*",
  emailLabel: "Email Address*",
  nationalityLabel: "Nationality*",
  countryCodeLabel: "Country/Region code",
  phoneNumberLabel: "Phone Number",
  addGuestsLabel: "ADD MORE GUESTS",
  promoCodeHeading: "Promo code",
  promoCodeDesc: "Enter your special offer code to update pricing.",
  promoCodeLabel: "Promo Code",
  promoCodeApplyLabel: "Apply",
  useDiscoveryDollarsHeading: "Use discovery dollars",
  selectAmountLabel: "Select amount",
  paymentOptionsHeading: "Payment options",
  paymentRedirectNotice:
    "To complete your reservation, you'll be redirected to a secure payment page.",
  payTodayLabel: "Pay today",
  payNowLabel: "Pay now",
  priceSummaryTitleLabel: "Price Summary",
  roomsHeaderLabel: "Rooms",
  breakfastLabel: "Breakfast included",
  taxesAndFeesHeaderLabel: "Taxes and fees",
  vatLabel: "VAT",
  feesLabel: "Fees",
  discountsAppliedLabel: "D$ Discounts Applied",
  payTodayHeaderLabel: "Pay Today",
  payTodaySubLabel: "Charged today",
  payAtHotelHeaderLabel: "Pay at Hotel",
  payAtHotelSubLabel: "Pay city tax on arrival",
  totalCostHeaderLabel: "Total cost of stay",
  totalCostSubLabel: "Taxes and fees included",
  disclaimerLabel:
    "The price shown is an estimate. You’ll be charged in the hotel’s local currency, based on today’s exchange rate.",
  discoveryModalTitleLabel: "Use Discovery Dollars",
  discoveryModalSelectAmountLabel: "Select Amount",
  discoveryModalCustomAmountLabel: "Custom",
  discoveryModalApplyButtonLabel: "Apply",
  bedTypeTitle: "BED TYPE",
  bedTypeAnyLabel: "Any",
  bedTypeKingLabel: "King Bed",
  bedTypeTwinLabel: "Twin Bed",
  specialOccasionTitle: "Is it a special occasion?",
  roomLocationPreferenceTitle: "Where would you like your room?",
  roomLocationHighFloorLabel: "High floor",
  roomLocationNearElevatorLabel: "Near elevator",
  roomLocationNearGymLabel: "Near gym",
  roomLocationNonSmokingLabel: "Non-smoking room",
  roomAmenitiesTitle: "Anything else for your room?",
  amenityPillowsLabel: "Extra pillows",
  amenityBlanketsLabel: "Extra blankets",
  amenityTowelsLabel: "Extra towels",
  amenityCotLabel: "Baby cot",
  amenitySlippersLabel: "Extra slippers",
  amenityBathrobeLabel: "Extra bathrobe",
  amenityRollawayLabel: "Rollaway bed",
  amenityIronLabel: "Iron & ironing board",
  expectedTimeTitle: "When Should We Expect You?",
  expectedTimeBefore12Label: "Before 12:00 PM",
  expectedTime12To3Label: "12:00 PM - 3:00 PM",
  expectedTime3To6Label: "3:00 PM - 6:00 PM",
  expectedTimeAfter9Label: "After 9:00 PM",
  expectedTimeNotSureLabel: "Not sure",
  additionalRequestTitle: "Additional Request If Any?",
  additionalRequestPlaceholder: "Anything others request",
  priceBreakdownLinkLabel: "Price Breakdown",
  bookingConfirmationUrl: {
    value: {
      href: "/confirmation/{reservationId}",
      text: "View Confirmation",
    },
  },
};

export const Default = (props: BookingProps): React.JSX.Element => {
  const router = useRouter();
  const [isConfirmLoading, setIsConfirmLoading] = useState(false);
  const bookingState = useBookingState();

  // SSR / Defensive props verification
  if (!props) {
    return (
      <div className="p-4 bg-gray-100 text-red-500 text-xs">
        Booking structural properties missing.
      </div>
    );
  }

  const { fields, page } = props;
  const isEditing = page?.mode?.isEditing;

  // Integration with dynamic Booking State (Jotai)
  const { detail, nationalities, countryCodes, reservationId } = bookingState;

  // Helper date formatter matching spec
  const formatShortDate = (dateStr: string) => {
    if (!dateStr) return "";
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];
    return `${days[d.getDay()]} ${d.getDate()} ${months[d.getMonth()]}`;
  };

  const dynamicHotelDetails = detail
    ? {
        hotelName: detail.property?.name || "",
        imageUrl: "",
        checkInDate: formatShortDate(detail.from),
        checkInTime: "03:00 pm",
        checkOutDate: formatShortDate(detail.to),
        checkOutTime: "12:00 pm",
        stayDuration: `${detail.room?.nights || 1} Nights`,
        roomType: `${detail.room?.name || "Deluxe Pool Villa"} x ${detail.room?.quantity || 1}`,
        guestsDetails: `${detail.room?.adults || 2} adults, ${detail.room?.children || 0} children, ${detail.room?.board || "with breakfast"}`,
        paymentTerms: detail.paymentTerms?.[0] || "Pay now",
        cancellationPolicySummary: "Free cancellation",
      }
    : undefined;

  const dynamicPricing = detail
    ? {
        roomPrice:
          detail.room?.amount ||
          detail.priceSummary?.total -
            (detail.priceSummary?.taxesAndFees?.total || 0),
        vat:
          detail.priceSummary?.taxesAndFees?.items?.find((i) =>
            i.name.toLowerCase().includes("vat"),
          )?.amount || 0,
        fees:
          detail.priceSummary?.taxesAndFees?.items?.find(
            (i) => !i.name.toLowerCase().includes("vat"),
          )?.amount || 0,
        payAtHotel: detail.priceSummary?.payAtHotel || 0,
        currency: detail.priceSummary?.currency || "THB",
        exchangeRate: 30,
      }
    : undefined;

  const handleConfirmPayNow = async (
    guests: GuestInfo[],
    countryCode: string,
    phoneNumber: string,
  ) => {
    if (!reservationId) {
      alert("No active reservation session found.");
      return;
    }

    try {
      const primary = guests[0];
      if (!primary.firstName || !primary.lastName || !primary.emailAddress) {
        alert(
          "Please fill out the primary guest's first name, last name, and email address.",
        );
        return;
      }

      setIsConfirmLoading(true);

      const payload = {
        primaryGuest: {
          firstName: primary.firstName,
          lastName: primary.lastName,
          email: primary.emailAddress,
          nationality: primary.nationality,
          phone: {
            countryCode,
            number: phoneNumber,
          },
        },
        guestRooms: [
          {
            guests: guests.map((g) => ({
              firstName: g.firstName || primary.firstName,
              lastName: g.lastName || primary.lastName,
            })),
          },
        ],
        roomPreferences: [],
      };

      // Generate a unique 36-character UUID for idempotency as required by the OpenAPI spec
      const uniqueIdempotencyKey =
        typeof crypto !== "undefined" && crypto.randomUUID
          ? crypto.randomUUID()
          : Math.random().toString(36).substring(2) + Date.now().toString(36);

      const result = await confirmReservation(reservationId, payload, {
        headers: {
          "Idempotency-Key": uniqueIdempotencyKey,
        },
      });
      if (result.status === 200) {
        const orderId = result.data.data.orderId;
        const bookingConfirmationUrlField = isEditing
          ? fields?.BookingConfirmationUrl
          : fields?.BookingConfirmationUrl?.value
            ? fields.BookingConfirmationUrl
            : FALLBACKS.bookingConfirmationUrl;

        const rawUrl =
          bookingConfirmationUrlField?.value?.href ||
          "/confirmation/{confirmationId}";

        let targetUrl = rawUrl;
        if (
          targetUrl.includes("{confirmationId}") ||
          targetUrl.includes("{reservationId}") ||
          targetUrl.includes("{orderId}")
        ) {
          targetUrl = targetUrl
            .replace("{confirmationId}", orderId)
            .replace("{reservationId}", orderId)
            .replace("{orderId}", orderId);
        } else {
          targetUrl = `${targetUrl.replace(/\/$/, "")}/${orderId}`;
        }

        router.push(targetUrl);
      } else {
        alert(`Failed to confirm reservation. Status: ${result.status}`);
      }
    } catch (err) {
      console.error("Failed to confirm reservation:", err);
      alert(
        `Error during confirmation: ${err instanceof Error ? err.message : "unknown error"}`,
      );
    } finally {
      setIsConfirmLoading(false);
    }
  };

  // Locally scoped variables guarded by FALLBACK constants before returning
  const freeCancellationNotice = isEditing
    ? fields?.FreeCancellationNotice
    : fields?.FreeCancellationNotice?.value
      ? fields.FreeCancellationNotice
      : { value: FALLBACKS.freeCancellationNotice };
  const checkInLabel = isEditing
    ? fields?.CheckInLabel
    : fields?.CheckInLabel?.value
      ? fields.CheckInLabel
      : { value: FALLBACKS.checkInLabel };
  const checkOutLabel = isEditing
    ? fields?.CheckOutLabel
    : fields?.CheckOutLabel?.value
      ? fields.CheckOutLabel
      : { value: FALLBACKS.checkOutLabel };
  const roomsLabel = isEditing
    ? fields?.RoomsLabel
    : fields?.RoomsLabel?.value
      ? fields.RoomsLabel
      : { value: FALLBACKS.roomsLabel };
  const paymentTermsLabel = isEditing
    ? fields?.PaymentTermsLabel
    : fields?.PaymentTermsLabel?.value
      ? fields.PaymentTermsLabel
      : { value: FALLBACKS.paymentTermsLabel };
  const editButtonLabel = isEditing
    ? fields?.EditButtonLabel
    : fields?.EditButtonLabel?.value
      ? fields.EditButtonLabel
      : { value: FALLBACKS.editButtonLabel };
  const guestDetailsHeading = isEditing
    ? fields?.GuestDetailsHeading
    : fields?.GuestDetailsHeading?.value
      ? fields.GuestDetailsHeading
      : { value: FALLBACKS.guestDetailsHeading };
  const firstNameLabel = isEditing
    ? fields?.FirstNameLabel
    : fields?.FirstNameLabel?.value
      ? fields.FirstNameLabel
      : { value: FALLBACKS.firstNameLabel };
  const lastNameLabel = isEditing
    ? fields?.LastNameLabel
    : fields?.LastNameLabel?.value
      ? fields.LastNameLabel
      : { value: FALLBACKS.lastNameLabel };
  const emailLabel = isEditing
    ? fields?.EmailLabel
    : fields?.EmailLabel?.value
      ? fields.EmailLabel
      : { value: FALLBACKS.emailLabel };
  const nationalityLabel = isEditing
    ? fields?.NationalityLabel
    : fields?.NationalityLabel?.value
      ? fields.NationalityLabel
      : { value: FALLBACKS.nationalityLabel };
  const countryCodeLabel = isEditing
    ? fields?.CountryCodeLabel
    : fields?.CountryCodeLabel?.value
      ? fields.CountryCodeLabel
      : { value: FALLBACKS.countryCodeLabel };
  const phoneNumberLabel = isEditing
    ? fields?.PhoneNumberLabel
    : fields?.PhoneNumberLabel?.value
      ? fields.PhoneNumberLabel
      : { value: FALLBACKS.phoneNumberLabel };
  const addGuestsLabel = isEditing
    ? fields?.AddGuestsLabel
    : fields?.AddGuestsLabel?.value
      ? fields.AddGuestsLabel
      : { value: FALLBACKS.addGuestsLabel };

  const promoCodeHeading = isEditing
    ? fields?.PromoCodeHeading
    : fields?.PromoCodeHeading?.value
      ? fields.PromoCodeHeading
      : { value: FALLBACKS.promoCodeHeading };
  const promoCodeDesc = isEditing
    ? fields?.PromoCodeDesc
    : fields?.PromoCodeDesc?.value
      ? fields.PromoCodeDesc
      : { value: FALLBACKS.promoCodeDesc };
  const promoCodeLabel = isEditing
    ? fields?.PromoCodeLabel
    : fields?.PromoCodeLabel?.value
      ? fields.PromoCodeLabel
      : { value: FALLBACKS.promoCodeLabel };
  const promoCodeApplyLabel = isEditing
    ? fields?.PromoCodeApplyLabel
    : fields?.PromoCodeApplyLabel?.value
      ? fields.PromoCodeApplyLabel
      : { value: FALLBACKS.promoCodeApplyLabel };
  const useDiscoveryDollarsHeading = isEditing
    ? fields?.UseDiscoveryDollarsHeading
    : fields?.UseDiscoveryDollarsHeading?.value
      ? fields.UseDiscoveryDollarsHeading
      : { value: FALLBACKS.useDiscoveryDollarsHeading };
  const selectAmountLabel = isEditing
    ? fields?.SelectAmountLabel
    : fields?.SelectAmountLabel?.value
      ? fields.SelectAmountLabel
      : { value: FALLBACKS.selectAmountLabel };
  const paymentOptionsHeading = isEditing
    ? fields?.PaymentOptionsHeading
    : fields?.PaymentOptionsHeading?.value
      ? fields.PaymentOptionsHeading
      : { value: FALLBACKS.paymentOptionsHeading };
  const paymentRedirectNotice = isEditing
    ? fields?.PaymentRedirectNotice
    : fields?.PaymentRedirectNotice?.value
      ? fields.PaymentRedirectNotice
      : { value: FALLBACKS.paymentRedirectNotice };
  const payTodayLabel = isEditing
    ? fields?.PayTodayLabel
    : fields?.PayTodayLabel?.value
      ? fields.PayTodayLabel
      : { value: FALLBACKS.payTodayLabel };
  const payNowLabel = isEditing
    ? fields?.PayNowLabel
    : fields?.PayNowLabel?.value
      ? fields.PayNowLabel
      : { value: FALLBACKS.payNowLabel };

  // Price Summary Modal Labels
  const priceSummaryTitleLabel = isEditing
    ? fields?.PriceSummaryTitleLabel
    : fields?.PriceSummaryTitleLabel?.value
      ? fields.PriceSummaryTitleLabel
      : { value: FALLBACKS.priceSummaryTitleLabel };
  const roomsHeaderLabel = isEditing
    ? fields?.RoomsHeaderLabel
    : fields?.RoomsHeaderLabel?.value
      ? fields.RoomsHeaderLabel
      : { value: FALLBACKS.roomsHeaderLabel };
  const breakfastLabel = isEditing
    ? fields?.BreakfastLabel
    : fields?.BreakfastLabel?.value
      ? fields.BreakfastLabel
      : { value: FALLBACKS.breakfastLabel };
  const taxesAndFeesHeaderLabel = isEditing
    ? fields?.TaxesAndFeesHeaderLabel
    : fields?.TaxesAndFeesHeaderLabel?.value
      ? fields.TaxesAndFeesHeaderLabel
      : { value: FALLBACKS.taxesAndFeesHeaderLabel };
  const vatLabel = isEditing
    ? fields?.VatLabel
    : fields?.VatLabel?.value
      ? fields.VatLabel
      : { value: FALLBACKS.vatLabel };
  const feesLabel = isEditing
    ? fields?.FeesLabel
    : fields?.FeesLabel?.value
      ? fields.FeesLabel
      : { value: FALLBACKS.feesLabel };
  const discountsAppliedLabel = isEditing
    ? fields?.DiscountsAppliedLabel
    : fields?.DiscountsAppliedLabel?.value
      ? fields.DiscountsAppliedLabel
      : { value: FALLBACKS.discountsAppliedLabel };
  const payTodayHeaderLabel = isEditing
    ? fields?.PayTodayHeaderLabel
    : fields?.PayTodayHeaderLabel?.value
      ? fields.PayTodayHeaderLabel
      : { value: FALLBACKS.payTodayHeaderLabel };
  const payTodaySubLabel = isEditing
    ? fields?.PayTodaySubLabel
    : fields?.PayTodaySubLabel?.value
      ? fields.PayTodaySubLabel
      : { value: FALLBACKS.payTodaySubLabel };
  const payAtHotelHeaderLabel = isEditing
    ? fields?.PayAtHotelHeaderLabel
    : fields?.PayAtHotelHeaderLabel?.value
      ? fields.PayAtHotelHeaderLabel
      : { value: FALLBACKS.payAtHotelHeaderLabel };
  const payAtHotelSubLabel = isEditing
    ? fields?.PayAtHotelSubLabel
    : fields?.PayAtHotelSubLabel?.value
      ? fields.PayAtHotelSubLabel
      : { value: FALLBACKS.payAtHotelSubLabel };
  const totalCostHeaderLabel = isEditing
    ? fields?.TotalCostHeaderLabel
    : fields?.TotalCostHeaderLabel?.value
      ? fields.TotalCostHeaderLabel
      : { value: FALLBACKS.totalCostHeaderLabel };
  const totalCostSubLabel = isEditing
    ? fields?.TotalCostSubLabel
    : fields?.TotalCostSubLabel?.value
      ? fields.TotalCostSubLabel
      : { value: FALLBACKS.totalCostSubLabel };
  const disclaimerLabel = isEditing
    ? fields?.DisclaimerLabel
    : fields?.DisclaimerLabel?.value
      ? fields.DisclaimerLabel
      : { value: FALLBACKS.disclaimerLabel };

  // Discovery Modal Labels
  const discoveryModalTitleLabel = isEditing
    ? fields?.DiscoveryModalTitleLabel
    : fields?.DiscoveryModalTitleLabel?.value
      ? fields.DiscoveryModalTitleLabel
      : { value: FALLBACKS.discoveryModalTitleLabel };
  const discoveryModalSelectAmountLabel = isEditing
    ? fields?.DiscoveryModalSelectAmountLabel
    : fields?.DiscoveryModalSelectAmountLabel?.value
      ? fields.DiscoveryModalSelectAmountLabel
      : { value: FALLBACKS.discoveryModalSelectAmountLabel };
  const discoveryModalCustomAmountLabel = isEditing
    ? fields?.DiscoveryModalCustomAmountLabel
    : fields?.DiscoveryModalCustomAmountLabel?.value
      ? fields.DiscoveryModalCustomAmountLabel
      : { value: FALLBACKS.discoveryModalCustomAmountLabel };
  const discoveryModalApplyButtonLabel = isEditing
    ? fields?.DiscoveryModalApplyButtonLabel
    : fields?.DiscoveryModalApplyButtonLabel?.value
      ? fields.DiscoveryModalApplyButtonLabel
      : { value: FALLBACKS.discoveryModalApplyButtonLabel };

  // Room Preferences Custom Labels (Figma Alignment)
  const priceBreakdownLinkLabel = isEditing
    ? fields?.PriceBreakdownLinkLabel
    : fields?.PriceBreakdownLinkLabel?.value
      ? fields.PriceBreakdownLinkLabel
      : { value: FALLBACKS.priceBreakdownLinkLabel };

  return (
    <div>
      <BookingContainer
        hotelDetails={dynamicHotelDetails}
        pricing={dynamicPricing}
        nationalities={nationalities}
        countryCodes={countryCodes}
        onPayNow={reservationId ? handleConfirmPayNow : undefined}
        isPayNowLoading={isConfirmLoading}
        freeCancellationNotice={<Text field={freeCancellationNotice} />}
        checkInLabel={<Text field={checkInLabel} />}
        checkOutLabel={<Text field={checkOutLabel} />}
        roomsLabel={<Text field={roomsLabel} />}
        paymentTermsLabel={<Text field={paymentTermsLabel} />}
        editButtonLabel={<Text field={editButtonLabel} />}
        guestDetailsHeading={<Text field={guestDetailsHeading} />}
        firstNameLabel={<Text field={firstNameLabel} />}
        lastNameLabel={<Text field={lastNameLabel} />}
        emailLabel={<Text field={emailLabel} />}
        nationalityLabel={<Text field={nationalityLabel} />}
        countryCodeLabel={<Text field={countryCodeLabel} />}
        phoneNumberLabel={<Text field={phoneNumberLabel} />}
        addGuestsLabel={<Text field={addGuestsLabel} />}
        promoCodeHeading={<Text field={promoCodeHeading} />}
        promoCodeDesc={<Text field={promoCodeDesc} />}
        promoCodeLabel={<Text field={promoCodeLabel} />}
        promoCodeApplyLabel={<Text field={promoCodeApplyLabel} />}
        useDiscoveryDollarsHeading={<Text field={useDiscoveryDollarsHeading} />}
        selectAmountLabel={<Text field={selectAmountLabel} />}
        paymentOptionsHeading={<Text field={paymentOptionsHeading} />}
        paymentRedirectNotice={<Text field={paymentRedirectNotice} />}
        payTodayLabel={<Text field={payTodayLabel} />}
        payNowLabel={<Text field={payNowLabel} />}
        discoveryTitleLabel={<Text field={discoveryModalTitleLabel} />}
        discoverySelectAmountLabel={
          <Text field={discoveryModalSelectAmountLabel} />
        }
        discoveryCustomAmountLabel={
          <Text field={discoveryModalCustomAmountLabel} />
        }
        discoveryApplyButtonLabel={
          <Text field={discoveryModalApplyButtonLabel} />
        }
        priceSummaryTitleLabel={<Text field={priceSummaryTitleLabel} />}
        priceSummaryRoomsHeaderLabel={<Text field={roomsHeaderLabel} />}
        priceSummaryBreakfastLabel={<Text field={breakfastLabel} />}
        priceSummaryTaxesAndFeesHeaderLabel={
          <Text field={taxesAndFeesHeaderLabel} />
        }
        priceSummaryVatLabel={<Text field={vatLabel} />}
        priceSummaryFeesLabel={<Text field={feesLabel} />}
        priceSummaryDiscountsAppliedLabel={
          <Text field={discountsAppliedLabel} />
        }
        priceSummaryPayTodayHeaderLabel={<Text field={payTodayHeaderLabel} />}
        priceSummaryPayTodaySubLabel={<Text field={payTodaySubLabel} />}
        priceSummaryPayAtHotelHeaderLabel={
          <Text field={payAtHotelHeaderLabel} />
        }
        priceSummaryPayAtHotelSubLabel={<Text field={payAtHotelSubLabel} />}
        priceSummaryTotalCostHeaderLabel={<Text field={totalCostHeaderLabel} />}
        priceSummaryTotalCostSubLabel={<Text field={totalCostSubLabel} />}
        priceSummaryDisclaimerLabel={<Text field={disclaimerLabel} />}
        cancellationPolicyLink={
          fields?.CancellationPolicyLink ? (
            <Link
              field={fields.CancellationPolicyLink}
              className="font-bold text-base-information text-[14px] underline cursor-pointer hover:opacity-85"
            />
          ) : undefined
        }
        priceBreakdownLinkLabel={<Text field={priceBreakdownLinkLabel} />}
      />
    </div>
  );
};
