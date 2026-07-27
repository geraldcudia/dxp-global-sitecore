/* eslint-disable @next/next/no-img-element */
"use client";

import * as React from "react";
import Link from "next/link";
import { DynamicIcon } from "../../../assets/icons/DynamicIcon";
import { cn } from "../../../lib/utils";

export type RoomCardsProps = {
  /** Room title/name */
  roomName: string;
  /** Room image URLs for gallery carousel */
  images: string[];
  /** Highlight items with icon name and label (e.g. "king-bed" + "King bed") */
  highlights?: Array<{ icon: string; label: string }>;
  /** Amenity/facility tag labels (e.g. "Kitchenette", "Walk-in wardrobe") */
  facilities?: string[];
  /** Badge text (e.g. "Only 3 rooms left") */
  badge?: string;
  /** Room price amount */
  price: number;
  /** Currency code (e.g. "THB") */
  currency?: string;
  /** Duration description (e.g. "for 3 nights") */
  duration?: string;
  /** "From" label text */
  fromLabel?: string;
  /** "View room details" link label */
  viewDetailsLabel?: string;
  /** "Show all rates" button label */
  showAllRatesLabel?: string;
  /** View room details link URL */
  viewDetailsUrl?: string;
  /** Show all rates button URL */
  showAllRatesUrl?: string;
  /** Callback when "View room details" is clicked, for triggering Room Detail modal */
  onViewDetails?: () => void;
  /** Callback when "Show all rates" is clicked, for triggering Room Rate overlay */
  onShowAllRates?: () => void;
  /** Brand identifier for logo overlay */
  brandId?: string;
  /** "No image available" empty state text */
  noImageLabel?: string;
  /** Aria-label for previous image button */
  prevImageAriaLabel?: string;
  /** Aria-label for next image button */
  nextImageAriaLabel?: string;
  /** Aria-label for view gallery button */
  viewGalleryAriaLabel?: string;
  /** Aria-label for 360 view button */
  view360AriaLabel?: string;
  /** Custom class names */
  className?: string;
};

const BrandLogoOverlay: React.FC<{ brandId?: string }> = ({ brandId }) => {
  const normalizedId = brandId?.toLowerCase() || "";

  switch (normalizedId) {
    case "anantara":
      return (
        <div className="flex flex-col items-center justify-center text-white select-none pointer-events-none drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]">
          <DynamicIcon name="anantara-logo" className="size-7 text-white" />
          <span className="text-[9px] uppercase tracking-[1.5px] font-bold mt-0.5">
            ANANTARA
          </span>
        </div>
      );
    case "elewana":
      return (
        <div className="text-white italic font-serif text-base font-semibold tracking-wider text-center select-none pointer-events-none drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]">
          elewana
          <div className="text-[6px] uppercase tracking-[0.5px] font-sans font-bold -mt-1">
            collection
          </div>
        </div>
      );
    case "tivoli":
      return (
        <div className="text-white font-serif text-lg font-bold tracking-[1.5px] text-center uppercase select-none pointer-events-none drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]">
          TIVOLI
          <div className="text-[5px] tracking-[0.5px] font-sans font-normal -mt-1.5">
            HOTELS & RESORTS
          </div>
        </div>
      );
    case "nh-collection":
    case "nhcollection":
      return (
        <div className="text-white font-sans text-[9px] font-bold tracking-[1px] text-center uppercase select-none pointer-events-none drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]">
          nH COLLECTION
          <div className="text-[5px] tracking-[0.5px] font-normal -mt-0.5">
            HOTELS & RESORTS
          </div>
        </div>
      );
    case "avani":
      return (
        <div className="text-white font-sans text-sm font-bold tracking-[3px] text-center uppercase select-none pointer-events-none drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]">
          AVANI
        </div>
      );
    case "oaks":
      return (
        <div className="text-white font-sans text-sm font-medium tracking-[3px] text-center uppercase select-none pointer-events-none drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]">
          OAKS
        </div>
      );
    case "minor-reserve":
    case "minorreserve":
      return (
        <div className="text-white font-serif text-[7px] font-bold tracking-[2px] text-center uppercase leading-tight select-none pointer-events-none drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]">
          MINOR
          <br />
          RESERVE
        </div>
      );
    default:
      return null;
  }
};

export const RoomCards = React.memo(function RoomCards({
  roomName,
  images = [],
  highlights = [],
  facilities = [],
  badge,
  price,
  currency = "THB",
  duration,
  fromLabel = "From",
  viewDetailsLabel = "View room details",
  showAllRatesLabel = "Show all rates",
  viewDetailsUrl = "#",
  showAllRatesUrl = "#",
  onViewDetails,
  onShowAllRates,
  brandId,
  noImageLabel = "No image available",
  prevImageAriaLabel = "Previous image",
  nextImageAriaLabel = "Next image",
  viewGalleryAriaLabel = "View gallery",
  view360AriaLabel = "360 view",
  className,
}: RoomCardsProps) {
  const [activeImageIndex, setActiveImageIndex] = React.useState(0);
  const [isHovered, setIsHovered] = React.useState(false);

  const validImages = (images || []).filter((img) => typeof img === "string" && img.trim().length > 0);
  const hasImages = validImages.length > 0;
  const showGalleryControls = validImages.length > 1;

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setActiveImageIndex((prev) => (prev === 0 ? validImages.length - 1 : prev - 1));
  };

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setActiveImageIndex((prev) => (prev === validImages.length - 1 ? 0 : prev + 1));
  };

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        "bg-white flex flex-col md:flex-row items-stretch w-full border border-ui-ghost drop-shadow-[0_2px_2px_rgba(0,0,0,0.04)]",
        className,
      )}
    >
      {/* Image gallery section */}
      <div className="relative w-full md:w-[553px] shrink-0 overflow-hidden bg-gray-50 aspect-[343/229] md:aspect-auto md:min-h-[355px]">
        {hasImages ? (
          <img
            src={validImages[activeImageIndex]}
            alt={`${roomName} view`}
            className="absolute inset-0 size-full object-cover transition-transform duration-700 hover:scale-[1.02]"
            loading="lazy"
          />
        ) : (
          <div className="absolute inset-0 size-full flex items-center justify-center text-gray-400 font-body text-sm select-none">
            {noImageLabel}
          </div>
        )}

        {/* Bottom gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

        {/* Overlay controls */}
        <div className="absolute inset-0 flex flex-col justify-between p-4 md:p-6">
          {/* Top: brand logo area */}
          <div className="flex items-start justify-between">
            <div className="flex items-center justify-center h-[40px]">
              <BrandLogoOverlay brandId={brandId} />
            </div>
          </div>

          {/* Center: navigation arrows */}
          {showGalleryControls && (
            <div
              className={cn(
                "flex items-center justify-between transition-opacity duration-300",
                isHovered ? "opacity-100" : "opacity-0",
              )}
            >
              <button
                onClick={handlePrevImage}
                className="size-9 bg-[rgba(23,23,23,0.5)] flex items-center justify-center cursor-pointer border-0 outline-none"
                aria-label={prevImageAriaLabel}
              >
                <DynamicIcon
                  name="arrow-left"
                  className="size-5 text-white"
                  aria-hidden
                />
              </button>
              <button
                onClick={handleNextImage}
                className="size-9 bg-[rgba(23,23,23,0.5)] flex items-center justify-center cursor-pointer border-0 outline-none"
                aria-label={nextImageAriaLabel}
              >
                <DynamicIcon
                  name="arrow-right"
                  className="size-5 text-white"
                  aria-hidden
                />
              </button>
            </div>
          )}

          {/* Bottom: media controls + page indicator */}
          <div className="flex items-end justify-between">
            <div className="flex gap-2">
              <button
                className="bg-black/60 p-2 cursor-pointer border-0 outline-none"
                aria-label={viewGalleryAriaLabel}
              >
                <DynamicIcon
                  name="gallery"
                  className="size-6 text-white"
                  aria-hidden
                />
              </button>
              <button
                className="bg-black/60 p-2 cursor-pointer border-0 outline-none"
                aria-label={view360AriaLabel}
              >
                <DynamicIcon
                  name="view-360"
                  className="size-6 text-white"
                  aria-hidden
                />
              </button>
            </div>
            {showGalleryControls && (
              <div className="backdrop-blur-[6px] bg-black/50 px-3 py-1 rounded-full select-none">
                <span className="font-body font-medium text-sm text-white whitespace-nowrap">
                  {activeImageIndex + 1}/{images.length}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Content section */}
      <div className="flex flex-1 flex-col justify-between px-4 md:pl-6 md:pr-0 py-4 md:py-4 min-w-px">
        {/* Info column */}
        <div className="flex flex-col gap-4 md:gap-5 w-full">
          {/* Header block: title + badge */}
          <div className="flex gap-4 md:gap-6 w-full">
            <div className="flex-1 flex flex-col gap-2 md:gap-3 justify-center min-w-px">
              {/* Room name — own row on mobile (no badge beside it on mobile) */}
              <h3 className="font-display font-bold text-text-on-light-strong text-[28px] md:text-[54px] leading-[32px] md:leading-[48px] tracking-normal">
                {roomName}
              </h3>

              {/* Highlight sets — smaller on mobile */}
              {highlights.length > 0 && (
                <div className="flex flex-wrap gap-2 md:gap-4 items-center">
                  {highlights.map((item, idx) => (
                    <div key={idx} className="flex gap-1 items-center">
                      <DynamicIcon
                        name={item.icon}
                        className="size-4 md:size-6 text-text-on-light-strong"
                        fallback={<DynamicIcon name="info" className="size-4 md:size-6 text-text-on-light-strong" aria-hidden />}
                        aria-hidden
                      />
                      <span className="font-body font-normal text-xs md:text-base text-text-on-light-strong whitespace-nowrap">
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Badge tag — below highlights on mobile, beside room name on desktop */}
              {badge && (
                <div className="flex md:hidden">
                  <div className="bg-base-highlight-lower px-2 py-0.5 rounded-[4px] h-fit flex items-center justify-center">
                    <span className="font-body font-semibold text-[12px] text-black text-center whitespace-nowrap leading-[20px]">
                      {badge}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Badge tag — desktop only (beside room name) */}
            {badge && (
              <div className="hidden md:flex bg-base-highlight-lower px-2 py-0.5 mr-2 rounded-[4px] shrink-0 h-fit items-center justify-center">
                <span className="font-body font-semibold text-sm text-black text-center whitespace-nowrap leading-[20px]">
                  {badge}
                </span>
              </div>
            )}
          </div>

          {/* Facilities tags */}
          {facilities.length > 0 && (
            <div className="flex flex-wrap gap-2 items-center">
              {facilities.map((facility, idx) => (
                <div
                  key={idx}
                  className="bg-ui-brand-primary-2x-light px-2 py-1 rounded-[4px] shrink-0"
                >
                  <span className="font-body font-medium text-[12px] md:text-sm text-brand-minor-navy-600 whitespace-nowrap leading-[20px]">
                    {facility}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* View room details link */}
          {onViewDetails ? (
            <button
              onClick={onViewDetails}
              className="w-fit group text-left bg-transparent border-0 outline-none p-0 cursor-pointer"
            >
              <span className="font-body font-medium text-[13px] md:text-sm text-text-on-light-strong tracking-[1.4px] uppercase leading-[20px]">
                {viewDetailsLabel}
              </span>
              <div className="h-px bg-base-brand w-full scale-x-100 group-hover:scale-x-0 transition-transform duration-300 origin-left" />
            </button>
          ) : (
            <Link href={viewDetailsUrl} className="w-fit group">
              <span className="font-body font-medium text-[13px] md:text-sm text-text-on-light-strong tracking-[1.4px] uppercase cursor-pointer leading-[20px]">
                {viewDetailsLabel}
              </span>
              <div className="h-px bg-base-brand w-full scale-x-100 group-hover:scale-x-0 transition-transform duration-300 origin-left" />
            </Link>
          )}
        </div>

        {/* Pricing row */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between w-full mt-4 md:mt-0 pt-4 md:pt-0">
          <div className="flex flex-col gap-0.5 justify-center items-end md:items-start">
            <span className="font-body font-medium text-sm text-ui-medium leading-[20px]">
              {fromLabel}
            </span>
            <div className="flex flex-wrap gap-1 items-baseline md:justify-start justify-end">
              <span className="font-body font-bold text-[24px] md:text-[30px] leading-[32px] md:leading-[42px] text-brand-minor-gold-700">
                {price.toLocaleString()}
              </span>
              <span className="font-body font-medium text-sm text-ui-medium leading-[20px]">
                {currency}
              </span>
              {duration && (
                <span className="font-body font-medium text-sm text-ui-medium leading-[20px]">
                  {duration}
                </span>
              )}
            </div>
          </div>

          {/* Show all rates CTA */}
          {onShowAllRates ? (
            <button
              onClick={onShowAllRates}
              className="w-full md:w-auto md:shrink-0 cursor-pointer h-12 px-5 md:mr-2 border border-base-brand bg-transparent text-text-on-light-strong font-body font-medium text-[14px] md:text-base tracking-[1.6px] uppercase cursor-pointer transition-colors duration-200 hover:bg-base-brand hover:text-white flex items-center justify-center outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-base-brand"
            >
              {showAllRatesLabel}
            </button>
          ) : (
            <Link href={showAllRatesUrl} className="w-full md:w-auto md:shrink-0">
              <button className="h-12 cursor-pointer px-5 w-full md:w-auto border border-base-brand bg-transparent text-text-on-light-strong font-body font-medium text-[14px] md:text-base tracking-[1.6px] uppercase cursor-pointer transition-colors duration-200 hover:bg-base-brand hover:text-white flex items-center justify-center outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-base-brand">
                {showAllRatesLabel}
              </button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
});

export default RoomCards;
