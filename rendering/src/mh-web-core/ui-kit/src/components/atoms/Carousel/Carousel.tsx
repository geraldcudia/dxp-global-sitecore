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
      className="group relative block h-[400px] w-[280px] shrink-0 overflow-hidden bg-base-brand sm:h-[587px] sm:w-[440px] rounded-md"
    >
      <img
        alt={item.title}
        src={item.imageUrl}
        className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-base-scrim-x-light from-30% to-base-scrim-medium to-80%" />
      {item.eyebrow && (
        <div className="absolute left-1/2 top-padding-xl -translate-x-1/2 text-center text-text-on-dark-strong sm:top-padding-4xl select-none">
          <Typography variant="sh4">{item.eyebrow}</Typography>
        </div>
      )}
      <div className="absolute bottom-0 left-0 right-0 flex flex-col items-center px-padding-lg py-padding-2xl sm:px-padding-xl sm:py-padding-3xl select-none">
        <p className="min-w-full text-center text-text-on-dark-strong">
          <Typography variant="h3" as="span">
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
      className="group relative block h-[400px] w-[280px] shrink-0 overflow-hidden bg-base-brand sm:h-[587px] sm:w-[440px] rounded-md"
    >
      <img
        alt={item.title}
        src={item.imageUrl}
        className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-base-scrim-x-light from-30% to-base-scrim-medium to-80%" />
      {item.badgeLabel && (
        <div className="absolute left-1/2 top-padding-md -translate-x-1/2 text-center text-text-on-dark-strong sm:top-[35px] select-none">
          <Typography variant="sh4">{item.badgeLabel}</Typography>
        </div>
      )}
      <div className="absolute bottom-0 left-0 right-0 flex flex-col items-center gap-stack-xxs px-padding-lg py-padding-2xl sm:px-padding-xl sm:py-padding-3xl select-none">
        <p className="min-w-full py-padding-2xs text-center text-text-on-dark-strong">
          <Typography variant="h3" as="span">
            {item.title}
          </Typography>
        </p>
        {item.price != null && (
          <p className="flex items-center justify-center gap-inline-xs font-sans text-xs sm:typography-body-sm font-medium text-text-on-dark-subtle">
            {prefix}
            <Typography variant="body-l" as="span" className="text-text-on-dark-strong">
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
  let w = item.imageWidth;
  let h = item.imageHeight;

  if (!w || !h) {
    try {
      const url = new URL(item.imageUrl);
      const wQuery = url.searchParams.get("w") || url.searchParams.get("width") || url.searchParams.get("mw");
      const hQuery = url.searchParams.get("h") || url.searchParams.get("height") || url.searchParams.get("mh");
      if (wQuery) {
        const parsedW = parseInt(wQuery, 10);
        if (!isNaN(parsedW)) w = parsedW;
      }
      if (hQuery) {
        const parsedH = parseInt(hQuery, 10);
        if (!isNaN(parsedH)) h = parsedH;
      }
    } catch {
      // Ignore URL parsing errors
    }
  }

  // Fallbacks to standard aspect ratio of portrait cards if not found
  const aspect = w && h ? w / h : 440 / 587;

  // Calculate dynamic widths based on standard heights
  const mobileWidth = Math.round(400 * aspect);
  const desktopWidth = Math.round(587 * aspect);

  return (
    <a
      href={item.href ?? "#"}
      className="group relative block h-[400px] w-[var(--card-width-mobile)] shrink-0 overflow-hidden bg-base-brand sm:h-[587px] sm:w-[var(--card-width-desktop)] rounded-md"
      style={{
        "--card-width-mobile": `${mobileWidth}px`,
        "--card-width-desktop": `${desktopWidth}px`,
      } as React.CSSProperties}
    >
      <img
        alt={item.title}
        src={item.imageUrl}
        className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-base-scrim-x-light from-1/2 to-base-scrim-medium to-[70%]" />
      {item.eyebrow && (
        <div className="absolute left-1/2 top-padding-xl -translate-x-1/2 text-center text-text-on-dark-strong sm:top-padding-4xl select-none">
          <Typography variant="sh4">{item.eyebrow}</Typography>
        </div>
      )}
      <div className="absolute bottom-0 left-0 right-0 flex flex-col items-center gap-stack-lg px-padding-lg py-padding-2xl text-center sm:px-padding-xl sm:py-padding-3xl select-none">
        <p className="min-w-full text-center text-text-on-dark-strong">
          <Typography variant="h3" color="white" as="span">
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
      <div className="relative overflow-hidden rounded-md">
        <img
          alt={item.title}
          src={item.imageUrl}
          className="h-[160px] w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-[220px]"
          loading="lazy"
        />
        {item.tag && (
          <span className="absolute left-padding-xs top-padding-xs rounded bg-base-highlight-lower px-padding-xs py-padding-3xs typography-body-xs font-semibold text-text-on-light-strong select-none">
            {item.tag}
          </span>
        )}
      </div>
      <div className="flex flex-col gap-stack-xxs px-padding-3xs py-padding-md">
        <div className="flex flex-col gap-stack-xxs">
          <p className="typography-subheading-lg font-bold text-text-on-light-strong uppercase tracking-wide">
            {item.title}
          </p>
          {item.description && (
            <p className="typography-body-sm text-text-on-light-subtle">
              {item.description}
            </p>
          )}
        </div>
        {item.rating && (
          <div className="flex items-center gap-inline-md select-none mt-spacing-stack-xxs">
            <DynamicIcon
              name="trip-advisory"
              className="size-5 sm:size-6 text-text-on-light-strong"
              aria-hidden="true"
            />
            <div className="rounded bg-base-highlight-medium px-padding-xs py-padding-3xs flex items-center justify-center shrink-0">
              <span className="typography-body-sm font-bold text-text-on-light-strong leading-none">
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
      className={cn("flex items-center gap-inline-md", className)}
      role="tablist"
      aria-label="Slide indicators"
    >
      {Array.from({ length: total }).map((_, index) => (
        <div
          key={index}
          className={cn(
            "h-1 rounded-full transition-all duration-300",
            index === currentIndex
              ? "w-8 bg-base-brand dark:bg-text-on-dark-strong"
              : "w-2 bg-ui-muted dark:bg-text-on-dark-muted",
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
    variant === "primary" || variant === "tertiary" ? "autoplay" : "arrows";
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
      } else if (variant === "primary") {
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
        <div className="flex min-h-[200px] items-center justify-center rounded-md bg-base-secondary-lower px-padding-lg text-center typography-body-sm text-text-on-light-subtle">
          {emptyStateText}
        </div>
      </div>
    );
  }

  const CardComponent = variant === "tertiary" ? BadgeCard : OverlayCard;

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
        "flex flex-col items-center gap-stack-lg sm:gap-stack-xl px-padding-lg py-padding-4xl sm:px-padding-5xl sm:py-padding-6xl",
        className,
      )}
      style={sectionBgStyle}
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel ?? title}
      onKeyDown={handleKeyDown}
      tabIndex={hasArrows ? 0 : undefined}
    >
      <div className="flex w-full max-w-full flex-col items-center gap-stack-lg py-padding-xs sm:max-w-[1344px] sm:gap-stack-xl sm:py-padding-md">
        <div className="flex w-full max-w-[320px] flex-col items-center gap-stack-xs sm:max-w-[664px] sm:gap-stack-md">
          {eyebrow && (
            <Typography
              variant="sh3"
              color={titleColor ? "inherit" : "primary"}
              className="w-full text-center"
              style={titleColor ? { color: titleColor } : undefined}
            >
              {eyebrow}
            </Typography>
          )}
          <Typography
            variant="h2"
            color={titleColor ? "inherit" : "primary"}
            className="w-full text-center"
            style={titleColor ? { color: titleColor } : undefined}
          >
            {title}
          </Typography>
        </div>
      </div>

      <div
        className="scrollbar-hide relative w-full overflow-hidden px-padding-xl sm:px-0 sm:w-full sm:max-w-[1344px]"
        ref={emblaRef}
      >
        <div className="flex">
          {items.map((item, index) => (
            <div
              key={item.id || index}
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
              {variant === "secondary" ? (
                <VariableCard item={item} />
              ) : variant === "quaternary" ? (
                <ThingsToDoCard item={item} />
              ) : (
                <CardComponent item={item} />
              )}
            </div>
          ))}
        </div>
      </div>

      {hasArrows && (
        <div className="flex items-center gap-inline-md">
          <button
            type="button"
            onClick={scrollPrev}
            disabled={!canScrollPrev}
            aria-label={previousLabel}
            className="flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center p-padding-2xs disabled:cursor-default disabled:opacity-30"
          >
            <DynamicIcon
              name="arrow-forward"
              className="rotate-180 size-3.5 text-base-brand dark:text-text-on-dark-strong"
              aria-hidden="true"
            />
          </button>
          {showCounter && (
            <span
              className="typography-body-sm font-medium text-text-on-light-strong dark:text-text-on-dark-strong select-none"
              aria-live="polite"
            >
              <Typography variant="body-m" as="span">
                {currentSlide + 1} / {items.length}
              </Typography>
            </span>
          )}
          <button
            type="button"
            onClick={scrollNext}
            disabled={!canScrollNext}
            aria-label={nextLabel}
            className="flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center p-padding-2xs disabled:cursor-default disabled:opacity-30"
          >
            <DynamicIcon
              name="arrow-forward"
              className="size-3.5 text-base-brand dark:text-text-on-dark-strong"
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
