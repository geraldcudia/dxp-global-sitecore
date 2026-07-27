"use client";

import React from "react";
import { Modal } from "../Modal/modal";
import { DynamicIcon } from "../../../assets/icons/DynamicIcon";

export interface PriceSummaryModalProps {
  /** If true, the modal is rendered */
  isOpen: boolean;
  /** Callback function to close the modal */
  onClose: () => void;
  /** Room subtotal (before taxes & discounts) */
  roomPrice: number;
  /** Room name or room type title */
  roomName?: string;
  /** Description of stay duration and guests, e.g. "3 nights, 2 adults" */
  stayDetails?: string;
  /** If true, shows breakfast inclusion description */
  breakfastIncluded?: boolean;
  /** Subtotal of all taxes and fees */
  taxesAndFees: number;
  /** Value-added tax amount */
  vat?: number;
  /** Service charge or other fees amount */
  fees?: number;
  /** Optional D$ discount amount subtracted from today's payment */
  discountAmount?: number;
  /** Net amount to pay today */
  payToday: number;
  /** Net amount to pay at the hotel on arrival */
  payAtHotel: number;
  /** Gross total cost (including all taxes & fees) */
  totalCost: number;
  /** Local currency code (default: "THB") */
  currency?: string;

  // Custom label props
  titleLabel?: React.ReactNode;
  roomsHeaderLabel?: React.ReactNode;
  breakfastLabel?: React.ReactNode;
  taxesAndFeesHeaderLabel?: React.ReactNode;
  vatLabel?: React.ReactNode;
  feesLabel?: React.ReactNode;
  discountsAppliedLabel?: React.ReactNode;
  payTodayHeaderLabel?: React.ReactNode;
  payTodaySubLabel?: React.ReactNode;
  payAtHotelHeaderLabel?: React.ReactNode;
  payAtHotelSubLabel?: React.ReactNode;
  totalCostHeaderLabel?: React.ReactNode;
  totalCostSubLabel?: React.ReactNode;
  disclaimerLabel?: React.ReactNode;
}

export const PriceSummaryModal: React.FC<PriceSummaryModalProps> = ({
  isOpen,
  onClose,
  roomPrice,
  roomName = "Deluxe Pool Villa x 1",
  stayDetails = "3 nights, 2 adults",
  breakfastIncluded = true,
  taxesAndFees,
  vat = 1000,
  fees = 650,
  discountAmount = 0,
  payToday,
  payAtHotel,
  totalCost,
  currency = "THB",
  titleLabel = "Price Summary",
  roomsHeaderLabel = "Rooms",
  breakfastLabel = "Breakfast included",
  taxesAndFeesHeaderLabel = "Taxes and fees",
  vatLabel = "VAT",
  feesLabel = "Fees",
  discountsAppliedLabel = "D$ Discounts Applied",
  payTodayHeaderLabel = "Pay Today",
  payTodaySubLabel = "Charged today",
  payAtHotelHeaderLabel = "Pay at Hotel",
  payAtHotelSubLabel = "Pay city tax on arrival",
  totalCostHeaderLabel = "Total cost of stay",
  totalCostSubLabel = "Taxes and fees included",
  disclaimerLabel = "The price shown is an estimate. You’ll be charged in the hotel’s local currency, based on today’s exchange rate.",
}) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      className="flex items-center justify-center md:p-padding-xl"
    >
      <div className="relative w-full h-full md:h-[auto] md:max-h-[85vh] max-w-[440px] mx-auto bg-base-surface flex flex-col md:shadow-2xl md:my-8 md:border md:border-solid md:border-outline-ghost overflow-hidden font-body">
        <Modal.Header title={titleLabel} onClose={onClose} />

        <Modal.Content className="px-padding-2xl py-padding-lg md:max-h-[500px] gap-stack-3xl">
          {/* Rooms Section */}
          <div className="flex flex-col gap-stack-md w-full">
            <div className="flex justify-between items-center h-[24px]">
              <h3 className="typography-subheading-md font-bold uppercase text-base-brand tracking-[1.6px]">
                {roomsHeaderLabel}
              </h3>
              <span className="typography-body-sm font-semibold text-slate">
                {roomPrice.toLocaleString()} {currency}
              </span>
            </div>
            <div className="flex justify-between items-start typography-body-sm w-full pt-padding-2xs">
              <div className="flex flex-col gap-stack-xxs text-base-brand">
                <span className="font-medium text-text-on-light-strong">
                  {roomName}
                </span>
                <span className="text-text-on-light-subtle typography-body-sm">
                  {stayDetails}
                </span>
                {breakfastIncluded && (
                  <span className="text-text-on-light-subtle typography-body-sm">
                    {breakfastLabel}
                  </span>
                )}
              </div>
              <span className="text-text-on-light-subtle font-semibold">
                {roomPrice.toLocaleString()}
              </span>
            </div>
          </div>

          {/* Taxes & Fees Section */}
          <div className="flex flex-col gap-stack-md w-full">
            <div className="flex justify-between items-center h-[24px]">
              <div className="flex items-center gap-inline-md">
                <h3 className="typography-subheading-md font-bold uppercase text-base-brand tracking-[1.6px]">
                  {taxesAndFeesHeaderLabel}
                </h3>
                <DynamicIcon
                  name="info"
                  className="w-4 h-4 text-base-brand/70"
                />
              </div>
              <span className="typography-body-sm font-semibold text-slate">
                {taxesAndFees.toLocaleString()} {currency}
              </span>
            </div>

            <div className="flex flex-col gap-stack-md w-full pt-padding-2xs">
              {/* VAT */}
              {vat !== undefined && (
                <div className="flex justify-between typography-body-sm text-base-brand">
                  <span>{vatLabel}</span>
                  <span className="text-text-on-light-subtle font-semibold">
                    {vat.toLocaleString()}
                  </span>
                </div>
              )}

              {/* Fees */}
              {fees !== undefined && (
                <div className="flex justify-between typography-body-sm text-base-brand">
                  <span>{feesLabel}</span>
                  <span className="text-text-on-light-subtle font-semibold">
                    {fees.toLocaleString()}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Optional Discounts Section */}
          {discountAmount > 0 && (
            <div className="flex flex-col gap-stack-md w-full">
              <div className="flex justify-between items-center h-[24px] text-text-on-light-error">
                <h3 className="typography-subheading-md font-bold uppercase tracking-[1.6px]">
                  {discountsAppliedLabel}
                </h3>
                <span className="typography-body-sm font-semibold">
                  -{discountAmount.toLocaleString()} {currency}
                </span>
              </div>
            </div>
          )}

          {/* Split Pay Card Box */}
          <div className="bg-base-primary-lower border border-solid border-base-highlight-lower rounded-sm p-padding-lg grid grid-cols-2 divide-x divide-solid divide-base-highlight-lower w-full">
            {/* Pay Today */}
            <div className="flex flex-col gap-stack-xs pr-padding-lg">
              <span className="typography-subheading-md font-bold text-base-brand uppercase tracking-[1.6px] leading-[24px]">
                {payTodayHeaderLabel}
              </span>
              <div className="flex flex-col mt-1">
                <span className="typography-body-sm font-normal text-text-on-light-subtle leading-[20px]">
                  {currency}
                </span>
                <span className="text-brand-minor-gold-700 font-bold typography-subheading-xl my-1 leading-none">
                  {payToday.toLocaleString()}
                </span>
                <span className="typography-body-sm font-normal text-text-on-light-subtle leading-[20px]">
                  {payTodaySubLabel}
                </span>
              </div>
            </div>

            {/* Pay At Hotel */}
            <div className="flex flex-col gap-stack-xs pl-padding-lg">
              <span className="typography-subheading-md font-bold text-base-brand uppercase tracking-[1.6px] leading-[24px]">
                {payAtHotelHeaderLabel}
              </span>
              <div className="flex flex-col mt-1">
                <span className="typography-body-sm font-normal text-text-on-light-subtle leading-[20px]">
                  {currency}
                </span>
                <span className="text-base-brand font-bold typography-subheading-xl my-1 leading-none">
                  {payAtHotel.toLocaleString()}
                </span>
                <span className="typography-body-sm font-normal text-text-on-light-subtle leading-[20px]">
                  {payAtHotelSubLabel}
                </span>
              </div>
            </div>
          </div>

          {/* Total Cost Section */}
          <div className="flex justify-between items-center py-padding-lg w-full">
            <div className="flex flex-col gap-stack-xxs">
              <span className="font-medium text-text-on-light-strong typography-body-md leading-[24px]">
                {totalCostHeaderLabel}
              </span>
              <span className="text-text-on-light-subtle typography-body-sm leading-[20px]">
                {totalCostSubLabel}
              </span>
            </div>
            <div className="flex items-center gap-inline-xs font-bold text-text-on-light-strong typography-subheading-lg md:typography-subheading-xl">
              <span>{totalCost.toLocaleString()}</span>
              <span>{currency}</span>
            </div>
          </div>

          {/* Disclaimers Info */}
          <div className="flex gap-inline-md typography-body-sm text-text-on-light-strong bg-base-information p-padding-md rounded-xs leading-relaxed w-full">
            <div className="flex items-center pt-[2px] shrink-0">
              <DynamicIcon
                name="info"
                className="w-4 h-4 text-base-brand shrink-0"
              />
            </div>
            <p className="leading-[20px]">{disclaimerLabel}</p>
          </div>
        </Modal.Content>
      </div>
    </Modal>
  );
};

export default PriceSummaryModal;
