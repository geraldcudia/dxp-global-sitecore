"use client";

import React from "react";

type CompactMarkerProps = {
  rate: string;
  currencyCode: string;
  isNew?: boolean;
  hotelName?: string;
  onClick?: () => void;
};

export const CompactMarker = React.memo(function CompactMarker({
  rate,
  currencyCode,
  isNew,
  hotelName,
  onClick,
}: CompactMarkerProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`${hotelName ? hotelName + ", " : ""}${currencyCode} ${rate}${isNew ? " - New" : ""}`}
      className="flex flex-col items-center drop-shadow-[0_8px_8px_rgba(0,0,0,0.25)] transition-all duration-200"
    >
      {isNew && (
        <span className="relative z-10 mb-[-8px] rounded bg-brass px-2 py-0.5 text-[14px] font-semibold leading-[20px] text-black">
          New
        </span>
      )}

      <div className="flex flex-col rounded bg-base-brand px-3 py-2 whitespace-nowrap">
        {hotelName && (
          <span className="mb-1 max-w-[160px] truncate text-[20px] font-normal leading-[26px] text-white/80">
            {hotelName}
          </span>
        )}
        <div className="flex items-end gap-1">
          <span className="text-[16px] font-semibold leading-[22px] text-white">
            {rate}
          </span>
          <span className="text-[12px] font-normal leading-[18px] uppercase text-white">
            {currencyCode}
          </span>
        </div>
      </div>

      <div className="h-[10.5px] w-[24px]">
        <div className="mx-auto h-0 w-0 border-l-[12px] border-r-[12px] border-t-[10.5px] border-l-transparent border-r-transparent border-t-base-brand" />
      </div>
    </button>
  );
});
