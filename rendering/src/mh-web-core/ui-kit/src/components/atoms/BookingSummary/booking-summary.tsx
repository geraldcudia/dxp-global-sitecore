"use client";

import React from "react";
import { Typography } from "../Typography/typography";
import { Button } from "../Button/button";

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
    <div className="bg-base-highlight-lower text-text-on-light-strong p-padding-2xl md:p-padding-5xl w-full h-full flex flex-col justify-start gap-stack-3xl">
      {/* Title */}
      <Typography
        variant="h3"
        color="on-light-strong"
        className="uppercase"
      >
        {hotelName}
      </Typography>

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
      <div className="flex flex-col gap-stack-lg w-full">
        {/* Check-In */}
        <div className="flex gap-inline-lg w-full items-start">
          <Typography
            variant="sh4"
            color="on-light-strong"
            className="flex-1 uppercase"
          >
            {checkInLabel}
          </Typography>
          <div className="flex-1 flex flex-col gap-stack-xs">
            <Typography
              variant="body-m"
              color="on-light-strong"
              className="font-bold"
            >
              {checkInDate}
            </Typography>
            {checkInTime && (
              <Typography
                variant="body-s"
                color="on-light-medium"
              >
                {checkInTime}
              </Typography>
            )}
          </div>
        </div>

        {/* Check-Out */}
        <div className="flex gap-inline-lg w-full items-start">
          <Typography
            variant="sh4"
            color="on-light-strong"
            className="flex-1 uppercase"
          >
            {checkOutLabel}
          </Typography>
          <div className="flex-1 flex flex-col gap-stack-xs">
            <Typography
              variant="body-m"
              color="on-light-strong"
              className="font-bold"
            >
              {checkOutDate}
            </Typography>
            <Typography
              variant="body-s"
              color="on-light-medium"
            >
              {checkOutTime ? `${checkOutTime}, ` : ""}{stayDuration}
            </Typography>
          </div>
        </div>

        {/* Rooms */}
        <div className="flex gap-inline-lg w-full items-start">
          <Typography
            variant="sh4"
            color="on-light-strong"
            className="flex-1 uppercase"
          >
            {roomsLabel}
          </Typography>
          <div className="flex-1 flex flex-col gap-stack-xs">
            <Typography
              variant="body-m"
              color="on-light-strong"
              className="font-bold"
            >
              {roomType}
            </Typography>
            <Typography
              variant="body-s"
              color="on-light-medium"
            >
              {guestsDetails}
            </Typography>
          </div>
        </div>

        {/* Payment Terms */}
        <div className="flex gap-inline-lg w-full items-start">
          <Typography
            variant="sh4"
            color="on-light-strong"
            className="flex-1 uppercase"
          >
            {paymentTermsLabel}
          </Typography>
          <div className="flex-1 flex flex-col gap-stack-xs">
            <Typography
              variant="body-m"
              color="on-light-strong"
              className="font-bold"
            >
              {paymentTerms}
            </Typography>
            <Typography
              variant="body-s"
              color="on-light-medium"
            >
              {cancellationPolicySummary}
            </Typography>
          </div>
        </div>
      </div>

      {/* Action Trigger */}
      {onEdit && (
        <div className="self-start">
          <Button
            type="tertiary"
            size="S"
            surface="on-light"
            onClick={onEdit}
          >
            {editButtonLabel}
          </Button>
        </div>
      )}
    </div>
  );
};

export default BookingSummary;
