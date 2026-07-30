"use client";

import React, { useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import type { MarkerData } from "./maps.types";
import { MarkerImageCarousel } from "./MarkerImageCarousel";

type ExpandedMarkerProps = {
  marker: MarkerData;
  onViewRoomRate?: (markerId: string) => void;
  onOutsideClick?: () => void;
  isModal?: boolean;
  perNightLabel?: string;
  viewRoomRateLabel?: string;
  noImageAvailableLabel?: string;
  previousImageLabel?: string;
  nextImageLabel?: string;
};

export const ExpandedMarker = React.memo(function ExpandedMarker({
  marker,
  onViewRoomRate,
  onOutsideClick,
  isModal = false,
  perNightLabel,
  viewRoomRateLabel,
  noImageAvailableLabel,
  previousImageLabel,
  nextImageLabel,
}: ExpandedMarkerProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const ctaTappedRef = useRef(false);

  const handleClickOutside = useCallback(
    (e: MouseEvent | TouchEvent) => {
      if (ctaTappedRef.current) {
        ctaTappedRef.current = false;
        return;
      }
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

  const handleCtaPointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    e.stopPropagation();
    ctaTappedRef.current = true;
    onViewRoomRate?.(marker.id);
  };

  const handleCtaClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    ctaTappedRef.current = true;
    onViewRoomRate?.(marker.id);
  };

  const score = marker.tripadvisorReviewScore ?? marker.rating;
  const formattedScore = score
    ? typeof score === "number"
      ? `${score}/5`
      : score.includes("/5")
        ? score
        : `${score}/5`
    : undefined;

  const priceDisplay = marker.price ?? marker.rate;
  const currencyDisplay = marker.currencyCode ?? marker.currency ?? "";

  return (
    <div
      ref={cardRef}
      onClick={(e) => e.stopPropagation()}
      onMouseDown={(e) => e.stopPropagation()}
      onTouchStart={(e) => e.stopPropagation()}
      onPointerDown={(e) => e.stopPropagation()}
      className="flex flex-col items-center"
    >
      <div className="w-[300px] md:w-[250px] overflow-hidden rounded-md bg-base-surface shadow-xl">
        {/* Card Image Section */}
        <div className="relative p-0 md:p-padding-2xs flex flex-col align-stretch">
          <div className="relative w-full h-[168.75px] md:h-[136.13px] rounded-t-md md:rounded-xs overflow-hidden">
            {formattedScore && (
              <span className="absolute right-2.5 top-2.5 z-10 rounded-xs bg-base-highlight-medium px-2 py-0.5 font-body font-bold text-[16px] leading-[20px] text-text-on-light-strong select-none">
                {formattedScore}
              </span>
            )}
            <MarkerImageCarousel
              images={images}
              hotelName={marker.hotelName}
              noImageAvailableLabel={noImageAvailableLabel}
              previousImageLabel={previousImageLabel}
              nextImageLabel={nextImageLabel}
            />
          </div>
        </div>

        {/* Card Content Area */}
        <div className="flex flex-col gap-stack-md pt-padding-md pb-padding-md px-padding-lg md:pt-padding-xs md:pb-padding-lg md:px-padding-lg">
          {/* Property Title */}
          {marker.hotelName && (
            <div>
              <p className="font-body font-bold text-[16px] leading-[24px] text-text-on-light-strong line-clamp-2">
                {marker.hotelName}
              </p>
            </div>
          )}

          {/* Pricing and Button Row */}
          <div className="flex flex-col gap-stack-md">
            {/* Price Display */}
            <div className="flex items-center gap-inline-xs">
              <span className="font-body font-bold text-[16px] leading-[24px] text-text-on-light-strong">
                {priceDisplay}
              </span>
              {currencyDisplay && (
                <span className="font-body font-medium text-[14px] leading-[20px] text-text-on-light-subtle uppercase">
                  {currencyDisplay}
                </span>
              )}
              <span className="font-body font-medium text-[14px] leading-[20px] text-text-on-light-subtle">
                {perNightLabel && !perNightLabel.trim().startsWith("/") 
                  ? `/ ${perNightLabel.trim()}` 
                  : perNightLabel}
              </span>
            </div>

            {/* CTA Button */}
            <Link
              href={marker.bookingUrl || "#"}
              onPointerDown={handleCtaPointerDown}
              onClick={handleCtaClick}
              className="flex flex-col gap-0.5 text-text-on-light-strong hover:text-text-on-light-medium transition-colors outline-none border-0 group w-fit"
            >
              <span className="typography-button-wide-sm uppercase leading-none">
                {viewRoomRateLabel}
              </span>
              <span className="h-[1px] w-full bg-text-on-light-tag-fg transition-colors group-hover:bg-text-on-light-strong" />
            </Link>
          </div>
        </div>
      </div>

      {/* Downward Popup Speech Bubble Triangle */}
      {!isModal && (
        <div className="h-[10.5px] w-[24px] overflow-hidden">
          <div className="mx-auto h-0 w-0 border-l-[12px] border-r-[12px] border-t-[10.5px] border-l-transparent border-r-transparent border-t-base-surface" />
        </div>
      )}
    </div>
  );
});
