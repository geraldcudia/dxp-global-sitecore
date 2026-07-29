"use client";

import React from "react";
import { useMap } from "@vis.gl/react-google-maps";

import { DynamicIcon } from "@mhadm/ui-kit/assets/icons/DynamicIcon";

type ZoomControlsProps = {
  mapZoomControlsLabel?: string;
  zoomInLabel?: string;
  zoomOutLabel?: string;
};

export const ZoomControls = React.memo(function ZoomControls({
  mapZoomControlsLabel,
  zoomInLabel,
  zoomOutLabel,
}: ZoomControlsProps) {
  const map = useMap();

  const handleZoomIn = () => {
    if (map) {
      map.setZoom((map.getZoom() ?? 10) + 1);
    }
  };

  const handleZoomOut = () => {
    if (map) {
      map.setZoom((map.getZoom() ?? 10) - 1);
    }
  };

  return (
    <div
      className="flex flex-col items-center gap-1.5 rounded-full bg-base-brand px-1.5 py-2"
      role="group"
      aria-label={mapZoomControlsLabel}
    >
      <button
        type="button"
        onClick={handleZoomIn}
        aria-label={zoomInLabel}
        className="flex h-7 w-7 items-center justify-center rounded-full bg-white transition-colors hover:bg-gray-neutral-100 active:bg-gray-neutral-200 focus:outline-none focus:ring-2 focus:ring-white/50"
      >
        <DynamicIcon
          name="plus"
          className="h-3 w-3 text-base-brand"
          aria-hidden="true"
        />
      </button>
      <button
        type="button"
        onClick={handleZoomOut}
        aria-label={zoomOutLabel}
        className="flex h-7 w-7 items-center justify-center rounded-full bg-white transition-colors hover:bg-gray-neutral-100 active:bg-gray-neutral-200 focus:outline-none focus:ring-2 focus:ring-white/50"
      >
        <DynamicIcon
          name="minus"
          className="h-3 w-3 text-base-brand"
          aria-hidden="true"
        />
      </button>
    </div>
  );
});
