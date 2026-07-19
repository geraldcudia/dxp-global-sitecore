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
  onViewRoomRate?: (markerId: string) => void;
  onOutsideClick?: () => void;
};

export const MapMarker = React.memo(function MapMarker({
  marker,
  isActive,
  onClick,
  onViewRoomRate,
  onOutsideClick,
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
      {isActive ? (
        <ExpandedMarker
          marker={marker}
          onViewRoomRate={onViewRoomRate}
          onOutsideClick={onOutsideClick}
        />
      ) : (
        <CompactMarker
          rate={marker.rate ?? ""}
          currencyCode={marker.currencyCode ?? ""}
          isNew={marker.isNew}
        />
      )}
    </AdvancedMarker>
  );
});
