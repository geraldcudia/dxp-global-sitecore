/* eslint-disable @next/next/no-img-element */
"use client";

import * as React from "react";
import Link from "next/link";
import { DynamicIcon } from "../../../assets/icons/DynamicIcon";
import { cn } from "../../../lib/utils";
import { Typography } from "../Typography/typography";

export type PropertyCardProps = {
  /** Property title/name */
  title: string;
  /** Numerical rating value, e.g. 4.8 */
  rating: number;
  /** Total TripAdvisor reviews count */
  reviewCount: number;
  /** Active stars count (0 to 5) */
  stars?: number;
  /** Physical location string */
  location: string;
  /** An array of image URLs for the image gallery/carousel */
  images: string[];
  /** Price currency code, e.g. "THB" */
  currency: string;
  /** Starting price per night */
  pricePerNight: number;
  /** List of amenity/tag names */
  tags?: string[];
  /** Booking checkout/rates URL */
  bookingUrl?: string;
  /** Label for Rates From block */
  ratesFromLabel?: string;
  /** Label for Per Night */
  perNightLabel?: string;
  /** Label for View Room Rate button */
  bookingLabel?: string;
  /** Layout variant: horizontal (landscape layout, default) or vertical (portrait/stacked layout) */
  variant?: "horizontal" | "vertical";
  /** Custom class names to inject */
  className?: string;
  /** Brand icon object containing domain and path */
  brandIcon?: {
    domain?: string;
    path?: string;
  };
  /** If the property is recommended */
  isRecommended?: boolean;
  /** Interactive callback when card is clicked */
  onClick?: () => void;
};

const getBrandIconUrl = (brandIcon?: { domain?: string; path?: string }) => {
  if (!brandIcon?.path) return null;
  const domain = brandIcon.domain || "";
  const path = brandIcon.path;
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }
  if (!domain) return path;
  const cleanDomain = domain.replace(/^(https?:\/\/)?/, "https://");
  return `${cleanDomain}${path.startsWith("/") ? "" : "/"}${path}`;
};

export function PropertyCard({
  title,
  rating,
  reviewCount,
  stars = 5,
  location,
  images = [],
  currency = "THB",
  pricePerNight,
  tags = [],
  bookingUrl = "#",
  ratesFromLabel = "From",
  perNightLabel = "/ night",
  bookingLabel = "View Room Rate",
  variant = "horizontal",
  className,
  brandIcon,
  isRecommended = true,
  onClick,
}: PropertyCardProps) {
  const [activeImageIndex, setActiveImageIndex] = React.useState(0);
  const [isHovered, setIsHovered] = React.useState(false);

  const hasImages = images.length > 0;
  const showGalleryControls = images.length > 1;

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setActiveImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setActiveImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        "bg-white flex flex-col items-stretch overflow-hidden border border-ui-ghost drop-shadow-[0_2px_2px_rgba(0,0,0,0.04)] hover:shadow-md transition-all duration-300 w-full rounded-none",
        variant === "vertical"
          ? "flex-col md:max-w-[440px]"
          : "flex-col md:flex-row h-auto md:min-h-[427.856px]",
        onClick ? "cursor-pointer" : "",
        className,
      )}
    >
      {/* LEFT PORTION: Image container */}
      <div
        className={cn(
          "relative shrink-0 overflow-hidden bg-gray-50",
          variant === "vertical"
            ? "w-full h-[193px] md:h-[248px] aspect-[343/193] md:aspect-[440/248]"
            : "w-full md:w-[666px] h-auto md:h-[427.856px] aspect-[343/193] md:aspect-auto",
        )}
      >
        {hasImages ? (
          <img
            src={images[activeImageIndex]}
            alt={`${title} view`}
            className="absolute inset-0 size-full object-cover transition-transform duration-700 hover:scale-[1.02]"
            loading="lazy"
          />
        ) : (
          <div className="absolute inset-0 size-full flex items-center justify-center text-gray-400 font-body text-sm select-none">
            No image available
          </div>
        )}

        {/* Bottom dark overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

        {/* Carousel controls bar */}
        <div className="absolute inset-x-0 top-0 bottom-0 flex flex-col justify-start z-10 pointer-events-none p-6">
          {/* Top Brand Logo & Recommendation tags */}
          <div className="w-full flex items-start justify-between">
            {/* White Brand Logo overlay */}
            <div
              className={cn(
                "flex items-center justify-center shrink-0",
                variant === "vertical"
                  ? "h-[50px] md:h-[40px]"
                  : "h-[50px] md:h-[60px]",
              )}
            >
              {getBrandIconUrl(brandIcon) ? (
                <img
                  src={getBrandIconUrl(brandIcon)!}
                  alt="Brand logo"
                  className="h-10 w-auto object-contain brightness-0 invert filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]"
                  loading="lazy"
                />
              ) : null}
            </div>

            {/* Recommended Tag */}
            {isRecommended && (
              <div className="bg-base-information border border-ui-brand-primary-light px-2 py-0.5 rounded-xs shrink-0">
                <span className="font-body font-semibold text-xs md:text-sm text-text-on-light-strong leading-normal tracking-wide whitespace-nowrap select-none">
                  Recommended for you
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Hover arrow controllers (Centered Vertically) */}
        {showGalleryControls && (
          <div
            className={cn(
              "absolute inset-x-0 top-1/2 -translate-y-1/2 flex items-center justify-between z-20 pointer-events-none px-6 transition-opacity duration-300",
              isHovered ? "opacity-100" : "opacity-0",
            )}
          >
            <button
              onClick={handlePrevImage}
              className="size-9 bg-black/40 hover:bg-black/60 text-white flex items-center justify-center cursor-pointer pointer-events-auto border-0 outline-none rounded-none"
              aria-label="Previous image"
            >
              <DynamicIcon
                name="arrow-left"
                className="size-5 text-white"
                aria-hidden
              />
            </button>
            <button
              onClick={handleNextImage}
              className="size-9 bg-black/40 hover:bg-black/60 text-white flex items-center justify-center cursor-pointer pointer-events-auto border-0 outline-none rounded-none"
              aria-label="Next image"
            >
              <DynamicIcon
                name="arrow-right"
                className="size-5 text-white"
                aria-hidden
              />
            </button>
          </div>
        )}
      </div>

      {/* RIGHT PORTION: Content and CTA panels */}
      <div
        className={cn(
          "flex-1 flex flex-col justify-between bg-white self-stretch",
          variant === "vertical" ? "p-4 md:p-6" : "p-6",
        )}
      >
        {/* UPPER PORTION: Title, stars, rating score, and highlight tags */}
        <div
          className={cn(
            "w-full flex flex-col",
            variant === "vertical" ? "gap-4" : "gap-5",
          )}
        >
          <div
            className={cn(
              "w-full flex items-start justify-between",
              variant === "vertical"
                ? "flex-col gap-3"
                : "flex-col md:flex-row gap-4 md:gap-2",
            )}
          >
            {/* Text details stack */}
            <div className="flex-1 flex flex-col gap-3 items-start w-full">
              {/* Main Title Heading */}
              <Typography
                as="h2"
                variant="h4"
                className="text-text-on-light-strong font-heading font-bold"
              >
                {title}
              </Typography>

              {/* Star and Location Row */}
              <div className="flex flex-wrap gap-3 items-center select-none w-full">
                {/* Visual Stars */}
                {stars > 0 && (
                  <div className="flex items-center gap-0.5 h-4 shrink-0">
                    {[...Array(Math.min(5, Math.max(0, stars)))].map((_, i) => (
                      <DynamicIcon
                        key={i}
                        name="star-fill"
                        className="size-[12px] md:size-[14px] text-text-on-light-strong shrink-0"
                        aria-hidden
                      />
                    ))}
                  </div>
                )}

                {/* Vertical Divider */}
                {stars > 0 && <div className="h-4 w-px bg-ui-muted shrink-0" />}

                {/* Location Display */}
                <div className="flex items-center gap-1 shrink-0">
                  <DynamicIcon
                    name="marker-pin-01"
                    className="size-5 text-text-on-light-strong md:size-6 shrink-0"
                    aria-hidden
                  />
                  <span className="font-body font-normal text-sm md:text-base text-text-on-light-strong">
                    {location}
                  </span>
                </div>
              </div>

              {/* Stack TripAdvisor rating here on Mobile OR if vertical variant */}
              {(variant === "vertical" || true) && reviewCount > 0 && (
                <div
                  className={cn(
                    "flex gap-2 items-center select-none",
                    variant === "vertical" ? "flex" : "flex md:hidden",
                  )}
                >
                  <DynamicIcon
                    name="trip-advisory"
                    className="size-6 text-text-on-light-strong shrink-0"
                    aria-hidden
                  />
                  <div className="bg-base-highlight-medium p-1 rounded-[4px] flex items-center justify-center shrink-0">
                    <span className="font-body font-bold text-sm md:text-base text-text-on-light-strong leading-none">
                      {rating.toFixed(1)}/5
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* TripAdvisor Rating Module (Top-Right on desktop horizontal ONLY) */}
            {variant === "horizontal" && reviewCount > 0 && (
              <div className="hidden md:flex gap-2 items-center h-11 shrink-0 select-none">
                <DynamicIcon
                  name="trip-advisory"
                  className="size-6 text-text-on-light-strong md:size-7 shrink-0"
                  aria-hidden
                />
                <div className="bg-base-highlight-medium p-1 rounded-[4px] flex items-center justify-center shrink-0">
                  <span className="font-body font-bold text-sm md:text-base text-text-on-light-strong leading-none">
                    {rating.toFixed(1)}/5
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Highlights tag labels row */}
          {tags.length > 0 && (
            <div className="hidden md:flex flex-wrap gap-2 select-none">
              {tags.map((tag, idx) => (
                <div
                  key={idx}
                  className="bg-ui-brand-primary-2x-light px-2 py-1 rounded-xs shrink-0"
                >
                  <span className="font-body font-medium text-xs md:text-sm text-text-on-light-strong leading-normal whitespace-nowrap">
                    {tag}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* LOWER PORTION: Pricing, currency metadata, and button CTAs */}
        <div
          className={cn(
            "w-full flex items-end gap-6 select-none",
            variant === "vertical"
              ? "justify-end pt-4 mt-4"
              : "justify-end md:justify-between pt-4 md:pt-6 mt-4 md:mt-0",
          )}
        >
          {/* Price stack */}
          <div
            className={cn(
              "flex flex-col gap-0.5",
              variant === "vertical"
                ? "items-end text-right"
                : "items-end md:items-start text-right md:text-left",
            )}
          >
            <span className="font-body font-medium text-sm text-text-on-dark-muted leading-tight">
              {ratesFromLabel}
            </span>
            <div className="flex items-baseline gap-1 relative text-text-on-light-strong">
              <span className="typography-subheading-xl font-bold text-brand-minor-gold-700 leading-none">
                {pricePerNight.toLocaleString()}
              </span>
              <span className="font-body font-medium text-sm text-text-on-dark-muted whitespace-nowrap ml-1">
                {currency} {perNightLabel}
              </span>
            </div>
          </div>

          {/* Booking Button - Shown on Desktop Horizontal only */}
          {variant === "horizontal" && (
            <Link
              href={bookingUrl}
              onClick={(e) => e.stopPropagation()}
              className="hidden md:flex shrink-0 border-0 outline-none"
            >
              <button className="bg-base-brand hover:bg-brand-minor-navy-800 text-white px-5 py-3 transition-colors duration-200 cursor-pointer rounded-md h-12 flex items-center justify-center border-0 outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-base-brand">
                <span className="typography-button-wide-md text-white whitespace-nowrap">
                  {bookingLabel}
                </span>
              </button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export default PropertyCard;
