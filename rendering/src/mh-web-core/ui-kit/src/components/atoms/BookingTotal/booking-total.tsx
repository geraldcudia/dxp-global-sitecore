"use client";

import React from "react";
import { PriceSummaryModal } from "../PriceSummaryModal/price-summary-modal";
import { Button } from "../Button/button";
import { cn } from "../../../lib/utils";

export interface BookingTotalProps {
  /** The net amount to pay today */
  payToday: number;
  /** Currency code (e.g., "THB") */
  currency?: string;
  /** Callback when "Pay now" button is clicked */
  onPayNow: () => void;
  /** Disables the Pay Now button (e.g. while confirming reservation) */
  disabled?: boolean;

  /** Controls visibility of the price breakdown modal */
  isPriceSummaryModalOpen: boolean;
  /** Triggers opening of the price summary modal */
  onOpenPriceSummary: () => void;
  /** Triggers closing of the price summary modal */
  onClosePriceSummary: () => void;

  /** Optional custom Tailwind CSS classes for outer container overrides */
  className?: string;

  /** Raw props passed to the nested PriceSummaryModal component */
  priceSummaryProps: {
    roomPrice: number;
    roomName: string;
    stayDetails: string;
    breakfastIncluded: boolean;
    taxesAndFees: number;
    vat: number;
    fees: number;
    discountAmount?: number;
    payAtHotel: number;
    totalCost: number;
  };

  /** Whether the pay now button is in a loading/pending state */
  isPayNowLoading?: boolean;

  // Custom Sitecore optional labels
  payTodayLabel?: React.ReactNode;
  payNowLabel?: React.ReactNode;
  priceBreakdownLinkLabel?: React.ReactNode;

  // Custom label props for PriceSummaryModal passed through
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
}

export const BookingTotal: React.FC<BookingTotalProps> = ({
  payToday,
  currency = "THB",
  onPayNow,
  disabled = false,
  isPriceSummaryModalOpen,
  onOpenPriceSummary,
  onClosePriceSummary,
  className,
  priceSummaryProps,
  isPayNowLoading = false,
  payTodayLabel = "Pay today",
  payNowLabel = "Pay Now",
  priceBreakdownLinkLabel = "Price Breakdown",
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
}) => {
  return (
    <>
      {/* 
        Sticky booking total bar at the bottom of viewport.
        Positioning classes (like left/right/fixed) are merged cleanly via 'className' and 'cn'.
      */}
      <div
        className={cn(
          "fixed bottom-0 left-0 right-0 z-40 bg-base-surface border-t border-solid border-outline-ghost px-padding-lg py-padding-lg md:px-padding-5xl md:py-padding-lg shadow-[0_-4px_12px_rgba(0,0,0,0.04)] font-body transition-all duration-300",
          className,
        )}
      >
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-stack-lg md:gap-inline-3xl">
          {/* DESKTOP VIEWPORT LAYOUT */}
          <div className="hidden md:flex md:items-center md:justify-between w-full h-[62px]">
            {/* Price breakdown modal trigger */}
            <button
              onClick={onOpenPriceSummary}
              className="text-text-on-light-strong typography-body-md font-medium underline hover:opacity-85 cursor-pointer bg-transparent border-0 p-0 text-left"
            >
              {priceBreakdownLinkLabel}
            </button>

            {/* Price + Button Panel */}
            <div className="flex items-center gap-inline-3xl">
              <div className="flex flex-col items-end justify-center gap-stack-xxs">
                <span className="text-text-on-light-subtle typography-body-sm font-medium">
                  {payTodayLabel}
                </span>
                <div className="flex items-baseline gap-inline-xs">
                  <span className="text-brand-minor-gold-700 font-bold typography-body-xl">
                    {payToday.toLocaleString()}
                  </span>
                  <span className="text-text-on-light-subtle typography-body-sm font-medium uppercase">
                    {currency}
                  </span>
                </div>
              </div>

              <Button
                type="primary"
                size="L"
                onClick={onPayNow}
                loading={isPayNowLoading}
                disabled={isPayNowLoading || disabled}
                className="typography-button-sm font-semibold tracking-[1.4px] uppercase h-[52px] px-padding-2xl py-padding-lg rounded-sm"
              >
                {payNowLabel}
              </Button>
            </div>
          </div>

          {/* MOBILE VIEWPORT LAYOUT */}
          <div className="flex md:hidden flex-col gap-stack-lg w-full">
            {/* Top row: price and CTA */}
            <div className="flex items-center justify-between gap-inline-xl">
              <div className="flex flex-col justify-center gap-stack-xxs">
                <span className="text-text-on-light-subtle typography-body-sm font-medium">
                  {payTodayLabel}
                </span>
                <div className="flex items-baseline gap-inline-xs">
                  <span className="text-brand-minor-gold-700 font-bold typography-body-xl">
                    {payToday.toLocaleString()}
                  </span>
                  <span className="text-text-on-light-subtle typography-body-sm font-medium uppercase">
                    {currency}
                  </span>
                </div>
              </div>

              <Button
                type="primary"
                size="M"
                onClick={onPayNow}
                loading={isPayNowLoading}
                disabled={isPayNowLoading || disabled}
                className="typography-button-sm font-semibold tracking-[1.4px] uppercase h-[44px] px-padding-xl shrink-0"
              >
                {payNowLabel}
              </Button>
            </div>

            {/* Price summary trigger */}
            {priceBreakdownLinkLabel && (
              <button
                onClick={onOpenPriceSummary}
                className="text-text-on-light-strong typography-body-md font-medium underline hover:opacity-85 cursor-pointer bg-transparent border-0 p-0 text-center w-full pt-padding-2xs"
              >
                {priceBreakdownLinkLabel}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Embedded PriceSummaryModal called inside BookingTotal */}
      <PriceSummaryModal
        isOpen={isPriceSummaryModalOpen}
        onClose={onClosePriceSummary}
        roomPrice={priceSummaryProps.roomPrice}
        roomName={priceSummaryProps.roomName}
        stayDetails={priceSummaryProps.stayDetails}
        breakfastIncluded={priceSummaryProps.breakfastIncluded}
        taxesAndFees={priceSummaryProps.taxesAndFees}
        vat={priceSummaryProps.vat}
        fees={priceSummaryProps.fees}
        discountAmount={priceSummaryProps.discountAmount}
        payToday={payToday}
        payAtHotel={priceSummaryProps.payAtHotel}
        totalCost={priceSummaryProps.totalCost}
        currency={currency}
        titleLabel={priceSummaryTitleLabel}
        roomsHeaderLabel={priceSummaryRoomsHeaderLabel}
        breakfastLabel={priceSummaryBreakfastLabel}
        taxesAndFeesHeaderLabel={priceSummaryTaxesAndFeesHeaderLabel}
        vatLabel={priceSummaryVatLabel}
        feesLabel={priceSummaryFeesLabel}
        discountsAppliedLabel={priceSummaryDiscountsAppliedLabel}
        payTodayHeaderLabel={priceSummaryPayTodayHeaderLabel}
        payTodaySubLabel={priceSummaryPayTodaySubLabel}
        payAtHotelHeaderLabel={priceSummaryPayAtHotelHeaderLabel}
        payAtHotelSubLabel={priceSummaryPayAtHotelSubLabel}
        totalCostHeaderLabel={priceSummaryTotalCostHeaderLabel}
        totalCostSubLabel={priceSummaryTotalCostSubLabel}
        disclaimerLabel={priceSummaryDisclaimerLabel}
      />
    </>
  );
};

export default BookingTotal;
