"use client";

import React from "react";

type CompactMarkerProps = {
  rate: string;
  currencyCode: string;
  isNew?: boolean;
  hotelName?: string;
  isSelected?: boolean;
  newLabel?: string;
};

export const CompactMarker = React.memo(function CompactMarker({
  rate,
  currencyCode,
  isNew,
  hotelName,
  isSelected = false,
  newLabel,
}: CompactMarkerProps) {
  const bgClass = isSelected ? "bg-base-marker-active" : "bg-base-brand";
  const borderClass = isSelected
    ? "border-t-base-marker-active"
    : "border-t-base-brand";

  return (
    <button
      type="button"
      aria-label={`${hotelName ? hotelName + ", " : ""}${currencyCode} ${rate}${isNew ? ` - ${newLabel}` : ""}`}
      className="flex flex-col items-center drop-shadow-[0_8px_16px_rgba(0,0,0,0.25)] transition-all duration-200 cursor-pointer outline-none border-none"
    >
      {isNew && (
        <span className="relative z-10 mb-[-8px] rounded-xs bg-base-marker-new px-2 py-0.5 typography-body-sm font-semibold text-black select-none">
          {newLabel}
        </span>
      )}

      <div
        className={`flex items-end gap-inline-xs rounded-xs p-padding-xs whitespace-nowrap text-text-on-dark-strong transition-colors duration-200 ${bgClass}`}
      >
        <span className="typography-body-sm font-semibold leading-none">
          {rate}
        </span>
        <span className="typography-caption uppercase font-normal">
          {currencyCode}
        </span>
      </div>

      <div className="h-[10.5px] w-[24px] overflow-hidden">
        <div
          className={`mx-auto h-0 w-0 border-l-[12px] border-r-[12px] border-t-[10.5px] border-l-transparent border-r-transparent transition-colors duration-200 ${borderClass}`}
        />
      </div>
    </button>
  );
});
