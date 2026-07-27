"use client";

import React from "react";

export interface BookingSummaryProps {
  /** Name of the hotel/resort */
  hotelName: string;
  /** Image URL of the resort */
  imageUrl: string;
  /** Check-in date, e.g., "Thu 14 Jun" */
  checkInDate: string;
  /** Check-in time, e.g., "03:00 pm" */
  checkInTime?: string;
  /** Check-out date, e.g., "Sun 17 Jun" */
  checkOutDate: string;
  /** Check-out time, e.g., "12:00 pm" */
  checkOutTime?: string;
  /** Stay duration, e.g., "3 Nights" */
  stayDuration: string;
  /** Room type and count, e.g., "Deluxe Pool Villa x 1" */
  roomType: string;
  /** Details of guests and meals, e.g., "2 adults, with breakfast" */
  guestsDetails: string;
  /** Payment conditions, e.g., "Pay now" */
  paymentTerms: string;
  /** Cancellation summary description, e.g., "Free cancellation" */
  cancellationPolicySummary: string;
  /** Optional callback to edit the booking choices */
  onEdit?: () => void;
  
  // Custom Sitecore optional labels
  checkInLabel?: React.ReactNode;
  checkOutLabel?: React.ReactNode;
  roomsLabel?: React.ReactNode;
  paymentTermsLabel?: React.ReactNode;
  editButtonLabel?: React.ReactNode;
}

export const BookingSummary: React.FC<BookingSummaryProps> = ({
  hotelName,
  imageUrl,
  checkInDate,
  checkInTime = "03:00 pm",
  checkOutDate,
  checkOutTime = "12:00 pm",
  stayDuration,
  roomType,
  guestsDetails,
  paymentTerms,
  cancellationPolicySummary,
  onEdit,
  checkInLabel = "Check-In",
  checkOutLabel = "Check-Out",
  roomsLabel = "Rooms",
  paymentTermsLabel = "Payment terms",
  editButtonLabel = "Edit",
}) => {
  return (
    <div className="bg-base-highlight-lower text-text-on-light-strong p-6 md:p-12 w-full h-full flex flex-col justify-start gap-6 font-body">
      {/* Title */}
      <h1 className="font-display text-[40px] md:text-[72px] font-bold uppercase leading-[36px] md:leading-[64px] tracking-[0px] text-text-on-light-strong">
        {hotelName}
      </h1>

      {/* Hero Resort Image */}
      <div className="w-full aspect-[16/9] relative overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageUrl}
          alt={hotelName}
          className="absolute inset-0 w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      {/* Information Grid */}
      <div className="flex flex-col gap-3 w-full">
        {/* Check-In */}
        <div className="flex gap-3 w-full items-start">
          <span className="flex-1 text-sm md:text-base font-medium uppercase tracking-[1.6px] text-text-on-light-strong">
            {checkInLabel}
          </span>
          <div className="flex-1 flex flex-col gap-1">
            <span className="font-bold text-base text-text-on-light-strong">
              {checkInDate}
            </span>
            {checkInTime && (
              <span className="text-sm font-normal text-text-on-light-medium">
                {checkInTime}
              </span>
            )}
          </div>
        </div>

        {/* Check-Out */}
        <div className="flex gap-3 w-full items-start">
          <span className="flex-1 text-sm md:text-base font-medium uppercase tracking-[1.6px] text-text-on-light-strong">
            {checkOutLabel}
          </span>
          <div className="flex-1 flex flex-col gap-1">
            <span className="font-bold text-base text-text-on-light-strong">
              {checkOutDate}
            </span>
            <span className="text-sm font-normal text-text-on-light-medium">
              {checkOutTime ? `${checkOutTime}, ` : ""}{stayDuration}
            </span>
          </div>
        </div>

        {/* Rooms */}
        <div className="flex gap-3 w-full items-start">
          <span className="flex-1 text-sm md:text-base font-medium uppercase tracking-[1.6px] text-text-on-light-strong">
            {roomsLabel}
          </span>
          <div className="flex-1 flex flex-col gap-1">
            <span className="font-bold text-base text-text-on-light-strong">
              {roomType}
            </span>
            <span className="text-sm font-normal text-text-on-light-medium">
              {guestsDetails}
            </span>
          </div>
        </div>

        {/* Payment Terms */}
        <div className="flex gap-3 w-full items-start">
          <span className="flex-1 text-sm md:text-base font-medium uppercase tracking-[1.6px] text-text-on-light-strong">
            {paymentTermsLabel}
          </span>
          <div className="flex-1 flex flex-col gap-1">
            <span className="font-bold text-base text-text-on-light-strong">
              {paymentTerms}
            </span>
            <span className="text-sm font-normal text-text-on-light-medium">
              {cancellationPolicySummary}
            </span>
          </div>
        </div>
      </div>

      {/* Action Trigger */}
      {onEdit && (
        <div className="self-start">
          <button
            onClick={onEdit}
            className="uppercase tracking-[1.4px] text-sm font-medium text-text-on-light-strong underline underline-offset-[6px] decoration-1 hover:opacity-80 transition-opacity cursor-pointer border-0 bg-transparent p-0 outline-none"
          >
            {editButtonLabel}
          </button>
        </div>
      )}
    </div>
  );
};

export default BookingSummary;
