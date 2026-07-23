"use client";

import React from "react";
import { cn } from "../../../lib/utils";
import { DynamicIcon } from "../../../assets/icons/DynamicIcon";
import type {
  BookingConfirmationSummaryProps,
  FieldLike,
  SummaryItem,
} from "./BookingConfirmationSummary.types";

function resolveValue(value: FieldLike<string> | undefined): string {
  const raw = typeof value === "string" ? value : value?.value;
  return typeof raw === "string" ? raw.trim() : "";
}

function SummaryColumn({ item }: { item?: SummaryItem }) {
  const label = resolveValue(item?.label);
  const value = resolveValue(item?.value);
  const subtitle = resolveValue(item?.subtitle);

  if (!label && !value) return null;

  return (
    <div className="flex flex-row md:flex-col items-start md:gap-2 gap-6 w-full md:flex-1">
      {label && (
        <p className="font-body text-md font-medium uppercase tracking-[1.6px] text-primary leading-6 shrink-0 w-28 md:w-auto">
          {label}
        </p>
      )}
      <div className="flex flex-col gap-1 items-start text-left">
        {value && (
          <p className="font-body text-md font-bold text-primary leading-6">
            {value}
          </p>
        )}
        {subtitle && (
          <p className="font-body text-sm text-brand-700 leading-5">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}

export function BookingConfirmationSummary({
  fields,
  data,
  onModifyBooking,
  className,
}: BookingConfirmationSummaryProps) {
  const sectionLabel = resolveValue(fields?.sectionLabel);
  const hotelName = resolveValue(fields?.hotelName);
  const locationText = resolveValue(fields?.locationLabel) || data?.location;
  const modifyBookingLabel = resolveValue(fields?.modifyBookingLabel);

  if (!sectionLabel && !hotelName) {
    return null;
  }

  return (
    <div className={cn("flex w-full flex-col gap-6 py-6 md:py-10", className)}>
      <div className="flex gap-3">
        <div className="flex flex-1 flex-col gap-3">
          {sectionLabel && (
            <p className="font-body text-lg font-medium uppercase tracking-[2.2px] text-primary leading-[30px]">
              {sectionLabel}
            </p>
          )}

          {hotelName && (
            <h3 className="font-display text-display-md font-bold text-primary leading-[64px]">
              {hotelName}
            </h3>
          )}

          {locationText && (
            <div className="flex gap-2 items-start">
              <DynamicIcon
                name="marker-pin-01"
                className="size-6 shrink-0 text-primary"
                aria-hidden
              />
              <p className="font-body text-md underline decoration-solid text-primary leading-6">
                {locationText}
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-6 md:flex-row md:gap-3">
        <SummaryColumn item={data?.checkIn} />
        <SummaryColumn item={data?.checkOut} />
        <SummaryColumn item={data?.rooms} />
      </div>

      <div className="flex flex-col items-start gap-0 w-fit">
        <button
          type="button"
          onClick={onModifyBooking}
          className="font-body text-sm font-medium uppercase tracking-[1.4px] text-primary text-center cursor-pointer border-0 bg-transparent p-0 w-fit"
        >
          {modifyBookingLabel}
        </button>
        <div className="h-px w-full bg-primary" />
      </div>
    </div>
  );
}
