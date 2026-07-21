"use client";

/* eslint-disable @next/next/no-img-element -- Internal UI Kit components utilize standard HTML img elements for maximum portability and standard CMS field bindings */

import React, { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { cn } from "../../../lib/utils";
import { DynamicIcon } from "../../../assets/icons/DynamicIcon";

import type { CarouselProps, CarouselItem } from "./Carousel.types";
import { Typography } from "../Typography/typography";

function OverlayCard({ item }: { item: CarouselItem }) {
  return (
    <a
      href={item.href ?? "#"}
      className="group relative block h-[400px] w-[280px] shrink-0 overflow-hidden bg-brand-1000 sm:h-[587px] sm:w-[440px]"
    >
      <img
        alt={item.title}
        src={item.imageUrl}
        className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 from-30% to-black/40 to-80%" />
      {item.eyebrow && (
        <p className="absolute left-1/2 top-[28px] -translate-x-1/2 text-center text-white sm:top-[48px]">
          <Typography variant="sh4-responsive">{item.eyebrow}</Typography>
        </p>
      )}
      <div className="absolute bottom-0 left-0 right-0 flex flex-col items-center px-4 py-6 sm:px-6 sm:py-8">
        <p className="min-w-full text-center text-white">
          <Typography variant="h3-responsive" as="span">
            {item.title}
          </Typography>
        </p>
      </div>
    </a>
  );
}

function BadgeCard({ item }: { item: CarouselItem }) {
  const prefix = item.priceLabelPrefix ?? "From";
  const suffix = item.priceLabelSuffix ?? "/ night";

  return (
    <a
      href={item.href ?? "#"}
      className="group relative block h-[400px] w-[280px] shrink-0 overflow-hidden bg-brand-1000 sm:h-[587px] sm:w-[440px]"
    >
      <img
        alt={item.title}
        src={item.imageUrl}
        className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 from-30% to-black/40 to-80%" />
      {item.badgeLabel && (
        <p className="absolute left-1/2 top-[12px] -translate-x-1/2 text-center text-white sm:top-[35px]">
          <Typography variant="sh4-responsive">{item.badgeLabel}</Typography>
        </p>
      )}
      <div className="absolute bottom-0 left-0 right-0 flex flex-col items-center gap-2 px-4 py-6 sm:px-6 sm:py-8">
        <p className="min-w-full py-2 text-center text-white">
          <Typography variant="h3-responsive" as="span">
            {item.title}
          </Typography>
        </p>
        {item.price != null && (
          <p className="flex items-center justify-center gap-1 font-sans text-[14px] font-medium leading-[20px] text-white/90 sm:text-[16px]">
            {prefix}
            <Typography variant="body-l" as="span">
              {item.price?.toLocaleString()}
            </Typography>
            {item.currency} {suffix}
          </p>
        )}
      </div>
    </a>
  );
}

function VariableCard({ item }: { item: CarouselItem }) {
  return (
    <a
      href={item.href ?? "#"}
      className="group relative block h-[400px] w-[280px] shrink-0 overflow-hidden bg-brand-1000 sm:h-[587px] sm:w-[440px]"
    >
      <img
        alt={item.title}
        src={item.imageUrl}
        className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 from-1/2 to-black/60 to-[70%]" />
      {item.eyebrow && (
        <p className="absolute left-1/2 top-[28px] -translate-x-1/2 text-center text-white sm:top-[48px]">
          <Typography variant="sh4-responsive">{item.eyebrow}</Typography>
        </p>
      )}
      <div className="absolute bottom-0 left-0 right-0 flex flex-col items-center gap-3 px-4 py-6 text-center sm:px-6 sm:py-8">
        <p className="min-w-full text-center text-white">
          <Typography variant="h3-responsive" color="white" as="span">
            {item.title}
          </Typography>
        </p>
      </div>
    </a>
  );
}

function ThingsToDoCard({ item }: { item: CarouselItem }) {
  return (
    <a
      href={item.href ?? "#"}
      className="group block w-[280px] shrink-0 sm:w-[440px]"
    >
      <div className="relative overflow-hidden rounded-lg">
        <img
          alt={item.title}
          src={item.imageUrl}
          className="h-[160px] w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-[220px]"
          loading="lazy"
        />
        {item.tag && (
          <span className="absolute left-2 top-2 rounded bg-brand-200 px-2 py-0.5 text-[12px] font-semibold leading-[18px] text-brand-700 dark:bg-brand-800 dark:text-brand-200 sm:text-[14px] sm:leading-[20px]">
            {item.tag}
          </span>
        )}
      </div>
      <div className="flex flex-col gap-1 px-1 py-3">
        <div className="flex flex-col gap-1">
          <p className="font-body text-[16px] font-semibold uppercase leading-[24px] tracking-[1.6px] text-brand-1000 dark:text-white sm:text-[22px] sm:leading-[36px] sm:tracking-[2.2px]">
            {item.title}
          </p>
          {item.description && (
            <p className="font-body text-[14px] font-normal leading-[20px] text-brand-1000 dark:text-white sm:text-[16px] sm:leading-[24px]">
              {item.description}
            </p>
          )}
        </div>
        {item.rating && (
          <div className="flex items-center gap-2">
            <DynamicIcon
              name="trip-advisory"
              className="size-5 sm:size-6"
              aria-hidden="true"
            />
            <div className="rounded bg-blue-200 px-1 py-0.5 dark:bg-blue-800">
              <span className="text-[14px] font-bold leading-[20px] text-brand-1000 dark:text-white sm:text-[16px]">
                {item.rating}
              </span>
            </div>
          </div>
        )}
      </div>
    </a>
  );
}

function DotsIndicator({
  total,
  currentIndex,
  className,
}: {
  total: number;
  currentIndex: number;
  className?: string;
}) {
  return (
    <div
      className={cn("flex items-center gap-2", className)}
      role="tablist"
      aria-label="Slide indicators"
    >
      {Array.from({ length: total }).map((_, index) => (
        <div
          key={index}
          className={cn(
            "h-1 rounded-full transition-all duration-300",
            index === currentIndex
              ? "w-8 bg-brand-1000 dark:bg-white"
              : "w-2 bg-brand-300 dark:bg-white/40",
          )}
          role="tab"
          aria-selected={index === currentIndex}
          aria-label={`Slide ${index + 1}`}
        />
      ))}
    </div>
  );
}

export function Carousel({
  variant,
  title,
  eyebrow,
  items,
  className,
  autoplayInterval = 4000,
  background,
  titleColor,
  sliderMode,
  ariaLabel,
  emptyStateText = "No items to display.",
  previousLabel = "Previous items",
  nextLabel = "Next items",
  onSlideChange,
  onItemClick,
  onAutoplayPause,
  onAutoplayResume,
  showCounter = false,
}: CarouselProps) {
  // Determine effective slider mode (prop override or variant default)
  const defaultMode =
    variant === "discovery-carousel" || variant === "offers-showcase"
      ? "autoplay"
      : "arrows";
  const effectiveMode = sliderMode ?? defaultMode;

  const isAutoplay = effectiveMode === "autoplay";
  const hasArrows = effectiveMode === "arrows";
  const hasDots = effectiveMode === "dots";

  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const effectiveAutoplay = isAutoplay && !prefersReducedMotion;

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: effectiveAutoplay,
    align: "start",
    skipSnaps: false,
    slidesToScroll: 1,
  });

  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const updateButtons = (api: typeof emblaApi) => {
      setCanScrollPrev(api.canScrollPrev());
      setCanScrollNext(api.canScrollNext());
    };
    updateButtons(emblaApi);
    emblaApi.on("select", updateButtons);
    emblaApi.on("reInit", updateButtons);
    return () => {
      emblaApi.off("select", updateButtons);
      emblaApi.off("reInit", updateButtons);
    };
  }, [emblaApi]);

  const currentIndexRef = useRef(0);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => {
      const idx = emblaApi.selectedScrollSnap();
      if (idx !== currentIndexRef.current) {
        currentIndexRef.current = idx;
        setCurrentSlide(idx);
        onSlideChange?.(idx);
      }
    };
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSlideChange]);

  const isPausedRef = useRef(false);
  const isVisibleRef = useRef(true);

  useEffect(() => {
    if (!emblaApi || !effectiveAutoplay) return;

    const interval = setInterval(() => {
      if (isPausedRef.current || !isVisibleRef.current) return;
      if (emblaApi.canScrollNext()) {
        emblaApi.scrollNext();
      } else if (variant === "discovery-carousel") {
        emblaApi.scrollTo(0);
      }
    }, autoplayInterval);

    return () => clearInterval(interval);
  }, [emblaApi, effectiveAutoplay, autoplayInterval, variant]);

  useEffect(() => {
    const container = emblaApi?.containerNode();
    if (!container || !effectiveAutoplay) return;

    const onPointerEnter = () => {
      isPausedRef.current = true;
      onAutoplayPause?.();
    };
    const onPointerLeave = () => {
      isPausedRef.current = false;
      onAutoplayResume?.();
    };
    const onFocusIn = () => {
      isPausedRef.current = true;
      onAutoplayPause?.();
    };
    const onFocusOut = () => {
      isPausedRef.current = false;
      onAutoplayResume?.();
    };

    container.addEventListener("pointerenter", onPointerEnter);
    container.addEventListener("pointerleave", onPointerLeave);
    container.addEventListener("focusin", onFocusIn);
    container.addEventListener("focusout", onFocusOut);

    return () => {
      container.removeEventListener("pointerenter", onPointerEnter);
      container.removeEventListener("pointerleave", onPointerLeave);
      container.removeEventListener("focusin", onFocusIn);
      container.removeEventListener("focusout", onFocusOut);
    };
  }, [emblaApi, effectiveAutoplay, onAutoplayPause, onAutoplayResume]);

  useEffect(() => {
    if (!effectiveAutoplay) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
      },
      { threshold: 0.3 },
    );
    const container = emblaApi?.containerNode();
    if (container) observer.observe(container);
    return () => observer.disconnect();
  }, [emblaApi, effectiveAutoplay]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (hasArrows || hasDots) {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          scrollPrev();
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          scrollNext();
        }
      }
    },
    [hasArrows, hasDots, scrollPrev, scrollNext],
  );

  if (!items.length) {
    return (
      <div className={className}>
        <div className="flex min-h-[200px] items-center justify-center rounded-lg bg-gray-neutral-100 px-6 text-center text-sm text-gray-neutral-500 dark:bg-gray-neutral-800 dark:text-gray-neutral-400">
          {emptyStateText}
        </div>
      </div>
    );
  }

  const CardComponent = variant === "offers-showcase" ? BadgeCard : OverlayCard;

  const sectionBgStyle: React.CSSProperties | undefined = background
    ? background.startsWith("http://") ||
      background.startsWith("https://") ||
      background.startsWith("/")
      ? {
          backgroundImage: `url(${background})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }
      : { backgroundColor: background }
    : undefined;

  return (
    <div
      className={cn(
        "flex flex-col items-center gap-6 px-4 py-10 sm:gap-8 sm:px-[48px] sm:py-16",
        className,
      )}
      style={sectionBgStyle}
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel ?? title}
      onKeyDown={handleKeyDown}
      tabIndex={hasArrows ? 0 : undefined}
    >
      <div className="flex w-full max-w-full flex-col items-center gap-8 py-4 sm:max-w-[1344px] sm:gap-12 sm:py-6">
        <div className="flex w-full max-w-[320px] flex-col items-center gap-4 sm:max-w-[664px] sm:gap-8">
          {eyebrow && (
            <Typography
              variant="sh4"
              color={titleColor ? "inherit" : "primary"}
              className="w-full text-center text-[14px] font-medium uppercase tracking-[1.4px] sm:text-[22px] sm:tracking-[2.2px]"
              style={titleColor ? { color: titleColor } : undefined}
            >
              {eyebrow}
            </Typography>
          )}
          <Typography
            variant="h3"
            color={titleColor ? "inherit" : "primary"}
            className="w-full text-center text-[40px] leading-[36px] sm:text-[96px] sm:leading-[86px]"
            style={titleColor ? { color: titleColor } : undefined}
          >
            {title}
          </Typography>
        </div>
      </div>

      <div
        className="scrollbar-hide relative w-full overflow-hidden px-5 sm:px-0 sm:w-full sm:max-w-[1344px]"
        ref={emblaRef}
      >
        <div className="flex">
          {items.map((item, index) => (
            <div
              key={item.id}
              className="mr-1 sm:mr-3"
              onClick={() => onItemClick?.(item, index)}
              role={onItemClick ? "button" : undefined}
              tabIndex={onItemClick ? 0 : undefined}
              onKeyDown={
                onItemClick
                  ? (e: React.KeyboardEvent) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        onItemClick(item, index);
                      }
                    }
                  : undefined
              }
            >
              {variant === "destination-showcase" ? (
                <VariableCard item={item} />
              ) : variant === "activity-guide-carousel" ? (
                <ThingsToDoCard item={item} />
              ) : (
                <CardComponent item={item} />
              )}
            </div>
          ))}
        </div>
      </div>

      {hasArrows && (
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={scrollPrev}
            disabled={!canScrollPrev}
            aria-label={previousLabel}
            className="flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center p-2 disabled:cursor-default disabled:opacity-30"
          >
            <DynamicIcon
              name="arrow-forward"
              className="rotate-180 size-3.5 text-brand-1000 dark:text-white"
              aria-hidden="true"
            />
          </button>
          {showCounter && (
            <span
              className="font-sans text-sm font-medium text-brand-1000 dark:text-white"
              aria-live="polite"
            >
              <Typography variant="body-m">
                {currentSlide + 1} / {items.length}
              </Typography>
            </span>
          )}
          <button
            type="button"
            onClick={scrollNext}
            disabled={!canScrollNext}
            aria-label={nextLabel}
            className="flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center p-2 disabled:cursor-default disabled:opacity-30"
          >
            <DynamicIcon
              name="arrow-forward"
              className="size-3.5 text-brand-1000 dark:text-white"
              aria-hidden="true"
            />
          </button>
        </div>
      )}

      {hasDots && (
        <DotsIndicator
          total={items.length}
          currentIndex={currentSlide}
          className="justify-center"
        />
      )}
    </div>
  );
}
