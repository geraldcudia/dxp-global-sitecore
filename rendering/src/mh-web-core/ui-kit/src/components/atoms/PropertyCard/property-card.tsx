/* eslint-disable @next/next/no-img-element */
"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { DynamicIcon } from "../../../assets/icons/DynamicIcon";
import { cn } from "../../../lib/utils";
import { Typography } from "../Typography/typography";

export type PropertyImage = {
  url: string;
  alt?: string;
};

export type PropertyCardProps = {
  /** Property title/name */
  title: string;
  /** Numerical rating value, e.g. 4.8 */
  rating: number;
  /** Active stars count (0 to 5) */
  stars?: number;
  /** Total TripAdvisor reviews */
  reviewCount?: number;
  /** Physical location string */
  location: string;
  /** An array of image objects or URLs for the image gallery/carousel */
  images: Array<string | PropertyImage>;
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
  /** Label for Recommended tag */
  recommendedLabel?: string;
  /** Label when no image is available */
  noImageLabel?: string;
  /** Accessibility label for previous image button */
  prevImageLabel?: string;
  /** Accessibility label for next image button */
  nextImageLabel?: string;
  /** Alt text for brand logo */
  brandLogoAlt?: string;
  /** Layout variant: horizontal (landscape layout, default) or vertical (portrait/stacked layout) */
  variant?: "horizontal" | "vertical";
  /** Custom class names to inject */
  className?: string;
  /** Property brand object containing name and logo url */
  propertyBrand?: {
    name: string;
    logo?: {
      url: string;
      altText?: string;
    };
  };
  /** If the property is recommended */
  isRecommended?: boolean;
  /** Interactive callback when card is clicked */
  onClick?: () => void;
};

export function PropertyCard({
  title,
  rating,
  stars = 0,
  location,
  images = [],
  currency,
  pricePerNight,
  tags = [],
  bookingUrl = "#",
  ratesFromLabel = "From",
  perNightLabel = "/ night",
  bookingLabel = "View Room Rate",
  recommendedLabel = "Recommended for you",
  noImageLabel = "No image available",
  prevImageLabel = "Previous image",
  nextImageLabel = "Next image",
  brandLogoAlt = "Brand logo",
  variant = "horizontal",
  className,
  propertyBrand,
  isRecommended = false,
  onClick,
}: PropertyCardProps) {
  const router = useRouter();
  const [activeImageIndex, setActiveImageIndex] = React.useState(0);
  const [isHovered, setIsHovered] = React.useState(false);

  const normalizedImages = React.useMemo(() => {
    return images.map((img) => {
      if (typeof img === "string") {
        return { url: img, alt: `${title} view` };
      }
      return { url: img.url, alt: img.alt || `${title} view` };
    });
  }, [images, title]);

  const hasImages = normalizedImages.length > 0;
  const showGalleryControls = normalizedImages.length > 1;

  const formattedPerNightLabel = perNightLabel && !perNightLabel.trim().startsWith("/")
    ? `/ ${perNightLabel.trim()}`
    : perNightLabel;

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setActiveImageIndex((prev) => (prev === 0 ? normalizedImages.length - 1 : prev - 1));
  };

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setActiveImageIndex((prev) => (prev === normalizedImages.length - 1 ? 0 : prev + 1));
  };

  const handleCardClick = (e: React.MouseEvent) => {
    if (onClick) {
      onClick();
      return;
    }

    if (
      typeof window !== "undefined" &&
      window.innerWidth < 768 &&
      bookingUrl &&
      bookingUrl !== "#"
    ) {
      e.preventDefault();
      if (
        bookingUrl.startsWith("http://") ||
        bookingUrl.startsWith("https://")
      ) {
        window.location.href = bookingUrl;
      } else {
        router.push(bookingUrl);
      }
    }
  };

  return (
    <div
      onClick={handleCardClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        "w-full flex flex-col overflow-hidden transition-all duration-300",
        variant === "horizontal"
          ? "md:flex-row md:bg-transparent md:rounded-none md:shadow-none md:gap-inline-lg md:hover:shadow-none"
          : "md:max-w-[440px] md:w-[440px]",
        // Base stacked/mobile card styles
        "bg-base-sunken rounded-md shadow-[0_4px_8px_rgba(0,0,0,0.1)] hover:shadow-[0_8px_16px_rgba(0,0,0,0.15)]",
        onClick || (bookingUrl && bookingUrl !== "#") ? "cursor-pointer" : "",
        className,
      )}
    >
      {/* LEFT PORTION: Image container */}
      <div
        className={cn(
          "relative shrink-0 overflow-hidden bg-base-secondary-lower",
          variant === "horizontal"
            ? "w-full h-[193px] md:w-[553px] md:h-[355px] aspect-[343/193] md:aspect-auto"
            : "w-full h-[193px] md:h-[248px] aspect-[343/193]",
        )}
      >
        {hasImages ? (
          <img
            src={normalizedImages[activeImageIndex]?.url}
            alt={normalizedImages[activeImageIndex]?.alt || `${title} view`}
            className="absolute inset-0 size-full object-cover transition-transform duration-700 hover:scale-[1.02]"
            loading="lazy"
          />
        ) : (
          <div className="absolute inset-0 size-full flex items-center justify-center text-ui-medium font-body typography-body-sm select-none">
            {noImageLabel}
          </div>
        )}

        {/* Bottom dark overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-base-scrim-medium)] via-transparent to-transparent pointer-events-none" />

        {/* Carousel controls bar */}
        <div className="absolute inset-x-0 top-0 bottom-0 flex flex-col justify-start z-10 pointer-events-none p-padding-lg md:p-padding-2xl">
          {/* Top Brand Logo & Recommendation tags */}
          <div className="w-full flex items-start justify-between">
            {/* White Brand Logo overlay */}
            <div
              className={cn(
                "flex items-center justify-center shrink-0",
                variant === "vertical"
                  ? "h-[40px] w-[77.5px]"
                  : "h-[50px] md:h-[60px]",
              )}
            >
              {propertyBrand?.logo?.url ? (
                <img
                  src={propertyBrand.logo.url}
                  alt={
                    propertyBrand.logo.altText ||
                    propertyBrand.name ||
                    brandLogoAlt
                  }
                  className="h-10 w-auto object-contain brightness-0 invert filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]"
                  loading="lazy"
                />
              ) : null}
            </div>

            {/* Recommended Tag */}
            {isRecommended && (
              <div className="bg-base-information border border-ui-information-medium px-padding-xs py-padding-3xs rounded-xs shrink-0 select-none">
                <span className="typography-subheading-sm font-semibold text-text-on-light-information leading-normal tracking-wide whitespace-nowrap">
                  {recommendedLabel}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Hover arrow controllers (Centered Vertically) */}
        {showGalleryControls && (
          <div
            className={cn(
              "absolute inset-x-0 top-1/2 -translate-y-1/2 flex items-center justify-between z-20 pointer-events-none px-padding-lg transition-opacity duration-300",
              isHovered ? "opacity-100" : "opacity-0",
            )}
          >
            <button
              onClick={handlePrevImage}
              className="size-9 bg-black/40 hover:bg-black/60 text-white flex items-center justify-center cursor-pointer pointer-events-auto border-0 outline-none rounded-none"
              aria-label={prevImageLabel}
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
              aria-label={nextImageLabel}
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
          "flex-1 flex flex-col justify-between bg-base-sunken self-stretch",
          variant === "horizontal"
            ? "md:bg-transparent p-padding-lg md:p-padding-2xl"
            : "p-padding-lg md:p-padding-2xl",
        )}
      >
        {/* UPPER PORTION: Title, stars, rating score, and highlight tags */}
        <div className="w-full flex flex-col gap-stack-2xl">
          <div
            className={cn(
              "w-full flex",
              variant === "horizontal"
                ? "flex-col md:flex-row md:items-start md:justify-between md:gap-inline-md"
                : "flex-col gap-stack-md items-start",
            )}
          >
            {/* Text details stack */}
            <div className="flex-1 flex flex-col gap-stack-lg items-start w-full">
              {/* Main Title Heading */}
              <Typography
                as="h2"
                variant="h4"
                className={cn(
                  "text-text-on-light-strong font-heading font-bold",
                  variant === "vertical" ? "md:typography-h5" : "",
                )}
              >
                {title}
              </Typography>

              {/* Star and Location Row */}
              <div className="flex flex-wrap gap-inline-lg items-center select-none w-full">
                {/* Visual Stars */}
                {stars > 0 && (
                  <div className="flex items-center gap-inline-xs shrink-0">
                    {[...Array(Math.min(5, Math.max(0, stars)))].map((_, i) => (
                      <DynamicIcon
                        key={i}
                        name="star-fill"
                        className="w-3 h-3 md:w-3.5 md:h-3.5 text-text-on-light-strong shrink-0"
                        aria-hidden
                      />
                    ))}
                  </div>
                )}

                {/* Vertical Divider */}
                {stars > 0 && <div className="h-4 w-px bg-ui-muted shrink-0" />}

                {/* Location Display */}
                <div className="flex items-center gap-inline-xs shrink-0">
                  <DynamicIcon
                    name="marker-pin-01"
                    className="size-5 md:size-6 text-text-on-light-strong shrink-0"
                    aria-hidden
                  />
                  <span className="typography-body-md text-text-on-light-strong">
                    {location}
                  </span>
                </div>
              </div>
            </div>

            {/* TripAdvisor Rating Module */}
            {rating > 0 && (
              <div
                className={cn(
                  "flex gap-inline-md items-center select-none shrink-0",
                  variant === "horizontal" ? "mt-4 md:mt-0" : "mt-0",
                )}
              >
                <DynamicIcon
                  name="trip-advisory"
                  className="size-6 text-text-on-light-strong md:size-7 shrink-0"
                  aria-hidden
                />
                <div className="bg-base-information px-padding-2xs py-padding-2xs rounded-xs flex items-center justify-center shrink-0">
                  <span className="typography-body-md font-bold text-text-on-light-strong leading-none">
                    {rating.toFixed(1)}/5
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Highlights tag labels row */}
          {tags.length > 0 && (
            <div className="hidden md:flex flex-wrap gap-inline-md select-none">
              {tags.map((tag, idx) => (
                <div
                  key={idx}
                  className="bg-ui-brand-primary-2x-light px-padding-xs py-padding-2xs rounded-xs shrink-0"
                >
                  <span className="typography-subheading-sm font-semibold text-text-on-light-tag-fg leading-normal whitespace-nowrap">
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
            "w-full flex items-end select-none mt-4 md:mt-0",
            variant === "horizontal"
              ? "justify-between gap-inline-3xl"
              : "justify-end",
          )}
        >
          {/* Price stack */}
          <div
            className={cn(
              "flex flex-col gap-stack-xxs",
              variant === "horizontal"
                ? "items-start text-left"
                : "items-end text-right",
            )}
          >
            <span className="typography-body-sm font-medium text-ui-medium leading-tight">
              {ratesFromLabel}
            </span>
            <div className="flex items-baseline gap-inline-xs text-text-on-light-strong">
              <span className="typography-body-xl font-bold text-brand-minor-gold-700 leading-none">
                {pricePerNight.toLocaleString()}
              </span>
              <span className="typography-body-sm font-medium text-ui-medium whitespace-nowrap ml-1">
                {currency} {formattedPerNightLabel}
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
              <button className="bg-action-on-light-primary-bg-enabled hover:bg-action-on-light-primary-bg-hover text-action-on-light-primary-fg-enabled px-padding-xl py-padding-md transition-colors duration-200 cursor-pointer rounded-md h-12 flex items-center justify-center border-0 outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-base-brand">
                <span className="typography-button-wide-md text-action-on-light-primary-fg-enabled whitespace-nowrap uppercase">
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
