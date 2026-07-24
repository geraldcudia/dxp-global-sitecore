"use client";

/* eslint-disable @next/next/no-img-element -- Internal UI Kit components utilize standard HTML img elements for maximum portability and standard CMS field bindings */

import React, { useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { cn } from "../../../lib/utils";
import { DynamicIcon } from "../../../assets/icons/DynamicIcon";

export interface HeroItem {
  mediaType?: "Image" | "Video" | "GIF" | string;
  image?: {
    src?: string;
    alt?: string;
  };
  gif?: {
    src?: string;
    alt?: string;
  };
  video?: {
    src?: string;
    extension?: string;
    mimeType?: string;
  };
  videoPosterImage?: {
    src?: string;
    alt?: string;
  };
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  primaryCTA?: React.ReactNode;
  secondaryCTA?: React.ReactNode;
  autoPlay?: boolean;
  mute?: boolean;
  loop?: boolean;
  showControls?: boolean;
}

export interface HeroProps {
  items?: HeroItem[];
  className?: string;
  children?: React.ReactNode;
}

export function Hero({ items = [], className, children }: HeroProps) {
  const isMultiple = items.length > 1;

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

  if (!items || items.length === 0) {
    return null;
  }

  const renderMedia = (item: HeroItem) => {
    const mediaType = item.mediaType?.toLowerCase() || "image";

    if (mediaType === "video" && item.video?.src) {
      return (
        <video
          src={item.video.src}
          poster={item.videoPosterImage?.src}
          autoPlay={item.autoPlay !== false}
          muted={item.mute !== false}
          loop={item.loop !== false}
          controls={item.showControls === true}
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
        />
      );
    }

    if (mediaType === "gif" && item.gif?.src) {
      return (
        <img
          src={item.gif.src}
          alt={item.gif.alt || ""}
          className="absolute inset-0 h-full w-full object-cover"
        />
      );
    }

    // Default to Image
    if (item.image?.src) {
      return (
        <img
          src={item.image.src}
          alt={item.image.alt || ""}
          className="absolute inset-0 h-full w-full object-cover"
        />
      );
    }

    return <div className="absolute inset-0 bg-brand-900" />;
  };

  const renderContentOverlay = (item: HeroItem) => {
    const hasChildren = children !== undefined && children !== null;
    const hasTitle = item.title !== undefined && item.title !== null;
    const hasSubtitle = item.subtitle !== undefined && item.subtitle !== null;
    const hasPrimaryCTA =
      item.primaryCTA !== undefined && item.primaryCTA !== null;
    const hasSecondaryCTA =
      item.secondaryCTA !== undefined && item.secondaryCTA !== null;

    if (
      !hasTitle &&
      !hasSubtitle &&
      !hasPrimaryCTA &&
      !hasSecondaryCTA &&
      !hasChildren
    ) {
      return null;
    }

    return (
      <div
        className="absolute inset-0 z-10 flex flex-col items-center justify-center px-4 py-12 md:p-12 text-center text-white"
        style={{
          background:
            "linear-gradient(0deg, rgba(19, 33, 60, 0.3) 0%, rgba(19, 33, 60, 0.3) 50%, rgba(19, 33, 60, 1) 100%)",
        }}
      >
        <div className="flex flex-col items-center justify-center w-full max-w-[327px] min-h-[256px] md:max-w-[1118px] md:min-h-[232px]">
          {hasTitle && (
            <div
              className={cn(
                "w-full",
                hasSubtitle
                  ? "mb-4"
                  : hasPrimaryCTA || hasSecondaryCTA
                    ? "mb-10"
                    : "",
              )}
            >
              {item.title}
            </div>
          )}
          {hasSubtitle && (
            <div
              className={cn(
                "w-full",
                hasPrimaryCTA || hasSecondaryCTA ? "mb-10" : "",
              )}
            >
              {item.subtitle}
            </div>
          )}
          {(hasPrimaryCTA || hasSecondaryCTA) && (
            <div className="flex flex-wrap items-center justify-center gap-4">
              {item.primaryCTA}
              {item.secondaryCTA}
            </div>
          )}
        </div>
        {hasChildren && (
          <div className="w-full max-w-[1200px] mt-10 md:mt-12 z-20">
            {children}
          </div>
        )}
      </div>
    );
  };

  if (!isMultiple) {
    const item = items[0];
    return (
      <div
        className={cn("relative w-full h-screen overflow-hidden", className)}
      >
        {renderMedia(item)}
        {renderContentOverlay(item)}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative w-full h-screen overflow-hidden group",
        className,
      )}
    >
      {/* Carousel viewport */}
      <div className="w-full h-full overflow-hidden" ref={emblaRef}>
        <div className="flex h-full">
          {items.map((item, index) => (
            <div
              key={index}
              className="relative min-w-0 flex-[0_0_100%] h-full"
            >
              {renderMedia(item)}
              {renderContentOverlay(item)}
            </div>
          ))}
        </div>
      </div>

      {/* Navigation arrows */}
      <button
        type="button"
        aria-label="Previous slide"
        onClick={scrollPrev}
        className={cn(
          "absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20",
          "inline-flex size-12 items-center justify-center rounded-full text-white bg-white/20 backdrop-blur-xs hover:bg-white/30 focus-visible:ring-2 focus-visible:outline-none transition-all cursor-pointer",
        )}
      >
        <DynamicIcon name="arrow-left" className="size-6" />
      </button>

      <button
        type="button"
        aria-label="Next slide"
        onClick={scrollNext}
        className={cn(
          "absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20",
          "inline-flex size-12 items-center justify-center rounded-full text-white bg-white/20 backdrop-blur-xs hover:bg-white/30 focus-visible:ring-2 focus-visible:outline-none transition-all cursor-pointer",
        )}
      >
        <DynamicIcon name="arrow-right" className="size-6" />
      </button>
    </div>
  );
}

Hero.displayName = "Hero";
