"use client";

import React, { useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import { DynamicIcon } from "../../../assets/icons/DynamicIcon";
import type { MarkerData } from "./maps.types";
import { MarkerImageCarousel } from "./MarkerImageCarousel";

type ExpandedMarkerProps = {
  marker: MarkerData;
  onViewRoomRate?: (markerId: string) => void;
  onOutsideClick?: () => void;
};

export const ExpandedMarker = React.memo(function ExpandedMarker({
  marker,
  onOutsideClick,
}: ExpandedMarkerProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleClickOutside = useCallback(
    (e: MouseEvent | TouchEvent) => {
      if (cardRef.current && !cardRef.current.contains(e.target as Node)) {
        onOutsideClick?.();
      }
    },
    [onOutsideClick],
  );

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, [handleClickOutside]);

  const images = marker.images ?? [];

  return (
    <div
      ref={cardRef}
      onClick={(e) => e.stopPropagation()}
      className="flex flex-col items-center"
    >
      <div className="w-[280px] overflow-hidden rounded-[8px] bg-white shadow-lg">
        {images.length > 0 ? (
          <div className="relative h-[160px]">
            {marker.rating && (
              <span className="absolute right-2 top-2 z-10 rounded bg-lagoon px-2 py-0.5 text-[14px] font-semibold leading-[20px] text-black">
                {marker.rating}/5
              </span>
            )}
            <MarkerImageCarousel images={images} hotelName={marker.hotelName} />
          </div>
        ) : (
          <div className="flex h-[160px] items-center justify-center bg-gray-neutral-100 text-sm text-gray-neutral-500">
            No image available
          </div>
        )}

        {marker.hotelName && (
          <div className="px-4 pt-3">
            <p className="truncate text-[16px] font-semibold leading-[22px] text-text-on-light-strong">
              {marker.hotelName}
            </p>
          </div>
        )}

        <div className="px-4 pb-2 pt-1">
          <span className="text-[14px] font-bold leading-[20px] text-brand-minor-gold-700">
            {marker.rate} {marker.currencyCode}
          </span>
          <span className="text-[12px] font-normal leading-[18px] text-ui-medium">
            {" / night"}
          </span>
        </div>

        <div className="border-t border-ui-ghost px-4 py-2">
          <Link
            href={marker.bookingUrl || "#"}
            onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-1 text-[14px] font-medium text-text-on-light-strong hover:underline outline-none border-0"
          >
            View Room Rate
            <DynamicIcon name="arrow-right" className="size-4" aria-hidden />
          </Link>
        </div>
      </div>

      <div className="h-[10.5px] w-[24px]">
        <div className="mx-auto h-0 w-0 border-l-[12px] border-r-[12px] border-t-[10.5px] border-l-transparent border-r-transparent border-t-white" />
      </div>
    </div>
  );
});
