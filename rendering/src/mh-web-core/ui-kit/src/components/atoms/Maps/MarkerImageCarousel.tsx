/* eslint-disable @next/next/no-img-element */
"use client";

import React from "react";
import { DynamicIcon } from "../../../assets/icons/DynamicIcon";
import type { MarkerImage } from "./maps.types";

type MarkerImageCarouselProps = {
  images: MarkerImage[];
  hotelName?: string;
  noImageAvailableLabel?: string;
  previousImageLabel?: string;
  nextImageLabel?: string;
};

export const MarkerImageCarousel = React.memo(function MarkerImageCarousel({
  images,
  hotelName,
  noImageAvailableLabel,
  previousImageLabel,
  nextImageLabel,
}: MarkerImageCarouselProps) {
  const [activeImageIndex, setActiveImageIndex] = React.useState(0);
  const [isHovered, setIsHovered] = React.useState(false);

  const hasImages = images.length > 0;
  const showControls = images.length > 1;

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

  if (!hasImages) {
    return (
      <div className="flex size-full items-center justify-center bg-gray-neutral-100 text-sm text-gray-neutral-500">
        {noImageAvailableLabel}
      </div>
    );
  }

  return (
    <div
      className="relative size-full overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <img
        src={images[activeImageIndex].url}
        alt={images[activeImageIndex].alt ?? `${hotelName ?? "Property"} view`}
        className="size-full object-cover transition-transform duration-700 hover:scale-[1.02]"
        loading="lazy"
      />

      {showControls && (
        <div
          className={`absolute inset-x-0 top-1/2 -translate-y-1/2 flex items-center justify-between px-2 transition-opacity duration-300 ${
            isHovered ? "opacity-100" : "opacity-0"
          }`}
        >
          <button
            type="button"
            onClick={handlePrevImage}
            className="flex size-8 items-center justify-center bg-black/40 hover:bg-black/60 text-white"
            aria-label={previousImageLabel}
          >
            <DynamicIcon
              name="arrow-left"
              className="size-4 text-white"
              aria-hidden
            />
          </button>
          <button
            type="button"
            onClick={handleNextImage}
            className="flex size-8 items-center justify-center bg-black/40 hover:bg-black/60 text-white"
            aria-label={nextImageLabel}
          >
            <DynamicIcon
              name="arrow-right"
              className="size-4 text-white"
              aria-hidden
            />
          </button>
        </div>
      )}
    </div>
  );
});
