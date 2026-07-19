"use client";

import React, { type JSX } from "react";
import { useParams } from "next/navigation";
import { ConfirmationDetailsProps } from "./ConfirmationDetails.types";
import { BookingConfirmationContainer } from "@mhadm/ui-kit/components/molecules";
import type { BookingConfirmationContainerProps } from "src/mh-web-core/ui-kit/src/components/molecules/BookingConfirmationContainer/BookingConfirmationContainer.types";
import { useBookingConfirmation } from "src/app/[site]/[locale]/confirmation/_state/useBookingConfirmationState";
import type { ReservationData } from "src/mh-web-core/sdk-api/src/reservation-api";

// Standard unified static fallbacks matching design specs
const FALLBACKS = {
  bookingConfirmedLabel: "BOOKING CONFIRMED",
  bookingTitleLabel: "Your stay is confirmed.",
  bookingRefLabel: "Booking Ref: ",
  confirmationEmailLabel: "Confirmation sent to ",
  modifyBookingLabel: "Modify Booking",
  downloadInvoiceLabel: "Download Invoice",
  yourStayLabel: "YOUR STAY",
  checkInLabel: "Check-in",
  checkOutLabel: "Check-out",
  roomsLabel: "Rooms",
  priceSummaryTitle: "Price Summary",
  youHavePaidTodayLabel: "You've paid today",
  payAtHotelLabel: "Pay at Hotel",
  cityTaxLabel: "City Tax",
  priceDisclaimerText:
    "Price shown is approximate. You'll be charged in the hotel's local currency based on today's exchange rate.",
  youSavedLabel: "You saved",
  youEarnedLabel: "You earned",
  tierProgressTextLabel: "800 D$ to Gold",
};

// Placeholder reservation data used when real API data is not available
const MOCK_RESERVATION: ReservationData = {
  status: "CONFIRMED",
  property: {
    propertyCode: "ANYK",
    propertyId: "anyk",
    name: "Anantara Koh Yao Yai Resort & Villas",
    location: {
      address: {
        fullAddress:
          "88, 8, Koh Yao Yai, Ko Yao District, Phang Nga 82160, Thailand",
      },
      coordinates: { latitude: 8.0614, longitude: 98.5167 },
      travelInformation: [],
    },
  },
  from: "2026-07-01T15:00:00Z",
  to: "2026-07-04T12:00:00Z",
  room: {
    name: "Deluxe Pool Villa",
    quantity: 1,
    adults: 2,
    children: 0,
    infants: 0,
    nights: 3,
    board: "with breakfast",
    amount: 32400,
  },
  priceSummary: {
    total: 33120,
    currency: "THB",
    payToday: 32400,
    payAtHotel: 720,
    payAtHotelNote: "Pay city tax on arrival",
    isEstimate: true,
    taxesAndFees: {
      total: 720,
      items: [{ name: "City Tax", amount: 720 }],
    },
  },
  paymentTerms: ["Pay now"],
  primaryGuest: {
    email: "guest@example.com",
    firstName: "John",
    lastName: "Doe",
    nationality: "TH",
    phone: { countryCode: "+66", number: "812345678" },
  },
  guestRooms: null,
  roomPreferences: null,
};

const MOCK_CONFIRMATION_ID = "REF-2894107";

function formatDate(iso: string): string {
  const d = new Date(iso);
  if (isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

function formatCurrency(amount: number | undefined | null): string {
  return (amount ?? 0).toLocaleString("en-US");
}

export const Default = (props: ConfirmationDetailsProps): JSX.Element => {
  // Read reservation data from confirmation state (Jotai)
  const { reservationData } = useBookingConfirmation();

  // Get confirmationId from URL params (matches BookingConfirmationRouteSync pattern)
  const urlParams = useParams<{ confirmationId?: string }>();
  const confirmationId =
    typeof urlParams?.confirmationId === "string"
      ? urlParams.confirmationId.trim()
      : "";

  if (!props) {
    return (
      <div className="p-4 bg-gray-100 text-red-500 text-xs font-sans">
        ConfirmationDetails properties are missing.
      </div>
    );
  }

  const { fields, params, page } = props;
  const isEditing = page?.mode?.isEditing;
  const cssStyles = params?.CSSStyles || "";

  // Use real data when available, fall back to mock placeholder
  const reservation = reservationData ?? MOCK_RESERVATION;
  const bookingRef = confirmationId || MOCK_CONFIRMATION_ID;
  const email = reservation.primaryGuest?.email ?? "";

  // ---- Sitecore field resolution ----

  const bookingConfirmedLabel = isEditing
    ? fields?.BookingConfirmedLabel
    : fields?.BookingConfirmedLabel?.value
      ? fields.BookingConfirmedLabel
      : { value: FALLBACKS.bookingConfirmedLabel };

  const bookingTitleLabel = isEditing
    ? fields?.BookingTitleLabel
    : fields?.BookingTitleLabel?.value
      ? fields.BookingTitleLabel
      : { value: FALLBACKS.bookingTitleLabel };

  const bookingRefLabel = isEditing
    ? fields?.BookingRefLabel
    : fields?.BookingRefLabel?.value
      ? fields.BookingRefLabel
      : { value: FALLBACKS.bookingRefLabel };

  const confirmationEmailLabel = isEditing
    ? fields?.ConfirmationEmailLabel
    : fields?.ConfirmationEmailLabel?.value
      ? fields.ConfirmationEmailLabel
      : { value: FALLBACKS.confirmationEmailLabel };

  const modifyBookingLabel = isEditing
    ? fields?.ModifyBookingLabel
    : fields?.ModifyBookingLabel?.value
      ? fields.ModifyBookingLabel
      : { value: FALLBACKS.modifyBookingLabel };

  const downloadInvoiceLabel = isEditing
    ? fields?.DownloadInvoiceLabel
    : fields?.DownloadInvoiceLabel?.value
      ? fields.DownloadInvoiceLabel
      : { value: FALLBACKS.downloadInvoiceLabel };

  const yourStayLabel = isEditing
    ? fields?.YourStayLabel
    : fields?.YourStayLabel?.value
      ? fields.YourStayLabel
      : { value: FALLBACKS.yourStayLabel };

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

  const priceSummaryTitle = isEditing
    ? fields?.PriceSummaryTitle
    : fields?.PriceSummaryTitle?.value
      ? fields.PriceSummaryTitle
      : { value: FALLBACKS.priceSummaryTitle };

  const youHavePaidTodayLabel = isEditing
    ? fields?.YouHavePaidTodayLabel
    : fields?.YouHavePaidTodayLabel?.value
      ? fields.YouHavePaidTodayLabel
      : { value: FALLBACKS.youHavePaidTodayLabel };

  const payAtHotelLabel = isEditing
    ? fields?.PayAtHotelLabel
    : fields?.PayAtHotelLabel?.value
      ? fields.PayAtHotelLabel
      : { value: FALLBACKS.payAtHotelLabel };

  const cityTaxLabel = isEditing
    ? fields?.CityTaxLabel
    : fields?.CityTaxLabel?.value
      ? fields.CityTaxLabel
      : { value: FALLBACKS.cityTaxLabel };

  const priceDisclaimerText = isEditing
    ? fields?.PriceDisclaimerText
    : fields?.PriceDisclaimerText?.value
      ? fields.PriceDisclaimerText
      : { value: FALLBACKS.priceDisclaimerText };

  const youSavedLabel = isEditing
    ? fields?.YouSavedLabel
    : fields?.YouSavedLabel?.value
      ? fields.YouSavedLabel
      : { value: FALLBACKS.youSavedLabel };

  const youEarnedLabel = isEditing
    ? fields?.YouEarnedLabel
    : fields?.YouEarnedLabel?.value
      ? fields.YouEarnedLabel
      : { value: FALLBACKS.youEarnedLabel };

  const tierProgressTextLabel = isEditing
    ? fields?.TierProgressTextLabel
    : fields?.TierProgressTextLabel?.value
      ? fields.TierProgressTextLabel
      : { value: FALLBACKS.tierProgressTextLabel };

  // ---- Map to BookingConfirmationContainer props ----

  const nights = reservation.room?.nights ?? 0;

  const containerProps: BookingConfirmationContainerProps = {
    banner: {
      fields: {
        eyebrow: bookingConfirmedLabel,
        title: bookingTitleLabel,
        bookingRefLabel: bookingRefLabel,
        confirmationEmailLabel: confirmationEmailLabel,
      },
      data: {
        bookingRefNo: bookingRef,
        memberEmail: email,
      },
    },
    summary: {
      fields: {
        sectionLabel: yourStayLabel,
        hotelName: { value: reservation.property?.name ?? "" },
        locationLabel: {
          value: reservation.property?.location?.address?.fullAddress ?? "",
        },
        modifyBookingLabel: modifyBookingLabel,
      },
      data: {
        location: reservation.property?.location?.address?.fullAddress ?? "",
        checkIn: {
          label: checkInLabel,
          value: { value: formatDate(reservation.from) },
          subtitle: { value: "03:00 pm" },
        },
        checkOut: {
          label: checkOutLabel,
          value: { value: formatDate(reservation.to) },
          subtitle: {
            value: `${nights} Night${nights !== 1 ? "s" : ""}`,
          },
        },
        rooms: {
          label: roomsLabel,
          value: {
            value: `${reservation.room?.name ?? ""} x ${reservation.room?.quantity ?? 0}`,
          },
          subtitle: {
            value: `${reservation.room?.adults ?? 0} adult${(reservation.room?.adults ?? 0) !== 1 ? "s" : ""}, ${reservation.room?.board ?? ""}`,
          },
        },
      },
    },
    paymentSummary: {
      fields: {
        title: priceSummaryTitle,
        paidTodayLabel: youHavePaidTodayLabel,
        infoLabel: priceDisclaimerText,
        payAtHotelLabel: payAtHotelLabel,
        cityTaxLabel: cityTaxLabel,
        downloadInvoiceLabel: downloadInvoiceLabel,
      },
      data: {
        paidTodayAmount: formatCurrency(reservation.priceSummary?.payToday),
        paidTodayCurrency: reservation.priceSummary?.currency ?? "",
        cityTaxAmount: formatCurrency(reservation.priceSummary?.payAtHotel),
        cityTaxCurrency: reservation.priceSummary?.currency ?? "",
        invoiceUrl: "#",
      },
    },
    loyaltySummary: {
      fields: {
        savedLabel: youSavedLabel,
        earnedLabel: youEarnedLabel,
        ctaLabel: tierProgressTextLabel,
      },
      data: {
        currentPoints: 891,
        savedAmount: "4,500",
        savedCurrency: "THB",
        earnedAmount: "D$68",
        tiers: [
          { name: "Silver", minPoints: 0 },
          { name: "Gold", minPoints: 1000 },
          { name: "Platinum", minPoints: 5000 },
          { name: "Titanium", minPoints: 15000 },
        ],
      },
    },
  };

  return (
    <section className={cssStyles}>
      <BookingConfirmationContainer {...containerProps} />
    </section>
  );
};
