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
      className="group relative block h-[587px] w-[440px] shrink-0 overflow-hidden bg-ink"
    >
      <img
        alt={item.title}
        src={item.imageUrl}
        className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 from-30% to-black/40 to-80%" />
      {item.eyebrow && (
        <p className="absolute left-1/2 top-[85px] -translate-x-1/2 text-center font-sans text-[16px] font-semibold uppercase tracking-[1.6px] text-white">
          {item.eyebrow}
        </p>
      )}
      <div className="absolute bottom-0 left-0 right-0 flex flex-col items-center px-6 py-8">
        <p className="min-w-full text-center font-header text-[72px] font-bold leading-[64px] text-white">
          {item.title}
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
      className="group relative block h-[587px] w-[440px] shrink-0 overflow-hidden bg-ink"
    >
      <img
        alt={item.title}
        src={item.imageUrl}
        className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 from-30% to-black/40 to-80%" />
      {item.badgeLabel && (
        <p className="absolute left-1/2 top-[35px] -translate-x-1/2 font-sans text-[12px] font-semibold uppercase tracking-[1.2px] text-white">
          {item.badgeLabel}
        </p>
      )}
      <div className="absolute bottom-0 left-0 right-0 flex flex-col items-center gap-2 px-6 py-8">
        <p className="min-w-full py-2 text-center font-header text-[72px] font-bold leading-[64px] text-white">
          {item.title}
        </p>
        {item.price != null && (
          <p className="text-center font-sans text-[16px] font-normal text-white/90">
            {prefix} {item.price?.toLocaleString()} {item.currency} {suffix}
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
      className="group relative block h-[587px] shrink-0 overflow-hidden bg-ink"
      style={{ width: item.title.length > 25 ? 892 : 440 }}
    >
      <img
        alt={item.title}
        src={item.imageUrl}
        className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 from-1/2 to-black/60 to-[70%]" />
      {item.eyebrow && (
        <p className="absolute left-1/2 top-[85px] -translate-x-1/2 text-center font-sans text-[14px] font-semibold uppercase tracking-[1.4px] text-white">
          {item.eyebrow}
        </p>
      )}
      <div className="absolute bottom-0 left-0 right-0 flex flex-col items-center gap-3 px-6 py-8 text-center">
        <p className="min-w-full text-center font-header text-[72px] font-bold leading-[64px] text-white">
          {item.title}
        </p>
      </div>
    </a>
  );
}

function ThingsToDoCard({ item }: { item: CarouselItem }) {
  return (
    <a href={item.href ?? "#"} className="group block w-[440px] shrink-0">
      <div className="relative overflow-hidden rounded-lg">
        <img
          alt={item.title}
          src={item.imageUrl}
          className="h-[220px] w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {item.tag && (
          <span className="absolute left-2 top-2 rounded bg-[#e5e8f0] px-2 py-0.5 text-[14px] font-semibold leading-[20px] text-[#475377]">
            {item.tag}
          </span>
        )}
      </div>
      <div className="flex flex-col gap-1 px-1 py-3">
        <div className="flex flex-col gap-1">
          <p className="font-body text-[22px] font-semibold uppercase leading-[36px] tracking-[2.2px] text-[#13213c]">
            {item.title}
          </p>
          {item.description && (
            <p className="font-body text-[16px] font-normal leading-[24px] text-[#13213c]">
              {item.description}
            </p>
          )}
        </div>
        {item.rating && (
          <div className="flex items-center gap-2">
            <DynamicIcon
              name="trip-advisory"
              className="size-6"
              aria-hidden="true"
            />
            <div className="rounded bg-[#90cef1] px-1 py-0.5">
              <span className="text-[16px] font-bold leading-[20px] text-[#13213c]">
                {item.rating}
              </span>
            </div>
          </div>
        )}
      </div>
    </a>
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
}: CarouselProps) {
  const isAutoplay =
    variant === "autoplay-overlay" || variant === "badge-price-overlay";
  const hasArrows = variant === "variable-width" || variant === "things-to-do";

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: isAutoplay,
    align: "start",
    skipSnaps: false,
    slidesToScroll: 1,
  });

  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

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

  const isPausedRef = useRef(false);
  const isVisibleRef = useRef(true);

  useEffect(() => {
    if (!emblaApi || !isAutoplay) return;

    const interval = setInterval(() => {
      if (isPausedRef.current || !isVisibleRef.current) return;
      if (emblaApi.canScrollNext()) {
        emblaApi.scrollNext();
      } else if (variant === "autoplay-overlay") {
        emblaApi.scrollTo(0);
      }
    }, autoplayInterval);

    return () => clearInterval(interval);
  }, [emblaApi, isAutoplay, autoplayInterval, variant]);

  useEffect(() => {
    const container = emblaApi?.containerNode();
    if (!container || !isAutoplay) return;

    const onPointerEnter = () => {
      isPausedRef.current = true;
    };
    const onPointerLeave = () => {
      isPausedRef.current = false;
    };
    const onFocusIn = () => {
      isPausedRef.current = true;
    };
    const onFocusOut = () => {
      isPausedRef.current = false;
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
  }, [emblaApi, isAutoplay]);

  useEffect(() => {
    if (!isAutoplay) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
      },
      { threshold: 0.3 },
    );
    const container = emblaApi?.containerNode();
    if (container) observer.observe(container);
    return () => observer.disconnect();
  }, [emblaApi, isAutoplay]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (!hasArrows) return;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        scrollPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        scrollNext();
      }
    },
    [hasArrows, scrollPrev, scrollNext],
  );

  if (!items.length) {
    return (
      <div className={className}>
        <div className="flex min-h-[200px] items-center justify-center rounded-lg bg-gray-neutral-100 px-6 text-center text-sm text-gray-neutral-500">
          No items to display.
        </div>
      </div>
    );
  }

  const CardComponent =
    variant === "badge-price-overlay" ? BadgeCard : OverlayCard;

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
        "flex flex-col items-center gap-8 px-[48px] py-16",
        className,
      )}
      style={sectionBgStyle}
      role="region"
      aria-roledescription="carousel"
      aria-label={title}
      onKeyDown={handleKeyDown}
      tabIndex={hasArrows ? 0 : undefined}
    >
      <div className="flex w-full max-w-[1344px] flex-col items-center gap-12 py-6">
        <div className="flex w-full max-w-[664px] flex-col items-center gap-8">
          {eyebrow && (
            <p
              className="w-full text-center font-body font-medium text-[22px] leading-[30px] tracking-[2.2px] uppercase"
              style={{ color: titleColor ?? "#13213c" }}
            >
              {eyebrow}
            </p>
          )}
          <p
            className="w-full text-center font-header text-[96px] font-bold leading-[86px]"
            style={{ color: titleColor ?? "#13213C" }}
          >
            <Typography variant="hero" color="ink">
              {title}
            </Typography>
          </p>
        </div>
      </div>

      <div
        className="relative w-full max-w-[1344px] overflow-hidden"
        ref={emblaRef}
      >
        <div className="flex gap-3">
          {items.map((item) =>
            variant === "variable-width" ? (
              <VariableCard key={item.id} item={item} />
            ) : variant === "things-to-do" ? (
              <ThingsToDoCard key={item.id} item={item} />
            ) : (
              <CardComponent key={item.id} item={item} />
            ),
          )}
        </div>
      </div>

      {hasArrows && (
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={scrollPrev}
            disabled={!canScrollPrev}
            aria-label="Previous items"
            className="flex cursor-pointer items-center p-2 disabled:cursor-default disabled:opacity-30"
          >
            <DynamicIcon
              name="arrow-left"
              className="size-6 text-ink"
              aria-hidden="true"
            />
          </button>
          <button
            type="button"
            onClick={scrollNext}
            disabled={!canScrollNext}
            aria-label="Next items"
            className="flex cursor-pointer items-center p-2 disabled:cursor-default disabled:opacity-30"
          >
            <DynamicIcon
              name="arrow-right"
              className="size-6 text-ink"
              aria-hidden="true"
            />
          </button>
        </div>
      )}
    </div>
  );
}
