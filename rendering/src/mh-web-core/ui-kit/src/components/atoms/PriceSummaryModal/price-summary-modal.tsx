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
      showCloseButton={false} // Custom header close button matches Figma Screen Top design
      className="flex items-center justify-center p-4 md:p-6"
    >
      <div className="relative w-full max-w-[440px] bg-white shadow-2xl flex flex-col font-body">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <div className="w-10 h-10 opacity-0" aria-hidden="true" />
          <h2 className="flex-1 text-center font-display text-[32px] md:text-[36px] font-bold text-base-brand uppercase tracking-wider">
            {titleLabel}
          </h2>
          <button
            onClick={onClose}
            className="w-11 h-11 flex items-center justify-center text-base-brand/80 hover:text-base-brand transition-colors cursor-pointer border border-transparent hover:border-gray-200"
            aria-label="Close modal"
          >
            <DynamicIcon name="close" className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable breakdown content */}
        <div className="p-6 flex flex-col gap-6 overflow-y-auto max-h-[500px]">
          {/* Rooms Section */}
          <div className="flex flex-col gap-3">
            <div className="flex justify-between items-baseline border-b border-gray-100 pb-1">
              <h3 className="text-sm font-bold tracking-[1.6px] uppercase text-base-brand">
                {roomsHeaderLabel}
              </h3>
              <span className="text-sm font-bold text-slate">
                {roomPrice.toLocaleString()} {currency}
              </span>
            </div>
            <div className="flex justify-between items-start text-sm">
              <div className="flex flex-col gap-1 text-base-brand">
                <span className="font-semibold">{roomName}</span>
                <span className="text-gray-neutral-500 text-xs">
                  {stayDetails}
                </span>
                {breakfastIncluded && (
                  <span className="text-gray-neutral-500 text-xs">
                    {breakfastLabel}
                  </span>
                )}
              </div>
              <span className="text-gray-neutral-600 font-medium">
                {roomPrice.toLocaleString()}
              </span>
            </div>
          </div>

          {/* Taxes & Fees Section */}
          <div className="flex flex-col gap-3">
            <div className="flex justify-between items-baseline border-b border-gray-100 pb-1">
              <div className="flex items-center gap-1.5">
                <h3 className="text-sm font-bold tracking-[1.6px] uppercase text-base-brand">
                  {taxesAndFeesHeaderLabel}
                </h3>
                <DynamicIcon
                  name="info"
                  className="w-4 h-4 text-base-brand/70"
                />
              </div>
              <span className="text-sm font-bold text-slate">
                {taxesAndFees.toLocaleString()} {currency}
              </span>
            </div>

            {/* VAT */}
            {vat !== undefined && (
              <div className="flex justify-between text-sm text-base-brand">
                <span>{vatLabel}</span>
                <span className="text-gray-neutral-600 font-medium">
                  {vat.toLocaleString()}
                </span>
              </div>
            )}

            {/* Fees */}
            {fees !== undefined && (
              <div className="flex justify-between text-sm text-base-brand">
                <span>{feesLabel}</span>
                <span className="text-gray-neutral-600 font-medium">
                  {fees.toLocaleString()}
                </span>
              </div>
            )}
          </div>

          {/* Optional Discounts Section */}
          {discountAmount > 0 && (
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-baseline border-b border-gray-100 pb-1 text-red-700">
                <h3 className="text-sm font-bold tracking-[1.6px] uppercase">
                  {discountsAppliedLabel}
                </h3>
                <span className="text-sm font-bold">
                  -{discountAmount.toLocaleString()} {currency}
                </span>
              </div>
            </div>
          )}

          {/* Split Pay Card Box */}
          <div className="bg-base-primary-lower border border-base-highlight-lower rounded p-4 grid grid-cols-2 divide-x divide-base-highlight-lower">
            {/* Pay Today */}
            <div className="flex flex-col gap-1 pr-4">
              <span className="text-xs font-bold text-base-brand uppercase tracking-wider">
                {payTodayHeaderLabel}
              </span>
              <div className="flex flex-col mt-1">
                <span className="text-xs font-medium text-gray-neutral-500 uppercase">
                  {currency}
                </span>
                <span className="text-brand-minor-gold-700 font-bold text-2xl md:text-3xl leading-none my-1">
                  {payToday.toLocaleString()}
                </span>
                <span className="text-xs text-gray-neutral-500">
                  {payTodaySubLabel}
                </span>
              </div>
            </div>

            {/* Pay At Hotel */}
            <div className="flex flex-col gap-1 pl-4">
              <span className="text-xs font-bold text-base-brand uppercase tracking-wider">
                {payAtHotelHeaderLabel}
              </span>
              <div className="flex flex-col mt-1">
                <span className="text-xs font-medium text-gray-neutral-500 uppercase">
                  {currency}
                </span>
                <span className="text-base-brand font-bold text-2xl md:text-3xl leading-none my-1">
                  {payAtHotel.toLocaleString()}
                </span>
                <span className="text-xs text-gray-neutral-500">
                  {payAtHotelSubLabel}
                </span>
              </div>
            </div>
          </div>

          {/* Total Cost Section */}
          <div className="flex justify-between items-center py-2 border-t border-b border-gray-100">
            <div className="flex flex-col">
              <span className="font-semibold text-base-brand text-base">
                {totalCostHeaderLabel}
              </span>
              <span className="text-gray-neutral-500 text-xs">
                {totalCostSubLabel}
              </span>
            </div>
            <span className="text-xl md:text-2xl font-bold text-base-brand">
              {totalCost.toLocaleString()} {currency}
            </span>
          </div>

          {/* Disclaimers Info */}
          <div className="flex gap-2 text-xs text-base-brand/75 leading-relaxed bg-blue-50/20 p-3 rounded">
            <DynamicIcon
              name="info"
              className="w-4 h-4 text-base-brand shrink-0 mt-0.5"
            />
            <p>{disclaimerLabel}</p>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default PriceSummaryModal;
