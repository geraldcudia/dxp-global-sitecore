"use client";

/* eslint-disable @next/next/no-img-element -- Internal UI Kit components utilize standard HTML img elements for maximum portability and standard CMS field bindings */

import React, { useCallback } from "react";
import { DynamicIcon } from "../../../assets/icons/DynamicIcon";
import { cn } from "../../../lib/utils";
import { useCarouselNavigation } from "../shared/useCarouselNavigation";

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
  const w = item.imageWidth ?? defaultWidth;
  const h = item.imageHeight ?? defaultHeight;

  return (
    <div
      className="relative overflow-hidden"
      style={{ width: w, maxWidth: "100%", aspectRatio: `${w} / ${h}` }}
    >
      {item.imageUrl ? (
        <img
          alt={item.title}
          src={item.imageUrl}
          className="absolute inset-0 size-full object-cover"
          loading="lazy"
        />
      ) : (
        <div className="absolute inset-0 size-full" />
      )}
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
  textWhite = false,
}: {
  currentIndex: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
  isFirst: boolean;
  isLast: boolean;
  textWhite?: boolean;
}) {
  const textColor = textWhite ? "text-white" : "text-ink";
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
        aria-label="Previous item"
        className="flex cursor-pointer items-center p-2 disabled:cursor-default disabled:opacity-30"
      >
        <DynamicIcon
          name="arrow-left"
          className={`size-6 ${textColor}`}
          aria-hidden="true"
        />
      </button>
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
      <button
        type="button"
        onClick={onNext}
        disabled={isLast}
        aria-label="Next item"
        className="flex cursor-pointer items-center p-2 disabled:cursor-default disabled:opacity-30"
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

function SplitLayout({
  items,
  backgroundImage,
  leftRatio = 50,
}: {
  items: CarouselSpotlightItem[];
  backgroundImage?: string;
  leftRatio?: number;
}) {
  const nav = useCarouselNavigation({ totalItems: items.length });
  const current = items[nav.currentIndex];
  const hasBackground = !!backgroundImage;
  const ratio = leftRatio / 100;

  const sectionContent = (
    <div
      className="flex gap-3 w-full min-h-[440px]"
      role="region"
      aria-roledescription="carousel"
      aria-label="Property showcase"
    >
      <div
        className="flex items-center justify-center overflow-hidden"
        style={{ width: `${ratio * 100}%` }}
      >
        <SplitVisual item={current} defaultWidth={660} defaultHeight={440} />
      </div>
      <div className="flex px-10" style={{ width: `${(1 - ratio) * 100}%` }}>
        <div className="flex w-full max-w-[571px] flex-col mx-auto h-full">
          {current.subtitle && (
            <p
              className={cn(
                "text-center font-sans text-[16px] font-semibold uppercase tracking-[1.6px]",
                hasBackground ? "text-white" : "text-ink",
              )}
            >
              {current.subtitle}
            </p>
          )}
          <div className="flex flex-1 items-center justify-center">
            <div className="flex flex-col items-center gap-8">
              {current.descriptionHeading && (
                <p
                  className={cn(
                    "text-center font-sans text-[30px] font-bold uppercase tracking-[3px]",
                    hasBackground ? "text-white" : "text-ink",
                  )}
                >
                  {current.descriptionHeading}
                </p>
              )}
              {current.descriptionSubtext && (
                <p
                  className={cn(
                    "text-center font-sans text-[16px] font-normal leading-6",
                    hasBackground ? "text-white" : "text-ink",
                  )}
                >
                  {current.descriptionSubtext}
                </p>
              )}
              {current.href && (
                <a
                  href={current.href}
                  className={cn(
                    "flex flex-col items-center gap-0.5 text-center font-sans text-[14px] font-medium uppercase tracking-[1.4px] underline-offset-2 hover:underline",
                    hasBackground ? "text-white" : "text-ink",
                  )}
                >
                  {current.ctaLabel || "discover more"}
                </a>
              )}
            </div>
          </div>
          <div className="flex justify-center py-4">
            <Navigation
              currentIndex={nav.currentIndex}
              total={nav.total}
              onPrev={nav.goToPrev}
              onNext={nav.goToNext}
              isFirst={nav.isFirst}
              isLast={nav.isLast}
              textWhite={hasBackground}
            />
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
        <div className="relative flex flex-col gap-10 px-[48px] py-16 max-w-[1344px] mx-auto w-full">
          {sectionContent}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-10 px-[48px] py-16 max-w-[1344px] mx-auto w-full">
      {sectionContent}
    </div>
  );
}

function SpotlightCard({
  item,
  isActive,
}: {
  item: CarouselSpotlightItem;
  isActive: boolean;
}) {
  const imageHeight = isActive ? 400 : 293;

  return (
    <div
      className="relative flex shrink-0 flex-col"
      style={{ width: 440 }}
      role="group"
      aria-roledescription="slide"
      aria-label={`${item.title}${isActive ? " (current)" : ""}`}
    >
      <div
        className="w-full shrink-0 overflow-hidden transition-[height] duration-500 ease-in-out"
        style={{ height: imageHeight }}
      >
        {item.imageUrl ? (
          <img
            alt={item.title}
            src={item.imageUrl}
            className="size-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="size-full bg-gray-neutral-200" />
        )}
      </div>
      <div className="flex w-full flex-col items-start gap-3 px-10 pt-3">
        <div className="flex w-full flex-col items-start gap-2">
          <p className="w-full text-center font-header text-[72px] font-bold leading-[64px] text-ink">
            {item.title}
          </p>
          {item.subtitle && (
            <p className="w-full text-center font-sans text-[22px] font-semibold uppercase tracking-[2.2px] text-ink">
              {item.subtitle}
            </p>
          )}
        </div>
        {isActive && item.description && (
          <p className="w-full text-center font-sans text-[16px] font-normal leading-6 text-ink">
            {item.description}
          </p>
        )}
        {isActive && item.href && (
          <div className="flex flex-col items-center gap-2 self-center">
            <p className="font-sans text-[14px] font-medium uppercase tracking-[1.4px] text-ink">
              Explore more
            </p>
            <DynamicIcon
              name="chevron-down"
              className="size-4 text-ink"
              aria-hidden="true"
            />
          </div>
        )}
      </div>
    </div>
  );
}

function SpotlightLayout({
  items,
  eyebrow,
  sectionTitle,
  sectionLink,
}: {
  items: CarouselSpotlightItem[];
  eyebrow?: string;
  sectionTitle?: string;
  sectionLink?: { label: string; href: string };
}) {
  const nav = useCarouselNavigation({
    totalItems: items.length,
    loop: true,
    initialIndex: 0,
  });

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
      className="flex flex-col items-center gap-10 px-[48px] py-16"
      role="region"
      aria-roledescription="carousel"
      aria-label={sectionTitle ?? "Image carousel"}
      onKeyDown={handleKeyDown}
    >
      {(eyebrow || sectionTitle || sectionLink) && (
        <div className="flex w-full max-w-[1344px] flex-col items-center gap-8 py-6">
          <div className="flex w-full max-w-[664px] flex-col items-center gap-8">
            <div className="flex w-full flex-col items-start gap-2">
              {eyebrow && (
                <p className="w-full text-center font-sans text-[22px] font-medium uppercase tracking-[2.2px] text-ink">
                  {eyebrow}
                </p>
              )}
              {sectionTitle && (
                <p className="w-full text-center font-header text-[96px] font-bold leading-[86px] text-ink">
                  {sectionTitle}
                </p>
              )}
            </div>
            {sectionLink && (
              <a
                href={sectionLink.href}
                className="flex flex-col items-center gap-0.5 text-center font-sans text-[14px] font-medium uppercase tracking-[1.4px] text-ink underline-offset-2 hover:underline"
              >
                {sectionLink.label}
              </a>
            )}
          </div>
        </div>
      )}

      <div className="w-[940px] max-w-full overflow-hidden">
        <div
          key={nav.currentIndex}
          className="flex gap-6 transition-transform duration-500 ease-in-out"
          style={{ transform: "translateX(-220px)" }}
        >
          {visibleItems.map((item) => (
            <SpotlightCard
              key={item.id}
              item={item}
              isActive={item.id === items[nav.currentIndex].id}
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
}: CarouselSpotlightProps) {
  if (!items.length) {
    return (
      <div className={className}>
        <div className="flex min-h-[200px] items-center justify-center rounded-lg bg-gray-neutral-100 px-6 text-center text-sm text-gray-neutral-500">
          No items to display.
        </div>
      </div>
    );
  }

  if (layout === "split") {
    return (
      <SplitLayout
        items={items}
        backgroundImage={backgroundImage}
        leftRatio={leftRatio}
      />
    );
  }

  return (
    <SpotlightLayout
      items={items}
      eyebrow={eyebrow}
      sectionTitle={sectionTitle}
      sectionLink={sectionLink}
    />
  );
}
