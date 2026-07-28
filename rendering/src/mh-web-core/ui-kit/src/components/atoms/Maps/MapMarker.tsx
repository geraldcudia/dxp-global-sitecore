"use client";

import React from "react";
import { AdvancedMarker } from "@vis.gl/react-google-maps";

import type { MarkerData } from "./maps.types";
import { CompactMarker } from "./CompactMarker";
import { ExpandedMarker } from "./ExpandedMarker";

type MapMarkerProps = {
  marker: MarkerData;
  isActive?: boolean;
  onClick?: (id: string) => void;
  onViewRoomRate?: (id: string) => void;
  onOutsideClick?: () => void;
  perNightLabel?: string;
  viewRoomRateLabel?: string;
  newLabel?: string;
  noImageAvailableLabel?: string;
  previousImageLabel?: string;
  nextImageLabel?: string;
};

export const MapMarker = React.memo(function MapMarker({
  marker,
  isActive = false,
  onClick,
  onViewRoomRate,
  onOutsideClick,
  perNightLabel,
  viewRoomRateLabel,
  newLabel,
  noImageAvailableLabel,
  previousImageLabel,
  nextImageLabel,
}: MapMarkerProps) {
  return (
    <AdvancedMarker
      position={{ lat: marker.latitude, lng: marker.longitude }}
      onClick={() => {
        if (!isActive) {
          onClick?.(marker.id);
        }
      }}
      zIndex={isActive ? 100 : undefined}
    >
      <div className="relative flex flex-col items-center">
        {isActive && (
          <div className="absolute bottom-full mb-3 z-50 hidden md:block">
            <ExpandedMarker
              marker={marker}
              onViewRoomRate={onViewRoomRate}
              onOutsideClick={onOutsideClick}
              isModal={false}
              perNightLabel={perNightLabel}
              viewRoomRateLabel={viewRoomRateLabel}
              noImageAvailableLabel={noImageAvailableLabel}
              previousImageLabel={previousImageLabel}
              nextImageLabel={nextImageLabel}
            />
          </div>
        )}
        <CompactMarker
          rate={marker.rate ?? ""}
          currencyCode={marker.currencyCode ?? ""}
          isNew={marker.isNew}
          hotelName={marker.hotelName}
          isSelected={isActive}
          newLabel={newLabel}
        />
      </div>
    </AdvancedMarker>
  );
});
