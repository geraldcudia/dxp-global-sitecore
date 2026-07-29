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
        <div className="flex flex-col items-center justify-center text-text-on-dark-strong select-none pointer-events-none drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]">
          <DynamicIcon
            name="anantara-logo"
            className="size-7 text-text-on-dark-strong"
          />
          <span className="text-[9px] uppercase tracking-[1.5px] font-bold mt-spacing-stack-xxs text-text-on-dark-strong">
            ANANTARA
          </span>
        </div>
      );
    case "elewana":
      return (
        <div className="text-text-on-dark-strong italic font-serif text-base font-semibold tracking-wider text-center select-none pointer-events-none drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]">
          elewana
          <div className="text-[6px] uppercase tracking-[0.5px] font-sans font-bold -mt-spacing-stack-xxs">
            collection
          </div>
        </div>
      );
    case "tivoli":
      return (
        <div className="text-text-on-dark-strong font-serif text-lg font-bold tracking-[1.5px] text-center uppercase select-none pointer-events-none drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]">
          TIVOLI
          <div className="text-[5px] tracking-[0.5px] font-sans font-normal -mt-spacing-stack-xs text-text-on-dark-strong">
            HOTELS & RESORTS
          </div>
        </div>
      );
    case "nh-collection":
    case "nhcollection":
      return (
        <div className="text-text-on-dark-strong font-sans text-[9px] font-bold tracking-[1px] text-center uppercase select-none pointer-events-none drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]">
          nH COLLECTION
          <div className="text-[5px] tracking-[0.5px] font-normal -mt-spacing-stack-xxs">
            HOTELS & RESORTS
          </div>
        </div>
      );
    case "avani":
      return (
        <div className="text-text-on-dark-strong font-sans text-sm font-bold tracking-[3px] text-center uppercase select-none pointer-events-none drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]">
          AVANI
        </div>
      );
    case "oaks":
      return (
        <div className="text-text-on-dark-strong font-sans text-sm font-medium tracking-[3px] text-center uppercase select-none pointer-events-none drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]">
          OAKS
        </div>
      );
    case "minor-reserve":
    case "minorreserve":
      return (
        <div className="text-text-on-dark-strong font-serif text-[7px] font-bold tracking-[2px] text-center uppercase leading-tight select-none pointer-events-none drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]">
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

  const validImages = (images || []).filter(
    (img) => typeof img === "string" && img.trim().length > 0,
  );
  const hasImages = validImages.length > 0;
  const showGalleryControls = validImages.length > 1;

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setActiveImageIndex((prev) =>
      prev === 0 ? validImages.length - 1 : prev - 1,
    );
  };

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setActiveImageIndex((prev) =>
      prev === validImages.length - 1 ? 0 : prev + 1,
    );
  };

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        "bg-base-secondary-lower flex flex-col md:flex-row items-stretch w-full overflow-hidden",
        className,
      )}
    >
      {/* Image gallery section */}
      <div className="relative w-full md:w-[553px] shrink-0 overflow-hidden bg-base-secondary-lower aspect-[343/229] md:aspect-auto md:min-h-[355px] md:self-stretch">
        {hasImages ? (
          <img
            src={validImages[activeImageIndex]}
            alt={`${roomName} view`}
            className="absolute inset-0 size-full object-cover transition-transform duration-700 hover:scale-[1.02]"
            loading="lazy"
          />
        ) : (
          <div className="absolute inset-0 size-full flex items-center justify-center text-text-on-light-subtle typography-body-sm select-none">
            {noImageLabel}
          </div>
        )}

        {/* Bottom gradient overlay */}
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-base-scrim-medium via-transparent to-transparent pointer-events-none" />

        {/* Overlay controls */}
        <div className="absolute inset-0 flex flex-col justify-between p-padding-lg md:p-padding-xl z-10">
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
                className="size-9 bg-base-scrim-light hover:bg-base-scrim-medium text-text-on-dark-strong flex items-center justify-center cursor-pointer border-0 outline-none"
                aria-label={prevImageAriaLabel}
              >
                <DynamicIcon
                  name="arrow-left"
                  className="size-5 text-text-on-dark-strong"
                  aria-hidden
                />
              </button>
              <button
                onClick={handleNextImage}
                className="size-9 bg-base-scrim-light hover:bg-base-scrim-medium text-text-on-dark-strong flex items-center justify-center cursor-pointer border-0 outline-none"
                aria-label={nextImageAriaLabel}
              >
                <DynamicIcon
                  name="arrow-right"
                  className="size-5 text-text-on-dark-strong"
                  aria-hidden
                />
              </button>
            </div>
          )}

          {/* Bottom: media controls + page indicator */}
          <div className="flex items-end justify-between select-none">
            <div className="flex gap-inline-md">
              <button
                className="bg-base-scrim-medium hover:bg-base-scrim-dark p-padding-xs cursor-pointer border-0 outline-none"
                aria-label={viewGalleryAriaLabel}
              >
                <DynamicIcon
                  name="gallery"
                  className="size-6 text-text-on-dark-strong"
                  aria-hidden
                />
              </button>
              <button
                className="bg-base-scrim-medium hover:bg-base-scrim-dark p-padding-xs cursor-pointer border-0 outline-none"
                aria-label={view360AriaLabel}
              >
                <DynamicIcon
                  name="view-360"
                  className="size-6 text-text-on-dark-strong"
                  aria-hidden
                />
              </button>
            </div>
            {showGalleryControls && (
              <div className="backdrop-blur-[6px] bg-base-scrim-light px-padding-md py-padding-3xs rounded-full">
                <span className="typography-body-sm font-medium text-text-on-dark-strong whitespace-nowrap">
                  {activeImageIndex + 1}/{validImages.length}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Content section */}
      <div className="flex flex-1 flex-col justify-between p-padding-lg md:p-padding-2xl min-w-px">
        {/* Info column */}
        <div className="flex flex-col gap-stack-2xl w-full">
          {/* Header block: title + badge */}
          <div className="flex gap-inline-xl md:gap-inline-3xl w-full justify-between items-start">
            <div className="flex-1 flex flex-col gap-stack-lg justify-center min-w-px">
              {/* Room name — own row on mobile (no badge beside it on mobile) */}
              <h3 className="typography-h4 text-text-on-light-strong font-heading font-bold">
                {roomName}
              </h3>

              {/* Highlight sets — smaller on mobile */}
              {highlights.length > 0 && (
                <div className="flex flex-wrap gap-inline-md md:gap-inline-xl items-center">
                  {highlights.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex gap-inline-xs items-center select-none"
                    >
                      <DynamicIcon
                        name={item.icon}
                        className="size-4 md:size-6 text-text-on-light-strong"
                        fallback={
                          <DynamicIcon
                            name="info"
                            className="size-4 md:size-6 text-text-on-light-strong"
                            aria-hidden
                          />
                        }
                        aria-hidden
                      />
                      <span className="typography-body-xs md:typography-body-sm text-text-on-light-strong whitespace-nowrap">
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Badge tag — below highlights on mobile, beside room name on desktop */}
              {badge && (
                <div className="flex md:hidden select-none">
                  <div className="bg-badge-gold-bg px-padding-xs py-padding-3xs rounded-xs h-fit flex items-center justify-center">
                    <span className="font-subheading font-semibold text-[14px] leading-[20px] text-black text-center whitespace-nowrap">
                      {badge}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Badge tag — desktop only (beside room name) */}
            {badge && (
              <div className="hidden md:flex bg-badge-gold-bg px-padding-xs py-padding-3xs rounded-xs shrink-0 h-fit items-center justify-center select-none">
                <span className="font-subheading font-semibold text-[14px] leading-[20px] text-black text-center whitespace-nowrap">
                  {badge}
                </span>
              </div>
            )}
          </div>

          {/* Facilities tags */}
          {facilities.length > 0 && (
            <div className="flex flex-wrap gap-inline-md items-center select-none">
              {facilities.map((facility, idx) => (
                <div
                  key={idx}
                  className="bg-ui-brand-primary-2x-light px-padding-xs py-padding-3xs rounded-xs shrink-0"
                >
                  <span className="typography-body-xs font-medium text-text-on-light-strong whitespace-nowrap">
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
              className="w-fit group text-left bg-transparent border-0 outline-none p-0 cursor-pointer flex flex-col items-start gap-y-0.5"
            >
              <span className="typography-subheading-sm text-text-on-light-strong uppercase leading-none font-semibold tracking-wide">
                {viewDetailsLabel}
              </span>
              <div className="h-px bg-base-brand w-full" />
            </button>
          ) : (
            <Link
              href={viewDetailsUrl}
              className="w-fit group flex flex-col items-start gap-y-0.5"
            >
              <span className="typography-subheading-sm text-text-on-light-strong uppercase cursor-pointer leading-none font-semibold tracking-wide">
                {viewDetailsLabel}
              </span>
              <div className="h-px bg-base-brand w-full" />
            </Link>
          )}
        </div>

        {/* Pricing row */}
        <div className="flex flex-col gap-stack-lg md:flex-row md:items-end md:justify-between w-full mt-spacing-stack-md pt-padding-lg">
          <div className="flex flex-col gap-stack-xxs justify-center items-end md:items-start select-none text-right md:text-left">
            <span className="typography-body-sm text-text-on-light-subtle leading-none">
              {fromLabel}
            </span>
            <div className="flex flex-wrap gap-inline-xs items-baseline justify-end md:justify-start text-text-on-light-strong text-right md:text-left">
              <span className="font-subheading font-bold text-[22px] leading-[36px] text-text-on-light-accent">
                {price.toLocaleString()}
              </span>
              <span className="typography-body-xs font-medium text-text-on-light-subtle leading-none ml-inline-xs whitespace-nowrap">
                {currency}
              </span>
              {duration && (
                <span className="typography-body-xs font-medium text-text-on-light-subtle leading-none whitespace-nowrap ml-inline-xs">
                  {duration}
                </span>
              )}
            </div>
          </div>

          {/* Show all rates CTA */}
          {onShowAllRates ? (
            <button
              onClick={onShowAllRates}
              className="w-full md:w-auto md:shrink-0 border border-action-on-light-secondary-ol-enabled bg-transparent text-action-on-light-secondary-fg-enabled hover:bg-action-on-light-secondary-bg-hover hover:text-action-on-light-secondary-fg-hover transition-colors duration-200 cursor-pointer rounded-md h-12 px-padding-xl flex items-center justify-center font-subheading font-medium typography-button-wide-md focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-action-ol-focus outline-none uppercase"
            >
              {showAllRatesLabel}
            </button>
          ) : (
            <Link
              href={showAllRatesUrl}
              className="w-full md:w-auto md:shrink-0 border-0 outline-none"
            >
              <button className="w-full md:w-auto md:shrink-0 border border-action-on-light-secondary-ol-enabled bg-transparent text-action-on-light-secondary-fg-enabled hover:bg-action-on-light-secondary-bg-hover hover:text-action-on-light-secondary-fg-hover transition-colors duration-200 cursor-pointer rounded-md h-12 px-padding-xl flex items-center justify-center font-subheading font-medium typography-button-wide-md focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-action-ol-focus outline-none uppercase">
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
