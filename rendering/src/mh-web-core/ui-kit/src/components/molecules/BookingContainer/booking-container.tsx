"use client";

import React, { useState } from "react";
import { BookingSummary } from "../../atoms/BookingSummary/booking-summary";
import {
  BookingForm,
  GuestInfo,
  validateBookingFields,
} from "../../atoms/BookingForm/booking-form";
import { BookingTotal } from "../../atoms/BookingTotal/booking-total";

export interface BookingContainerProps {
  /** Initial hotel metadata details */
  hotelDetails?: {
    hotelName: string;
    imageUrl: string;
    checkInDate: string;
    checkInTime?: string;
    checkOutDate: string;
    checkOutTime?: string;
    stayDuration: string;
    roomType: string;
    guestsDetails: string;
    paymentTerms: string;
    cancellationPolicySummary: string;
  };
  /** Base pricing structure */
  pricing?: {
    roomPrice: number;
    vat: number;
    fees: number;
    payAtHotel: number;
    currency: string;
    exchangeRate: number; // 1 D$ in currency units (e.g. 30 THB)
  };

  // Optional custom Sitecore labels passed down
  checkInLabel?: React.ReactNode;
  checkOutLabel?: React.ReactNode;
  roomsLabel?: React.ReactNode;
  paymentTermsLabel?: React.ReactNode;
  editButtonLabel?: React.ReactNode;
  payTodayLabel?: React.ReactNode;
  payNowLabel?: React.ReactNode;
  priceBreakdownLinkLabel?: React.ReactNode;
  freeCancellationNotice?: React.ReactNode;
  cancellationPolicyLink?: React.ReactNode;
  guestDetailsHeading?: React.ReactNode;
  firstNameLabel?: React.ReactNode;
  lastNameLabel?: React.ReactNode;
  emailLabel?: React.ReactNode;
  nationalityLabel?: React.ReactNode;
  countryCodeLabel?: React.ReactNode;
  phoneNumberLabel?: React.ReactNode;
  addGuestsLabel?: React.ReactNode;
  promoCodeHeading?: React.ReactNode;
  promoCodeDesc?: React.ReactNode;
  promoCodeLabel?: React.ReactNode;
  promoCodeApplyLabel?: React.ReactNode;
  useDiscoveryDollarsHeading?: React.ReactNode;
  selectAmountLabel?: React.ReactNode;
  paymentOptionsHeading?: React.ReactNode;
  paymentRedirectNotice?: React.ReactNode;

  // Custom DiscoveryModal labels passed through
  discoveryTitleLabel?: React.ReactNode;
  discoverySelectAmountLabel?: React.ReactNode;
  discoveryCustomAmountLabel?: React.ReactNode;
  discoveryApplyButtonLabel?: React.ReactNode;

  // Custom PriceSummaryModal labels passed through
  priceSummaryTitleLabel?: React.ReactNode;
  priceSummaryRoomsHeaderLabel?: React.ReactNode;
  priceSummaryBreakfastLabel?: React.ReactNode;
  priceSummaryTaxesAndFeesHeaderLabel?: React.ReactNode;
  priceSummaryVatLabel?: React.ReactNode;
  priceSummaryFeesLabel?: React.ReactNode;
  priceSummaryDiscountsAppliedLabel?: React.ReactNode;
  priceSummaryPayTodayHeaderLabel?: React.ReactNode;
  priceSummaryPayTodaySubLabel?: React.ReactNode;
  priceSummaryPayAtHotelHeaderLabel?: React.ReactNode;
  priceSummaryPayAtHotelSubLabel?: React.ReactNode;
  priceSummaryTotalCostHeaderLabel?: React.ReactNode;
  priceSummaryTotalCostSubLabel?: React.ReactNode;
  priceSummaryDisclaimerLabel?: React.ReactNode;

  // Dynamic Options lists
  nationalities?: { code: string; name: string }[] | null;
  countryCodes?: { code: string; name: string; countryCode: string }[] | null;

  // Pay Action handler
  onPayNow?: (
    guests: GuestInfo[],
    countryCode: string,
    phoneNumber: string,
    paymentMethod: string,
  ) => void;
  isPayNowLoading?: boolean;
}

export const BookingContainer: React.FC<BookingContainerProps> = ({
  hotelDetails = {
    hotelName: "Anantara Koh Yao Yai Resort & Villas",
    imageUrl:
      "https://images.unsplash.com/photo-1540553016722-983e48a2cd10?auto=format&fit=crop&w=1200&q=80",
    checkInDate: "Thu 14 Jun",
    checkInTime: "03:00 pm",
    checkOutDate: "Sun 17 Jun",
    checkOutTime: "12:00 pm",
    stayDuration: "3 Nights",
    roomType: "Deluxe Pool Villa x 1",
    guestsDetails: "2 adults, with breakfast",
    paymentTerms: "Pay now",
    cancellationPolicySummary: "Free cancellation",
  },
  pricing = {
    roomPrice: 33750,
    vat: 1000,
    fees: 650,
    payAtHotel: 720,
    currency: "THB",
    exchangeRate: 30,
  },
  checkInLabel,
  checkOutLabel,
  roomsLabel,
  paymentTermsLabel,
  editButtonLabel,
  payTodayLabel,
  payNowLabel,
  priceBreakdownLinkLabel,
  freeCancellationNotice,
  cancellationPolicyLink,
  guestDetailsHeading,
  firstNameLabel,
  lastNameLabel,
  emailLabel,
  nationalityLabel,
  countryCodeLabel,
  phoneNumberLabel,
  addGuestsLabel,
  promoCodeHeading,
  promoCodeDesc,
  promoCodeLabel,
  promoCodeApplyLabel,
  useDiscoveryDollarsHeading,
  selectAmountLabel,
  paymentOptionsHeading,
  paymentRedirectNotice,
  discoveryTitleLabel,
  discoverySelectAmountLabel,
  discoveryCustomAmountLabel,
  discoveryApplyButtonLabel,
  priceSummaryTitleLabel,
  priceSummaryRoomsHeaderLabel,
  priceSummaryBreakfastLabel,
  priceSummaryTaxesAndFeesHeaderLabel,
  priceSummaryVatLabel,
  priceSummaryFeesLabel,
  priceSummaryDiscountsAppliedLabel,
  priceSummaryPayTodayHeaderLabel,
  priceSummaryPayTodaySubLabel,
  priceSummaryPayAtHotelHeaderLabel,
  priceSummaryPayAtHotelSubLabel,
  priceSummaryTotalCostHeaderLabel,
  priceSummaryTotalCostSubLabel,
  priceSummaryDisclaimerLabel,
  nationalities,
  countryCodes,
  onPayNow,
  isPayNowLoading = false,
}) => {
  // --- Form Input States (Dynamic Array of Guests) ---
  const [guests, setGuests] = useState<GuestInfo[]>([
    { firstName: "", lastName: "", emailAddress: "", nationality: "TH" },
  ]);

  // Primary booker contact info
  const [countryCode, setCountryCode] = useState("+66");
  const [phoneNumber, setPhoneNumber] = useState("");

  // Validation feedback state
  const [showAllErrors, setShowAllErrors] = useState(false);

  // --- Promo Code States ---
  const [promoCode, setPromoCode] = useState("");
  const [isPromoApplied, setIsPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState("");

  // --- Discovery Dollars States ---
  const [useD$, setUseD$] = useState(false);
  const [redeemedD$, setRedeemedD$] = useState(300); // Default D$ 300
  const [isDiscoveryOpen, setIsDiscoveryOpen] = useState(false);

  // --- Price Summary Modal States ---
  const [isPriceSummaryOpen, setIsPriceSummaryOpen] = useState(false);

  // --- Selected Payment Method States ---
  const [paymentMethod, setPaymentMethod] = useState("visa");

  // --- Dynamic Pricing Calculations ---
  const baseTaxesAndFees = pricing.vat + pricing.fees;
  const basePriceBeforeDiscounts = pricing.roomPrice + baseTaxesAndFees;

  // 1 D$ = 30 THB
  const discountApplied = useD$ ? redeemedD$ * pricing.exchangeRate : 0;
  const computedPayToday = Math.max(
    0,
    basePriceBeforeDiscounts - discountApplied,
  );
  const totalCost = computedPayToday + pricing.payAtHotel;

  // Change individual guest fields in array
  const handleGuestChange = (
    index: number,
    field: keyof GuestInfo,
    value: string,
  ) => {
    setGuests((prev) => {
      const nextGuests = [...prev];
      nextGuests[index] = { ...nextGuests[index], [field]: value };
      return nextGuests;
    });
  };

  // Append new empty guest form
  const handleAddMoreGuests = () => {
    setGuests((prev) => [
      ...prev,
      { firstName: "", lastName: "", emailAddress: "", nationality: "TH" },
    ]);
  };

  // Remove guest form at specific index
  const handleRemoveGuest = (index: number) => {
    setGuests((prev) => prev.filter((_, idx) => idx !== index));
  };

  // Apply or remove promotional codes
  const handleApplyPromoCode = () => {
    if (isPromoApplied) {
      setIsPromoApplied(false);
      setPromoError("");
    } else {
      if (!promoCode.trim()) {
        setPromoError("Please enter a valid promotional code.");
        return;
      }
      if (promoCode.trim().toLowerCase() === "invalid") {
        setPromoError("This promotional code has expired or is invalid.");
      } else {
        setIsPromoApplied(true);
        setPromoError("");
      }
    }
  };

  const handlePayNow = () => {
    const validationErrors = validateBookingFields(guests, phoneNumber);
    if (Object.keys(validationErrors).length > 0) {
      setShowAllErrors(true);
      return;
    }

    if (onPayNow) {
      onPayNow(guests, countryCode, phoneNumber, paymentMethod);
    } else {
      alert(
        `Redirecting to secure gateway to pay ${computedPayToday.toLocaleString()} ${pricing.currency} via ${paymentMethod}...`,
      );
    }
  };

  return (
    <div className="relative font-body text-base-brand min-h-[calc(100vh-64px)] w-full flex flex-col">
      <div className="w-full flex-1 flex flex-col lg:flex-row relative">
        {/* 
          LEFT SIDEBAR (BookingSummary)
          On Desktop: Fixed width (33.33%) and pinned to top-[64px], taking full viewport height except the header.
          On Mobile: Standard inline panel stacking naturally at the top.
        */}
        <aside className="col-span-12 lg:col-span-4 lg:fixed lg:top-[64px] lg:bottom-0 lg:left-0 lg:w-[33.33%] bg-base-highlight-lower lg:overflow-y-auto lg:z-10 w-full shrink-0">
          <BookingSummary
            hotelName={hotelDetails.hotelName}
            imageUrl={hotelDetails.imageUrl}
            checkInDate={hotelDetails.checkInDate}
            checkInTime={hotelDetails.checkInTime}
            checkOutDate={hotelDetails.checkOutDate}
            checkOutTime={hotelDetails.checkOutTime}
            stayDuration={hotelDetails.stayDuration}
            roomType={hotelDetails.roomType}
            guestsDetails={hotelDetails.guestsDetails}
            paymentTerms={hotelDetails.paymentTerms}
            cancellationPolicySummary={hotelDetails.cancellationPolicySummary}
            onEdit={() => alert("Editing stay parameters...")}
            checkInLabel={checkInLabel}
            checkOutLabel={checkOutLabel}
            roomsLabel={roomsLabel}
            paymentTermsLabel={paymentTermsLabel}
            editButtonLabel={editButtonLabel}
          />
        </aside>

        {/* 
          RIGHT CONTENT (BookingForm)
          On Desktop: Starts with lg:ml-[33.33%], taking up 66.67% of remaining page width, scrollable naturally.
          On Mobile: Simple stacked column below the summary.
        */}
        <section className="col-span-12 lg:col-span-8 lg:ml-[33.33%] w-full bg-gray-50 flex flex-col">
          <div className="p-6 lg:p-12 pb-[140px] lg:pb-[140px] max-w-3xl w-full mx-auto">
            <BookingForm
              guests={guests}
              onGuestChange={handleGuestChange}
              onAddMoreGuests={handleAddMoreGuests}
              onRemoveGuest={handleRemoveGuest}
              countryCode={countryCode}
              phoneNumber={phoneNumber}
              onCountryCodeChange={setCountryCode}
              onPhoneNumberChange={setPhoneNumber}
              promoCode={promoCode}
              isPromoCodeApplied={isPromoApplied}
              promoCodeError={promoError}
              onPromoCodeChange={setPromoCode}
              onApplyPromoCode={handleApplyPromoCode}
              discoveryDollarsBalance={300}
              redeemedDiscoveryDollars={redeemedD$}
              useDiscoveryDollars={useD$}
              onToggleDiscoveryDollars={setUseD$}
              isDiscoveryModalOpen={isDiscoveryOpen}
              onOpenDiscoveryModal={() => setIsDiscoveryOpen(true)}
              onCloseDiscoveryModal={() => setIsDiscoveryOpen(false)}
              onApplyDiscoveryDollars={setRedeemedD$}
              selectedPaymentMethod={paymentMethod}
              onSelectPaymentMethod={setPaymentMethod}
              nationalities={nationalities}
              countryCodes={countryCodes}
              freeCancellationNotice={freeCancellationNotice}
              cancellationPolicyLink={cancellationPolicyLink}
              guestDetailsHeading={guestDetailsHeading}
              firstNameLabel={firstNameLabel}
              lastNameLabel={lastNameLabel}
              emailLabel={emailLabel}
              nationalityLabel={nationalityLabel}
              countryCodeLabel={countryCodeLabel}
              phoneNumberLabel={phoneNumberLabel}
              addGuestsLabel={addGuestsLabel}
              promoCodeHeading={promoCodeHeading}
              promoCodeDesc={promoCodeDesc}
              promoCodeLabel={promoCodeLabel}
              promoCodeApplyLabel={promoCodeApplyLabel}
              useDiscoveryDollarsHeading={useDiscoveryDollarsHeading}
              selectAmountLabel={selectAmountLabel}
              paymentOptionsHeading={paymentOptionsHeading}
              paymentRedirectNotice={paymentRedirectNotice}
              discoveryTitleLabel={discoveryTitleLabel}
              discoverySelectAmountLabel={discoverySelectAmountLabel}
              discoveryCustomAmountLabel={discoveryCustomAmountLabel}
              discoveryApplyButtonLabel={discoveryApplyButtonLabel}
              showAllErrors={showAllErrors}
            />
          </div>
        </section>
      </div>

      {/* 
        BookingTotal Sticky Footer.
        Overridden on Desktop (lg:) to position only on the right half, starting after the left fixed summary sidebar.
      */}
      <BookingTotal
        payToday={computedPayToday}
        currency={pricing.currency}
        onPayNow={handlePayNow}
        isPayNowLoading={isPayNowLoading}
        isPriceSummaryModalOpen={isPriceSummaryOpen}
        onOpenPriceSummary={() => setIsPriceSummaryOpen(true)}
        onClosePriceSummary={() => setIsPriceSummaryOpen(false)}
        className="lg:left-[33.33%] lg:right-0"
        priceSummaryProps={{
          roomPrice: pricing.roomPrice,
          roomName: hotelDetails.roomType,
          stayDetails: `${hotelDetails.stayDuration}, ${hotelDetails.guestsDetails}`,
          breakfastIncluded: true,
          taxesAndFees: baseTaxesAndFees,
          vat: pricing.vat,
          fees: pricing.fees,
          discountAmount: discountApplied,
          payAtHotel: pricing.payAtHotel,
          totalCost: totalCost,
        }}
        payTodayLabel={payTodayLabel}
        payNowLabel={payNowLabel}
        priceBreakdownLinkLabel={priceBreakdownLinkLabel}
        priceSummaryTitleLabel={priceSummaryTitleLabel}
        priceSummaryRoomsHeaderLabel={priceSummaryRoomsHeaderLabel}
        priceSummaryBreakfastLabel={priceSummaryBreakfastLabel}
        priceSummaryTaxesAndFeesHeaderLabel={
          priceSummaryTaxesAndFeesHeaderLabel
        }
        priceSummaryVatLabel={priceSummaryVatLabel}
        priceSummaryFeesLabel={priceSummaryFeesLabel}
        priceSummaryDiscountsAppliedLabel={priceSummaryDiscountsAppliedLabel}
        priceSummaryPayTodayHeaderLabel={priceSummaryPayTodayHeaderLabel}
        priceSummaryPayTodaySubLabel={priceSummaryPayTodaySubLabel}
        priceSummaryPayAtHotelHeaderLabel={priceSummaryPayAtHotelHeaderLabel}
        priceSummaryPayAtHotelSubLabel={priceSummaryPayAtHotelSubLabel}
        priceSummaryTotalCostHeaderLabel={priceSummaryTotalCostHeaderLabel}
        priceSummaryTotalCostSubLabel={priceSummaryTotalCostSubLabel}
        priceSummaryDisclaimerLabel={priceSummaryDisclaimerLabel}
      />
    </div>
  );
};

export default BookingContainer;
