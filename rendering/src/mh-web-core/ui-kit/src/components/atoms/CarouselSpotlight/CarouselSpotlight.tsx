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
      className="relative overflow-hidden rounded-md border border-outline-ghost"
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
    ? "text-text-on-dark-strong"
    : "text-text-on-light-strong dark:text-text-on-dark-strong";
  return (
    <div
      className="flex items-center gap-inline-md"
      role="group"
      aria-label="Carousel navigation"
    >
      <button
        type="button"
        onClick={onPrev}
        disabled={isFirst}
        aria-label={previousLabel}
        className="flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center p-padding-2xs disabled:cursor-default disabled:opacity-30 border-0 outline-none"
      >
        <DynamicIcon
          name="arrow-left"
          className={`size-6 ${textColor}`}
          aria-hidden="true"
        />
      </button>
      {showCounter && (
        <div
          className="flex items-center gap-inline-xs select-none"
          aria-live="polite"
          aria-atomic="true"
        >
          <span
            className={`font-subheading typography-body-sm font-medium ${textColor}`}
          >
            {currentIndex + 1}
          </span>
          <span
            className={`flex h-[15px] w-[6px] items-center justify-center ${textColor} opacity-40`}
          >
            /
          </span>
          <span
            className={`font-subheading typography-body-sm font-medium ${textColor}`}
          >
            {total}
          </span>
        </div>
      )}
      <button
        type="button"
        onClick={onNext}
        disabled={isLast}
        aria-label={nextLabel}
        className="flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center p-padding-2xs disabled:cursor-default disabled:opacity-30 border-0 outline-none"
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
    ? "text-text-on-dark-strong"
    : "text-text-on-light-strong dark:text-text-on-dark-strong";

  const sectionContent = (
    <div
      className="flex w-full flex-col gap-stack-lg min-h-auto sm:flex-row sm:gap-inline-md sm:min-h-[440px]"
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
      <div
        className="flex px-padding-lg sm:px-padding-xl"
        style={{ width: undefined }}
      >
        <div className="flex w-full flex-col mx-auto h-full sm:max-w-[571px]">
          {current.subtitle && (
            <p
              className={cn(
                "text-center typography-subheading-sm font-semibold uppercase tracking-wide",
                textColor,
              )}
            >
              {current.subtitle}
            </p>
          )}
          <div className="flex flex-1 items-center justify-center py-padding-md">
            <div className="flex flex-col items-center gap-stack-lg sm:gap-stack-xl">
              {current.descriptionHeading && (
                <p
                  className={cn(
                    "text-center typography-subheading-lg font-bold uppercase tracking-wide",
                    textColor,
                  )}
                >
                  {current.descriptionHeading}
                </p>
              )}
              {current.descriptionSubtext && (
                <p
                  className={cn(
                    "text-center typography-body-sm leading-relaxed",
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
                    "flex flex-col items-center gap-stack-xxs text-center typography-button-wide-sm font-semibold uppercase tracking-wider underline underline-offset-4 hover:text-text-on-light-accent",
                    textColor,
                  )}
                >
                  {current.ctaLabel || defaultCtaLabel}
                </a>
              )}
            </div>
          </div>
          <div className="flex flex-col items-center gap-stack-lg py-padding-md">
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
                  "inline-flex items-center justify-center w-[180px] min-w-[150px] h-12 rounded-md border border-outline-muted px-padding-md py-padding-xs font-subheading text-sm typography-button-wide-sm transition-colors hover:bg-base-scrim-light",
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
          <div className="absolute inset-0 bg-base-scrim-medium" />
        </div>
        <div className="relative flex flex-col gap-stack-lg px-padding-lg py-padding-4xl sm:gap-stack-xl sm:px-padding-6xl sm:py-padding-7xl max-w-full sm:max-w-[1344px] mx-auto w-full">
          {sectionContent}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-stack-lg px-padding-lg py-padding-4xl sm:gap-stack-xl sm:px-padding-6xl sm:py-padding-7xl max-w-full sm:max-w-[1344px] mx-auto w-full">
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
      className={cn(
        "group relative flex shrink-0 flex-col w-[280px] bg-transparent transition-all duration-500 ease-in-out",
        isActive
          ? "sm:w-[660px] gap-stack-md sm:gap-stack-4xl"
          : "sm:w-[440px] gap-stack-md sm:gap-stack-lg"
      )}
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
          className="secondary-outer w-full shrink-0 overflow-hidden rounded-md border border-outline-ghost bg-base-secondary-lower transition-[height] ease-in-out"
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
      <div className="flex w-full flex-col items-center gap-stack-lg select-none">
        <div className="flex w-full flex-col items-center gap-stack-lg">
          <Typography
            as="h4"
            variant={isActive ? "h3" : "h4"}
            color="primary"
            className="w-full text-center dark:text-text-on-dark-strong font-heading font-bold"
          >
            {item.title}
          </Typography>
          {item.subtitle && (
            <p className="w-full text-center typography-subheading-md font-semibold uppercase tracking-[2.2px] text-text-on-light-strong dark:text-text-on-dark-strong">
              {item.subtitle}
            </p>
          )}
        </div>
        {isActive && item.description && (
          <div className="flex flex-col items-center justify-center self-stretch w-full max-w-[360px] h-[72px] max-h-[72px] overflow-hidden mx-auto gap-[10px]">
            <p className="w-full text-center typography-body-sm sm:typography-body-md text-text-on-light-medium dark:text-text-on-dark-subtle leading-relaxed line-clamp-3">
              {item.description}
            </p>
          </div>
        )}
        {isActive && item.href && (
          <div className="flex flex-col items-center gap-stack-3xl self-center mt-stack-4xl cursor-pointer group/link select-none">
            <span className="typography-button-wide-sm font-semibold uppercase tracking-wider text-text-on-light-strong dark:text-text-on-dark-strong underline underline-offset-4 group-hover/link:text-text-on-light-accent transition-colors duration-200">
              {exploreMoreLabel}
            </span>
            <DynamicIcon
              name="chevron-right"
              className="size-4 rotate-270 text-text-on-light-strong dark:text-text-on-dark-strong group-hover/link:text-text-on-light-accent transition-colors duration-200"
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
      className="w-full bg-base-primary-lower"
      role="region"
      aria-roledescription="carousel"
      aria-label={secondaryAriaLabel ?? sectionTitle ?? "Image carousel"}
      onKeyDown={handleKeyDown}
    >
      <div className="flex flex-col items-center justify-center py-padding-6xl px-padding-lg sm:px-padding-5xl w-full max-w-[1440px] mx-auto">
        {(eyebrow || sectionTitle || sectionLink) && (
          <div className="flex w-full max-w-full flex-col items-center gap-stack-md sm:max-w-[1344px] sm:gap-stack-lg select-none">
            <div className="flex w-full max-w-[320px] flex-col items-center gap-stack-lg sm:max-w-[664px] sm:gap-stack-4xl">
              <div className="flex w-full flex-col items-center gap-stack-md">
                {eyebrow && (
                  <Typography
                    variant="sh2"
                    color="primary"
                    className="w-full text-center dark:text-text-on-dark-strong"
                  >
                    {eyebrow}
                  </Typography>
                )}
                {sectionTitle && (
                  <Typography
                    variant="h2"
                    color="primary"
                    className="w-full text-center dark:text-text-on-dark-strong"
                  >
                    {sectionTitle}
                  </Typography>
                )}
              </div>
              {sectionLink && (
                <a
                  href={sectionLink.href}
                  className="flex flex-col items-center gap-stack-xxs text-center typography-button-wide-sm font-semibold uppercase tracking-wider text-text-on-light-strong dark:text-text-on-dark-strong underline underline-offset-4 cursor-pointer hover:text-text-on-light-accent"
                >
                  {sectionLink.label}
                </a>
              )}
            </div>
          </div>
        )}

        <div
          key={nav.currentIndex}
          className={cn(
            "flex justify-center items-start self-stretch gap-inline-md sm:gap-inline-spotlight-gap transition-transform ease-in-out w-full overflow-hidden",
            (eyebrow || sectionTitle || sectionLink) ? "mt-stack-5xl" : ""
          )}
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

        <div className="flex items-center justify-center mt-stack-3xl">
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
        <div className="flex min-h-[200px] items-center justify-center rounded-md bg-base-secondary-lower px-padding-lg text-center typography-body-sm text-text-on-light-subtle">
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
export default CarouselSpotlight;
