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
    <div className="flex flex-col items-start gap-stack-xs w-full md:flex-1 select-none">
      {label && (
        <p className="typography-subheading-sm font-semibold uppercase tracking-[1.6px] text-text-on-light-strong leading-none shrink-0">
          {label}
        </p>
      )}
      <div className="flex flex-col gap-stack-xxs items-start text-left">
        {value && (
          <p className="typography-body-md font-bold text-text-on-light-strong leading-normal">
            {value}
          </p>
        )}
        {subtitle && (
          <p className="typography-body-xs font-medium text-text-on-light-subtle leading-normal">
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
    <div className={cn("bg-base-surface rounded-md p-padding-2xl flex w-full flex-col gap-[24px]", className)}>
      <div className="flex gap-stack-md select-none">
        <div className="flex flex-1 flex-col gap-[12px]">
          {sectionLabel && (
            <p className="typography-subheading-md font-semibold uppercase tracking-[2.2px] text-text-on-light-strong leading-none">
              {sectionLabel}
            </p>
          )}

          {hotelName && (
            <h3 className="typography-h3 font-bold text-text-on-light-strong">
              {hotelName}
            </h3>
          )}

          {locationText && (
            <div className="flex gap-inline-md items-center">
              <DynamicIcon
                name="marker-pin-01"
                className="size-6 shrink-0 text-text-on-light-strong"
                aria-hidden
              />
              <p className="typography-body-sm font-semibold underline decoration-solid text-text-on-light-strong leading-none">
                {locationText}
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-[24px] md:flex-row md:gap-[24px]">
        <SummaryColumn item={data?.checkIn} />
        <SummaryColumn item={data?.checkOut} />
        <SummaryColumn item={data?.rooms} />
      </div>

      <div className="flex flex-col items-start gap-0 w-fit select-none">
        <button
          type="button"
          onClick={onModifyBooking}
          className="font-subheading text-sm font-semibold uppercase tracking-[1.4px] text-text-on-light-strong text-center cursor-pointer border-0 bg-transparent p-0 w-fit"
        >
          {modifyBookingLabel}
        </button>
        <div className="h-px w-full bg-base-brand" />
      </div>
    </div>
  );
}
