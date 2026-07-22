"use client";

/* eslint-disable @next/next/no-img-element -- Internal UI Kit components utilize standard HTML img elements for maximum portability and standard CMS field bindings */

import React, { useCallback, useEffect, useRef } from "react";
import { DynamicIcon } from "../../../assets/icons/DynamicIcon";
import { cn } from "../../../lib/utils";
import { useCarouselNavigation } from "../shared/useCarouselNavigation";
import { Typography } from "../Typography/typography";

import type {
  CarouselSpotlightProps,
  CarouselSpotlightItem,
} from "./CarouselSpotlight.types";

function SplitVisual({
  item,
  defaultWidth,
  defaultHeight,
}: {
  item: CarouselSpotlightItem;
  defaultWidth: number;
  defaultHeight: number;
}) {
  if (!item.imageUrl) return null;

  const w = item.imageWidth ?? defaultWidth;
  const h = item.imageHeight ?? defaultHeight;

  return (
    <div
      className="relative overflow-hidden"
      style={{ width: w, maxWidth: "100%", aspectRatio: `${w} / ${h}` }}
    >
      <img
        alt={item.title}
        src={item.imageUrl}
        className="absolute inset-0 size-full object-cover"
        loading="lazy"
      />
    </div>
  );
}

function Navigation({
  currentIndex,
  total,
  onPrev,
  onNext,
  isFirst,
  isLast,
  previousLabel,
  nextLabel,
  textWhite = false,
  showCounter = true,
}: {
  currentIndex: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
  isFirst: boolean;
  isLast: boolean;
  previousLabel?: string;
  nextLabel?: string;
  textWhite?: boolean;
  showCounter?: boolean;
}) {
  const textColor = textWhite
    ? "text-white"
    : "text-brand-1000 dark:text-white";
  return (
    <div
      className="flex items-center gap-3"
      role="group"
      aria-label="Carousel navigation"
    >
      <button
        type="button"
        onClick={onPrev}
        disabled={isFirst}
        aria-label={previousLabel}
        className="flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center p-2 disabled:cursor-default disabled:opacity-30"
      >
        <DynamicIcon
          name="arrow-left"
          className={`size-6 ${textColor}`}
          aria-hidden="true"
        />
      </button>
      {showCounter && (
        <div
          className="flex items-center gap-1"
          aria-live="polite"
          aria-atomic="true"
        >
          <span className={`font-sans text-[16px] font-normal ${textColor}`}>
            {currentIndex + 1}
          </span>
          <span
            className={`flex h-[15px] w-[6px] items-center justify-center ${textColor} opacity-50`}
          >
            /
          </span>
          <span className={`font-sans text-[16px] font-normal ${textColor}`}>
            {total}
          </span>
        </div>
      )}
      <button
        type="button"
        onClick={onNext}
        disabled={isLast}
        aria-label={nextLabel}
        className="flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center p-2 disabled:cursor-default disabled:opacity-30"
      >
        <DynamicIcon
          name="arrow-right"
          className={`size-6 ${textColor}`}
          aria-hidden="true"
        />
      </button>
    </div>
  );
}

function PrimaryLayout({
  items,
  backgroundImage,
  leftRatio = 50,
  primaryAriaLabel,
  previousLabel,
  nextLabel,
  defaultCtaLabel,
  showCounter,
  viewAllOffersLabel,
  viewAllOffersHref,
  onSlideChange,
  onItemClick,
}: {
  items: CarouselSpotlightItem[];
  backgroundImage?: string;
  leftRatio?: number;
  primaryAriaLabel?: string;
  previousLabel?: string;
  nextLabel?: string;
  defaultCtaLabel?: string;
  showCounter?: boolean;
  viewAllOffersLabel?: string;
  viewAllOffersHref?: string;
  onSlideChange?: (index: number) => void;
  onItemClick?: (item: CarouselSpotlightItem, index: number) => void;
}) {
  const nav = useCarouselNavigation({ totalItems: items.length });
  const current = items[nav.currentIndex];
  const hasBackground = !!backgroundImage;
  const ratio = leftRatio / 100;

  const prevRef = useRef(nav.currentIndex);
  useEffect(() => {
    if (nav.currentIndex !== prevRef.current) {
      prevRef.current = nav.currentIndex;
      onSlideChange?.(nav.currentIndex);
    }
  }, [nav.currentIndex, onSlideChange]);

  const textColor = hasBackground
    ? "text-white"
    : "text-brand-1000 dark:text-white";

  const sectionContent = (
    <div
      className="flex w-full flex-col gap-6 min-h-auto sm:flex-row sm:gap-3 sm:min-h-[440px]"
      role="region"
      aria-roledescription="carousel"
      aria-label={primaryAriaLabel}
    >
      <div
        className="w-full overflow-hidden sm:items-center sm:justify-center"
        style={{ width: undefined }}
      >
        <div
          className="hidden sm:flex sm:items-center sm:justify-center sm:overflow-hidden"
          style={{ width: `${ratio * 100}%` }}
        >
          <SplitVisual item={current} defaultWidth={660} defaultHeight={440} />
        </div>
        <div className="block sm:hidden">
          <SplitVisual item={current} defaultWidth={660} defaultHeight={440} />
        </div>
      </div>
      <div className="flex px-4 sm:px-10" style={{ width: undefined }}>
        <div className="flex w-full flex-col mx-auto h-full sm:max-w-[571px]">
          {current.subtitle && (
            <p
              className={cn(
                "text-center font-sans text-[14px] font-semibold uppercase tracking-[1.4px] sm:text-[16px] sm:tracking-[1.6px]",
                textColor,
              )}
            >
              {current.subtitle}
            </p>
          )}
          <div className="flex flex-1 items-center justify-center">
            <div className="flex flex-col items-center gap-4 sm:gap-8">
              {current.descriptionHeading && (
                <p
                  className={cn(
                    "text-center font-sans text-[22px] font-bold uppercase tracking-[2.2px] sm:text-[30px] sm:tracking-[3px]",
                    textColor,
                  )}
                >
                  {current.descriptionHeading}
                </p>
              )}
              {current.descriptionSubtext && (
                <p
                  className={cn(
                    "text-center font-sans text-[14px] font-normal leading-5 sm:text-[16px] sm:leading-6",
                    textColor,
                  )}
                >
                  {current.descriptionSubtext}
                </p>
              )}
              {current.href && (
                <a
                  href={current.href}
                  onClick={() => onItemClick?.(current, nav.currentIndex)}
                  className={cn(
                    "flex flex-col items-center gap-0.5 text-center font-sans text-[14px] font-medium uppercase tracking-[1.4px] underline underline-offset-2 hover:underline",
                    textColor,
                  )}
                >
                  {current.ctaLabel || defaultCtaLabel}
                </a>
              )}
            </div>
          </div>
          <div className="flex flex-col items-center gap-4 py-4">
            <Navigation
              currentIndex={nav.currentIndex}
              total={nav.total}
              onPrev={nav.goToPrev}
              onNext={nav.goToNext}
              isFirst={nav.isFirst}
              isLast={nav.isLast}
              previousLabel={previousLabel}
              nextLabel={nextLabel}
              textWhite={hasBackground}
              showCounter={showCounter}
            />
            {viewAllOffersLabel && viewAllOffersHref && (
              <a
                href={viewAllOffersHref}
                className={cn(
                  "inline-flex items-center justify-center w-[180px] min-w-[150px] h-12 rounded-md border border-current px-3 py-2 font-sans text-[14px] font-medium uppercase tracking-[1.4px] transition-colors hover:bg-white/10",
                  textColor,
                )}
              >
                {viewAllOffersLabel}
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  if (hasBackground) {
    return (
      <div className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            alt=""
            src={backgroundImage}
            className="size-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        <div className="relative flex flex-col gap-6 px-4 py-10 sm:gap-10 sm:px-[48px] sm:py-16 max-w-full sm:max-w-[1344px] mx-auto w-full">
          {sectionContent}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 px-4 py-10 sm:gap-10 sm:px-[48px] sm:py-16 max-w-full sm:max-w-[1344px] mx-auto w-full">
      {sectionContent}
    </div>
  );
}

function SecondaryCard({
  item,
  isActive,
  exploreMoreLabel,
  onClick,
}: {
  item: CarouselSpotlightItem;
  isActive: boolean;
  exploreMoreLabel?: string;
  onClick?: () => void;
}) {
  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const imageHeight = 200;
  const imageHeightDesktop = isActive ? 400 : 293;

  return (
    <div
      className="group relative flex shrink-0 flex-col w-[280px] sm:w-[440px]"
      data-secondary-card={item.id}
      role="group"
      aria-roledescription="slide"
      aria-label={`${item.title}${isActive ? " (current)" : ""}`}
      onClick={onClick}
      onKeyDown={
        onClick
          ? (e: React.KeyboardEvent) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      tabIndex={onClick ? 0 : undefined}
    >
      {item.imageUrl && (
        <div
          className="secondary-outer w-full shrink-0 overflow-hidden transition-[height] ease-in-out"
          style={{
            height: imageHeight,
            transitionDuration: prefersReducedMotion ? "0ms" : "400ms",
          }}
        >
          <style>{`
            @media (min-width: 640px) {
              [data-secondary-card="${item.id}"] .secondary-outer {
                height: ${imageHeightDesktop}px !important;
              }
              [data-secondary-card="${item.id}"] .secondary-image {
                height: ${imageHeightDesktop}px !important;
              }
            }
          `}</style>
          <div className="secondary-image" style={{ height: imageHeight }}>
            <img
              alt={item.title}
              src={item.imageUrl}
              className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
          </div>
        </div>
      )}
      <div className="flex w-full flex-col items-center gap-2 px-4 pt-3 sm:items-center sm:gap-3 sm:px-10">
        <div className="flex w-full flex-col items-center gap-1 sm:gap-2">
          <Typography
            variant="h4"
            color="primary"
            className="w-full text-center sm:text-center text-[36px] leading-[32px] sm:text-[72px] sm:leading-[64px] dark:text-white"
          >
            {item.title}
          </Typography>
          {item.subtitle && (
            <p className="w-full text-center sm:text-center font-sans text-[16px] font-semibold uppercase tracking-[1.6px] text-brand-1000 dark:text-white sm:text-[22px] sm:tracking-[2.2px]">
              {item.subtitle}
            </p>
          )}
        </div>
        {isActive && item.description && (
          <p className="w-full text-center sm:text-center font-sans text-[14px] font-normal leading-5 text-brand-1000 dark:text-white sm:text-[16px] sm:leading-6">
            {item.description}
          </p>
        )}
        {isActive && item.href && (
          <div className="flex flex-col items-center gap-2 self-center">
            <p className="font-sans text-[14px] font-medium uppercase tracking-[1.4px] text-brand-1000 underline underline-offset-2 cursor-pointer dark:text-white">
              {exploreMoreLabel}
            </p>
            <DynamicIcon
              name="chevron-right"
              className="size-4 rotate-90 text-brand-1000 dark:text-white"
              aria-hidden="true"
            />
          </div>
        )}
      </div>
    </div>
  );
}

function SecondaryLayout({
  items,
  eyebrow,
  sectionTitle,
  sectionLink,
  secondaryAriaLabel,
  previousLabel,
  nextLabel,
  exploreMoreLabel,
  onSlideChange,
  onItemClick,
}: {
  items: CarouselSpotlightItem[];
  eyebrow?: string;
  sectionTitle?: string;
  sectionLink?: { label: string; href: string };
  secondaryAriaLabel?: string;
  previousLabel?: string;
  nextLabel?: string;
  exploreMoreLabel?: string;
  onSlideChange?: (index: number) => void;
  onItemClick?: (item: CarouselSpotlightItem, index: number) => void;
}) {
  const nav = useCarouselNavigation({
    totalItems: items.length,
    loop: true,
    initialIndex: 0,
  });

  const prevRef = useRef(nav.currentIndex);
  useEffect(() => {
    if (nav.currentIndex !== prevRef.current) {
      prevRef.current = nav.currentIndex;
      onSlideChange?.(nav.currentIndex);
    }
  }, [nav.currentIndex, onSlideChange]);

  const visibleIndices = [-1, 0, 1].map(
    (offset) => (nav.currentIndex + offset + items.length) % items.length,
  );
  const visibleItems = visibleIndices.map((idx) => items[idx]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        nav.goToPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        nav.goToNext();
      }
    },
    [nav],
  );

  return (
    <div
      className="flex flex-col items-center gap-6 px-4 py-10 sm:gap-10 sm:px-[48px] sm:py-16"
      role="region"
      aria-roledescription="carousel"
      aria-label={secondaryAriaLabel ?? sectionTitle ?? "Image carousel"}
      onKeyDown={handleKeyDown}
    >
      {(eyebrow || sectionTitle || sectionLink) && (
        <div className="flex w-full max-w-full flex-col items-center gap-4 py-4 sm:max-w-[1344px] sm:gap-8 sm:py-6">
          <div className="flex w-full max-w-[320px] flex-col items-center gap-4 sm:max-w-[664px] sm:gap-8">
            <div className="flex w-full flex-col items-center sm:items-start gap-1 sm:gap-2">
              {eyebrow && (
                <Typography
                  variant="sh4"
                  color="primary"
                  className="w-full text-center sm:text-center text-[14px] font-medium uppercase tracking-[1.4px] sm:text-[22px] sm:tracking-[2.2px] dark:text-white"
                >
                  {eyebrow}
                </Typography>
              )}
              {sectionTitle && (
                <Typography
                  variant="h3"
                  color="primary"
                  className="w-full text-center sm:text-center text-[40px] leading-[36px] sm:text-[96px] sm:leading-[86px] dark:text-white"
                >
                  {sectionTitle}
                </Typography>
              )}
            </div>
            {sectionLink && (
              <a
                href={sectionLink.href}
                className="flex flex-col items-center sm:items-start gap-0.5 text-center sm:text-left font-sans text-[14px] font-medium uppercase tracking-[1.4px] text-brand-1000 dark:text-white underline-offset-2 cursor-pointer"
              >
                {sectionLink.label}
              </a>
            )}
          </div>
        </div>
      )}

      <div className="scrollbar-hide w-full overflow-hidden sm:w-[940px] sm:max-w-full">
        <div
          key={nav.currentIndex}
          className="flex justify-center gap-4 transition-transform ease-in-out sm:gap-6"
          style={{
            transform: "translateX(0px)",
            transitionDuration: "400ms",
          }}
        >
          {visibleItems.map((item, itemIndex) => (
            <SecondaryCard
              key={`${item.id}-${itemIndex}`}
              item={item}
              isActive={item.id === items[nav.currentIndex].id}
              exploreMoreLabel={exploreMoreLabel}
              onClick={
                onItemClick ? () => onItemClick(item, itemIndex) : undefined
              }
            />
          ))}
        </div>
      </div>

      <div className="flex items-center justify-center">
        <Navigation
          currentIndex={nav.currentIndex}
          total={items.length}
          onPrev={nav.goToPrev}
          onNext={nav.goToNext}
          isFirst={false}
          isLast={false}
          previousLabel={previousLabel}
          nextLabel={nextLabel}
        />
      </div>
    </div>
  );
}

export function CarouselSpotlight({
  layout,
  items,
  eyebrow,
  sectionTitle,
  sectionLink,
  className,
  backgroundImage,
  leftRatio,
  primaryAriaLabel,
  secondaryAriaLabel,
  emptyStateText,
  previousLabel,
  nextLabel,
  defaultCtaLabel,
  exploreMoreLabel,
  showCounter,
  viewAllOffersLabel,
  viewAllOffersHref,
  onSlideChange,
  onItemClick,
}: CarouselSpotlightProps) {
  if (!items.length) {
    return (
      <div className={className}>
        <div className="flex min-h-[200px] items-center justify-center rounded-lg bg-gray-neutral-100 px-6 text-center text-sm text-gray-neutral-500 dark:bg-gray-neutral-800 dark:text-gray-neutral-400">
          {emptyStateText}
        </div>
      </div>
    );
  }

  if (layout === "primary") {
    return (
      <PrimaryLayout
        items={items}
        backgroundImage={backgroundImage}
        leftRatio={leftRatio}
        primaryAriaLabel={primaryAriaLabel}
        previousLabel={previousLabel}
        nextLabel={nextLabel}
        defaultCtaLabel={defaultCtaLabel}
        showCounter={showCounter}
        viewAllOffersLabel={viewAllOffersLabel}
        viewAllOffersHref={viewAllOffersHref}
        onSlideChange={onSlideChange}
        onItemClick={onItemClick}
      />
    );
  }

  return (
    <SecondaryLayout
      items={items}
      eyebrow={eyebrow}
      sectionTitle={sectionTitle}
      sectionLink={sectionLink}
      secondaryAriaLabel={secondaryAriaLabel}
      previousLabel={previousLabel}
      nextLabel={nextLabel}
      exploreMoreLabel={exploreMoreLabel}
      onSlideChange={onSlideChange}
      onItemClick={onItemClick}
    />
  );
}
