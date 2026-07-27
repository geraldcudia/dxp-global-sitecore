"use client";

/* eslint-disable @next/next/no-img-element -- Internal UI Kit components utilize standard HTML img elements for maximum portability and standard CMS field bindings */

import React, { useState, useId, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { cn } from "../../../lib/utils";
import mhLogo from "../../../assets/mh-logo.svg";
import { DynamicIcon } from "../../../assets/icons/DynamicIcon";
import { Modal } from "../Modal/modal";
import { Typography } from "../Typography/typography";
import type {
  FieldLike,
  PropertyDetailSummaryProps,
} from "./property-detail-summary.types";

const MAX_VISIBLE_AMENITIES = 4;

function resolveValue(value: FieldLike<string> | undefined): string {
  const raw = typeof value === "string" ? value : value?.value;
  return typeof raw === "string" ? raw.trim() : "";
}

export function PropertyDetailSummary({
  fields,
  heroImages,
  hotelStarRating,
  amenities,
  moreAmenities,
  features,
  policies,
  layout = "horizontal",
  brandLogoAlt = "Minor Hotels",
  brandLogoUrl,
  prevSlideAriaLabel = "Previous slide",
  nextSlideAriaLabel = "Next slide",
  onPhotoLibraryClick,
  onView360Click,
  onShareClick,
}: PropertyDetailSummaryProps) {
  const [expanded, setExpanded] = useState(false);
  const [amenitiesModalOpen, setAmenitiesModalOpen] = useState(false);
  const expandableId = useId();

  const validHeroImages = (heroImages || []).filter(
    (img) => typeof img?.src === "string" && img.src.trim().length > 0,
  );
  const hasHeroImages = validHeroImages.length > 0;
  const isMultipleHeroImages = validHeroImages.length > 1;
  const isVertical = layout === "vertical";

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "center",
    containScroll: false,
    skipSnaps: false,
  });

  const scrollPrev = useCallback(
    () => emblaApi && emblaApi.scrollPrev(),
    [emblaApi],
  );
  const scrollNext = useCallback(
    () => emblaApi && emblaApi.scrollNext(),
    [emblaApi],
  );

  const hasAmenities = amenities.length > 0;
  const visibleAmenities = amenities.slice(0, MAX_VISIBLE_AMENITIES);
  const hasMoreAmenitiesList = moreAmenities && moreAmenities.length > 0;
  const hasRating = Boolean(
    fields.rating?.value && resolveValue(fields.rating.value),
  );
  const hasDescription = Boolean(resolveValue(fields.description));
  const hasFeatures = features.length > 0;
  const hasPolicies = Boolean(
    resolveValue(policies.checkInTime) || resolveValue(policies.checkOutTime),
  );
  const hasExpandableContent = hasFeatures || hasPolicies;
  const showReadMore = hasExpandableContent;

  return (
    <div
      className={cn(isVertical ? "flex flex-col md:flex-row" : "flex flex-col")}
    >
      {/* Hero image slider section */}
      {hasHeroImages && (
        <div
          className={cn(
            "relative overflow-clip bg-base-brand",
            isVertical
              ? "w-full aspect-[375/500] md:flex-[1_0_0] md:min-w-0 md:aspect-[720/480]"
              : "w-full aspect-[375/500] md:h-[400px] md:aspect-auto",
          )}
        >
          {/* Carousel viewport */}
          <div className="h-full w-full overflow-hidden" ref={emblaRef}>
            <div className="flex h-full">
              {validHeroImages.map((image, index) => (
                <div
                  key={index}
                  className="relative h-full min-w-0 flex-[0_0_100%]"
                >
                  <img
                    src={image.src}
                    alt={resolveValue(image.alt)}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Gradient overlay */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[rgba(0,0,0,0.3)] from-50% to-black to-[70.2%] opacity-60" />

          {/* MH brand logo — positioned at top */}
          <img
            src={brandLogoUrl || mhLogo.src}
            alt={brandLogoAlt}
            className="absolute top-4 md:top-[29px] left-1/2 h-8 w-16 md:h-[50px] md:w-[100px] -translate-x-1/2 object-contain"
          />

          {/* Main content: hotel name + stars (bottom-aligned for vertical variant per Figma) */}
          <div
            className={cn(
              "absolute inset-0 flex flex-col items-center px-4 md:px-[48px]",
              isVertical
                ? "justify-end pb-[72px] md:pb-[88px]"
                : "justify-center",
            )}
          >
            <div className="flex flex-col items-center gap-[12px]">
              {/* Hotel name */}
              <Typography
                as="h1"
                variant="h3"
                className="text-center text-white text-[40px] leading-[48px] md:text-display-lg md:leading-[64px]"
              >
                {resolveValue(fields.hero.hotelName)}
              </Typography>

              {/* Hotel star rating */}
              {hotelStarRating && hotelStarRating > 0 && (
                <div className="flex items-center gap-[4px]">
                  {Array.from({ length: hotelStarRating }).map((_, idx) => (
                    <DynamicIcon
                      key={idx}
                      name="star-fill"
                      className="size-[13px] text-white"
                      aria-hidden
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Bottom action row */}
          <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between px-4 md:px-[48px] py-3 md:py-[16px]">
            {/* Left group: photo-library + 360 view */}
            <div className="flex items-center gap-[8px]">
              <button
                type="button"
                onClick={onPhotoLibraryClick}
                className="flex items-center justify-center bg-[rgba(0,0,0,0.6)] p-[8px]"
                aria-label={resolveValue(fields.hero.photoLibraryLabel)}
              >
                <DynamicIcon
                  name="gallery"
                  className="size-[24px] text-white"
                  aria-hidden
                />
              </button>
              <button
                type="button"
                onClick={onView360Click}
                className="flex items-center justify-center bg-[rgba(0,0,0,0.6)] p-[8px]"
                aria-label={resolveValue(fields.hero.view360Label)}
              >
                <DynamicIcon
                  name="view-360"
                  className="size-[24px] text-white"
                  aria-hidden
                />
              </button>
            </div>

            {/* Right group: share */}
            <button
              type="button"
              onClick={onShareClick}
              className="flex items-center justify-center bg-[rgba(0,0,0,0.6)] p-[8px]"
              aria-label={resolveValue(fields.hero.shareLabel)}
            >
              <DynamicIcon
                name="share"
                className="size-[24px] text-white"
                aria-hidden
              />
            </button>
          </div>

          {/* Prev/Next arrows */}
          {isMultipleHeroImages && (
            <>
              <button
                type="button"
                aria-label={prevSlideAriaLabel}
                onClick={scrollPrev}
                className={cn(
                  "absolute left-4 top-1/2 z-20 -translate-y-1/2",
                  "inline-flex size-10 md:size-12 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-xs transition-all hover:bg-white/30 focus-visible:outline-none focus-visible:ring-2 cursor-pointer",
                )}
              >
                <DynamicIcon name="arrow-left" className="size-5 md:size-6" />
              </button>
              <button
                type="button"
                aria-label={nextSlideAriaLabel}
                onClick={scrollNext}
                className={cn(
                  "absolute right-4 top-1/2 z-20 -translate-y-1/2",
                  "inline-flex size-10 md:size-12 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-xs transition-all hover:bg-white/30 focus-visible:outline-none focus-visible:ring-2 cursor-pointer",
                )}
              >
                <DynamicIcon name="arrow-right" className="size-5 md:size-6" />
              </button>
            </>
          )}
        </div>
      )}

      {/* Summary content */}
      <div
        className={cn(
          "bg-white",
          isVertical
            ? "flex flex-1 flex-col gap-6 md:gap-[24px] p-4 md:p-[48px] min-w-0"
            : "flex flex-col gap-6 md:flex-row md:gap-[48px] p-4 md:px-[48px] md:py-[32px]",
        )}
      >
        {isVertical ? (
          <>
            {/* Vertical: single stacked column */}
            {/* Location */}
            <div className="flex items-start gap-[8px]">
              <DynamicIcon
                name="marker-pin-01"
                className="mt-[2px] size-[24px] shrink-0 text-text-on-light-strong"
                aria-hidden
              />
              <a
                href={fields.location.directionUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-left text-[16px] font-normal leading-[24px] text-text-on-light-strong underline"
              >
                {resolveValue(fields.location.addressLabel)}
              </a>
            </div>

            {/* Rating */}
            {hasRating && fields.rating && (
              <div className="flex items-center gap-[8px]">
                <DynamicIcon
                  name="trip-advisory"
                  className="size-[24px] shrink-0"
                  aria-hidden
                />
                <div className="flex items-center gap-[8px]">
                  <div className="rounded-[4px] bg-lagoon px-[4px] py-[4px]">
                    <span className="text-[16px] font-bold leading-[20px] text-text-on-light-strong">
                      {resolveValue(fields.rating.value)}
                    </span>
                  </div>
                  <span className="whitespace-nowrap text-[16px] font-normal leading-[24px] text-text-on-light-medium">
                    ({resolveValue(fields.rating.reviewsCount)}{" "}
                    {resolveValue(fields.rating.reviewsLabel)})
                  </span>
                </div>
              </div>
            )}

            {/* Horizontal divider */}
            <div className="h-px w-full bg-ui-muted" />

            {/* Amenities row */}
            {hasAmenities && (
              <div className="flex items-start gap-[12px] overflow-x-auto md:justify-between md:overflow-visible [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                <div className="flex items-start gap-[12px] shrink-0">
                  {visibleAmenities.map((amenity, idx) => (
                    <div
                      key={idx}
                      className="flex flex-col items-center gap-[4px] shrink-0"
                    >
                      <DynamicIcon
                        name={amenity.icon}
                        className="size-[32px] text-text-on-light-strong"
                        fallback={
                          <DynamicIcon
                            name="info"
                            className="size-[32px] text-text-on-light-strong"
                            aria-hidden
                          />
                        }
                        aria-hidden
                      />
                      <span className="block max-w-[100px] text-center text-[14px] font-medium leading-[20px] text-text-on-light-strong break-words">
                        {resolveValue(amenity.label)}
                      </span>
                    </div>
                  ))}
                </div>

                {hasMoreAmenitiesList && (
                  <button
                    type="button"
                    onClick={() => setAmenitiesModalOpen(true)}
                    className="flex shrink-0 items-center gap-[8px] self-center px-[8px] py-0 text-[14px] font-medium leading-[24px] tracking-[1.4px] uppercase text-text-on-light-strong"
                  >
                    <span>{resolveValue(fields.allAmenitiesLabel)}</span>
                    <DynamicIcon
                      name="arrow-right"
                      className="size-[16px] text-text-on-light-strong"
                      aria-hidden
                    />
                  </button>
                )}
              </div>
            )}

            {/* Description — truncated in vertical */}
            {hasDescription && (
              <p className="h-[60px] overflow-hidden text-[14px] font-normal leading-[20px] text-text-on-light-strong text-ellipsis">
                {resolveValue(fields.description)}
              </p>
            )}

            {/* Expand/collapse section */}
            {showReadMore && !expanded && (
              <button
                type="button"
                onClick={() => setExpanded(true)}
                className="self-start text-[14px] font-medium leading-[20px] tracking-[1.4px] uppercase text-text-on-light-strong cursor-pointer pointer-events-auto underline underline-offset-[3px]"
              >
                {resolveValue(fields.readMoreLabel)}
              </button>
            )}

            {expanded && (
              <div id={expandableId} className="flex flex-col gap-[24px]">
                {hasFeatures && (
                  <div className="flex flex-col gap-[12px]">
                    <h4 className="text-[14px] font-bold leading-[20px] tracking-[1.4px] uppercase text-text-on-light-strong">
                      {resolveValue(fields.featuresTitleLabel)}
                    </h4>
                    <ul className="flex flex-col gap-[8px]">
                      {features.map((feature, idx) => (
                        <li
                          key={idx}
                          className="flex items-center gap-[8px] text-[14px] font-normal leading-[20px] text-text-on-light-strong"
                        >
                          <span className="inline-block size-[4px] rounded-full bg-base-brand" />
                          {resolveValue(feature.label)}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {hasPolicies && (
                  <div className="flex flex-col gap-[12px]">
                    <h4 className="text-[14px] font-bold leading-[20px] tracking-[1.4px] uppercase text-text-on-light-strong">
                      {resolveValue(fields.policiesTitleLabel)}
                    </h4>
                    <div className="flex gap-[48px]">
                      <div className="flex flex-col gap-[4px]">
                        <span className="text-[12px] font-medium leading-[16px] text-ui-medium">
                          {resolveValue(fields.checkInLabel)}
                        </span>
                        <span className="text-[14px] font-semibold leading-[20px] text-text-on-light-strong">
                          {resolveValue(policies.checkInTime)}
                        </span>
                      </div>
                      <div className="flex flex-col gap-[4px]">
                        <span className="text-[12px] font-medium leading-[16px] text-ui-medium">
                          {resolveValue(fields.checkOutLabel)}
                        </span>
                        <span className="text-[14px] font-semibold leading-[20px] text-text-on-light-strong">
                          {resolveValue(policies.checkOutTime)}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setExpanded(false)}
                  className="self-start cursor-pointer text-[14px] font-medium leading-[20px] tracking-[1.4px] uppercase text-text-on-light-strong underline underline-offset-[3px]"
                >
                  {resolveValue(fields.readLessLabel)}
                </button>
              </div>
            )}
          </>
        ) : (
          <>
            {/* Horizontal: Left column / Divider / Right column */}
            <div className="flex w-full md:w-[327px] md:shrink-0 flex-col gap-6 md:gap-[24px]">
              {/* Location */}
              <div className="flex items-start gap-[8px]">
                <DynamicIcon
                  name="marker-pin-01"
                  className="mt-[2px] size-[24px] shrink-0 text-text-on-light-strong"
                  aria-hidden
                />
                <a
                  href={fields.location.directionUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-left text-[16px] font-normal leading-[24px] text-text-on-light-strong underline"
                >
                  {resolveValue(fields.location.addressLabel)}
                </a>
              </div>

              {/* Rating */}
              {hasRating && fields.rating && (
                <div className="flex items-center gap-[8px]">
                  <DynamicIcon
                    name="trip-advisory"
                    className="size-[24px] shrink-0"
                    aria-hidden
                  />
                  <div className="flex items-center gap-[8px]">
                    <div className="rounded-[4px] bg-lagoon px-[4px] py-[4px]">
                      <span className="text-[16px] font-bold leading-[20px] text-text-on-light-strong">
                        {resolveValue(fields.rating.value)}
                      </span>
                    </div>
                    <span className="whitespace-nowrap text-[16px] font-normal leading-[24px] text-text-on-light-medium">
                      ({resolveValue(fields.rating.reviewsCount)}{" "}
                      {resolveValue(fields.rating.reviewsLabel)})
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile divider — below rating, full width horizontal line */}
            <div className="h-px w-full bg-ui-muted md:hidden" />

            {/* Divider */}
            <div className="hidden md:flex md:shrink-0 md:items-center md:self-stretch">
              <div className="h-3/4 w-px bg-ui-muted" />
            </div>

            {/* Right column */}
            <div className="flex min-w-px flex-1 flex-col gap-[16px]">
              {/* Amenities row */}
              {hasAmenities && (
                <div className="flex items-start gap-[24px] overflow-x-auto md:justify-between md:overflow-visible [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                  <div className="flex items-start gap-[24px] shrink-0">
                    {visibleAmenities.map((amenity, idx) => (
                      <div
                        key={idx}
                        className="flex flex-col items-center gap-[4px] shrink-0"
                      >
                        <DynamicIcon
                          name={amenity.icon}
                          className="size-[32px] text-text-on-light-strong"
                          fallback={
                            <DynamicIcon
                              name="info"
                              className="size-[32px] text-text-on-light-strong"
                              aria-hidden
                            />
                          }
                          aria-hidden
                        />
                        <span className="block max-w-[100px] text-center text-[14px] font-medium leading-[20px] text-text-on-light-strong break-words">
                          {resolveValue(amenity.label)}
                        </span>
                      </div>
                    ))}
                  </div>

                  {hasMoreAmenitiesList && (
                    <button
                      type="button"
                      onClick={() => setAmenitiesModalOpen(true)}
                      className="flex shrink-0 cursor-pointer items-center gap-[8px] self-center px-[8px] py-0 text-[14px] font-medium leading-[24px] tracking-[1.4px] uppercase text-text-on-light-strong"
                    >
                      <span>{resolveValue(fields.allAmenitiesLabel)}</span>
                      <DynamicIcon
                        name="arrow-right"
                        className="size-[16px] text-text-on-light-strong"
                        aria-hidden
                      />
                    </button>
                  )}
                </div>
              )}

              {/* Description */}
              {hasDescription && (
                <p className="text-[14px] font-normal leading-[20px] text-text-on-light-strong">
                  {resolveValue(fields.description)}
                </p>
              )}

              {/* Expand/collapse section */}
              {showReadMore && !expanded && (
                <button
                  type="button"
                  onClick={() => setExpanded(true)}
                  className="self-start cursor-pointer text-[14px] font-medium leading-[20px] tracking-[1.4px] uppercase text-text-on-light-strong underline underline-offset-[3px]"
                >
                  {resolveValue(fields.readMoreLabel)}
                </button>
              )}

              {expanded && (
                <div id={expandableId} className="flex flex-col gap-[24px]">
                  {/* Features */}
                  {hasFeatures && (
                    <div className="flex flex-col gap-[12px]">
                      <h4 className="text-[14px] font-bold leading-[20px] tracking-[1.4px] uppercase text-text-on-light-strong">
                        {resolveValue(fields.featuresTitleLabel)}
                      </h4>
                      <ul className="flex flex-col gap-[8px]">
                        {features.map((feature, idx) => (
                          <li
                            key={idx}
                            className="flex items-center gap-[8px] text-[14px] font-normal leading-[20px] text-text-on-light-strong"
                          >
                            <span className="inline-block size-[4px] rounded-full bg-base-brand" />
                            {resolveValue(feature.label)}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Policies */}
                  {hasPolicies && (
                    <div className="flex flex-col gap-[12px]">
                      <h4 className="text-[14px] font-bold leading-[20px] tracking-[1.4px] uppercase text-text-on-light-strong">
                        {resolveValue(fields.policiesTitleLabel)}
                      </h4>
                      <div className="flex gap-[48px]">
                        <div className="flex flex-col gap-[4px]">
                          <span className="text-[12px] font-medium leading-[16px] text-ui-medium">
                            {resolveValue(fields.checkInLabel)}
                          </span>
                          <span className="text-[14px] font-semibold leading-[20px] text-text-on-light-strong">
                            {resolveValue(policies.checkInTime)}
                          </span>
                        </div>
                        <div className="flex flex-col gap-[4px]">
                          <span className="text-[12px] font-medium leading-[16px] text-ui-medium">
                            {resolveValue(fields.checkOutLabel)}
                          </span>
                          <span className="text-[14px] font-semibold leading-[20px] text-text-on-light-strong">
                            {resolveValue(policies.checkOutTime)}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => setExpanded(false)}
                    className="self-start cursor-pointer pointer-events-auto text-[14px] font-medium leading-[20px] tracking-[1.4px] uppercase text-text-on-light-strong underline underline-offset-[3px]"
                  >
                    {resolveValue(fields.readLessLabel)}
                  </button>
                </div>
              )}
            </div>
          </>
        )}

        {/* Amenities modal */}
        <Modal
          isOpen={amenitiesModalOpen}
          onClose={() => setAmenitiesModalOpen(false)}
          backdropBgColor="bg-base-brand/60"
          backdropBlur="backdrop-blur-[4px]"
          showCloseButton={false}
        >
          <div className="relative mx-auto flex h-full w-full flex-col overflow-hidden bg-base-surface md:my-8 md:h-[auto] md:max-h-[85vh] md:max-w-[666px] md:border md:border-outline-ghost md:shadow-2xl">
            <div className="flex h-[80px] w-full shrink-0 items-center justify-between border-b border-outline-ghost px-6 md:px-8">
              <div className="w-11" /> {/* Spacer to center title */}
              <Typography variant="h4" color="on-light-strong" className="font-heading font-bold text-center">
                {resolveValue(fields.modalTitle)}
              </Typography>
              <button
                onClick={() => setAmenitiesModalOpen(false)}
                className="flex size-11 cursor-pointer items-center justify-center border-0 border-none outline-none transition-colors duration-200 hover:bg-gray-100 focus:ring-2 focus:ring-base-brand/30 shrink-0"
                aria-label={resolveValue(fields.closeLabel)}
              >
                <DynamicIcon name="close" className="size-6 text-text-on-light-strong" aria-hidden />
              </button>
            </div>

            <div className="flex flex-1 flex-col gap-stack-3xl overflow-y-auto px-6 py-padding-xl md:px-8 md:py-8 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
              <div className="flex flex-col gap-stack-lg">
                <h4 className="font-subheading font-medium text-base tracking-[1.6px] uppercase text-text-on-light-strong select-none">
                  {resolveValue(fields.amenitiesYoullEnjoyTitleLabel)}
                </h4>
                <div className="flex flex-wrap gap-inline-lg gap-stack-lg">
                  {visibleAmenities.map((amenity, idx) => (
                    <div
                      key={idx}
                      className="flex min-w-px flex-[1_0_0] flex-col items-center justify-center gap-stack-xs"
                    >
                      <DynamicIcon
                        name={amenity.icon}
                        className="size-8 shrink-0 text-text-on-light-strong"
                        fallback={
                          <DynamicIcon
                            name="info"
                            className="size-8 shrink-0 text-text-on-light-strong"
                            aria-hidden
                          />
                        }
                        aria-hidden
                      />
                      <span className="max-w-[100px] w-full break-words text-center typography-body-sm font-medium text-text-on-light-strong leading-normal select-none">
                        {resolveValue(amenity.label)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {hasMoreAmenitiesList && (
                <>
                  <hr className="border-0 border-b border-outline-ghost w-full" />
                  <div className="flex flex-col gap-stack-lg">
                    <h4 className="font-subheading font-medium text-base tracking-[1.6px] uppercase text-text-on-light-strong select-none">
                      {resolveValue(fields.moreAmenitiesTitleLabel)}
                    </h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-x-stack-2xl gap-y-stack-lg">
                      {moreAmenities.map((amenity, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-inline-md min-w-0"
                        >
                          <DynamicIcon
                            name={amenity.icon}
                            className="size-6 shrink-0 text-text-on-light-strong"
                            fallback={
                              <DynamicIcon
                                name="info"
                                className="size-6 shrink-0 text-text-on-light-strong"
                                aria-hidden
                              />
                            }
                            aria-hidden
                          />
                          <span className="whitespace-nowrap typography-body-sm text-text-on-light-strong select-none">
                            {resolveValue(amenity.label)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </Modal>
      </div>
    </div>
  );
}
