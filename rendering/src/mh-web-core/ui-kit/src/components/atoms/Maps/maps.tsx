"use client";

import React, { useMemo, useState, useCallback } from "react";
import {
  APIProvider,
  Map,
  MapControl,
  ControlPosition,
} from "@vis.gl/react-google-maps";

import type { MapsProps, MapVariant, MapStyle } from "./maps.types";
import { MapMarker } from "./MapMarker";
import { ZoomControls } from "./ZoomControls";
import { ExpandedMarker } from "./ExpandedMarker";

const MAP_STYLES: Record<MapVariant, MapStyle[] | undefined> = {
  light: undefined,
  dark: [
    { elementType: "geometry", stylers: [{ color: "#242f3e" }] },
    { elementType: "labels.text.stroke", stylers: [{ color: "#242f3e" }] },
    { elementType: "labels.text.fill", stylers: [{ color: "#746855" }] },
    {
      featureType: "administrative.locality",
      elementType: "labels.text.fill",
      stylers: [{ color: "#d59563" }],
    },
    {
      featureType: "poi",
      elementType: "labels.text.fill",
      stylers: [{ color: "#d59563" }],
    },
    {
      featureType: "poi.park",
      elementType: "geometry",
      stylers: [{ color: "#263c3f" }],
    },
    {
      featureType: "poi.park",
      elementType: "labels.text.fill",
      stylers: [{ color: "#6b9a76" }],
    },
    {
      featureType: "road",
      elementType: "geometry",
      stylers: [{ color: "#38414e" }],
    },
    {
      featureType: "road",
      elementType: "geometry.stroke",
      stylers: [{ color: "#212a37" }],
    },
    {
      featureType: "road",
      elementType: "labels.text.fill",
      stylers: [{ color: "#9ca5b3" }],
    },
    {
      featureType: "road.highway",
      elementType: "geometry",
      stylers: [{ color: "#746855" }],
    },
    {
      featureType: "road.highway",
      elementType: "geometry.stroke",
      stylers: [{ color: "#1f2835" }],
    },
    {
      featureType: "road.highway",
      elementType: "labels.text.fill",
      stylers: [{ color: "#f3d19c" }],
    },
    {
      featureType: "transit",
      elementType: "geometry",
      stylers: [{ color: "#2f3948" }],
    },
    {
      featureType: "transit.station",
      elementType: "labels.text.fill",
      stylers: [{ color: "#d59563" }],
    },
    {
      featureType: "water",
      elementType: "geometry",
      stylers: [{ color: "#17263c" }],
    },
    {
      featureType: "water",
      elementType: "labels.text.fill",
      stylers: [{ color: "#515c6d" }],
    },
    {
      featureType: "water",
      elementType: "labels.text.stroke",
      stylers: [{ color: "#17263c" }],
    },
  ],
};

const isValidCoordinate = (lat: number, lng: number) =>
  Number.isFinite(lat) &&
  Number.isFinite(lng) &&
  lat >= -90 &&
  lat <= 90 &&
  lng >= -180 &&
  lng <= 180;

export const Maps = React.memo(function Maps({
  apiKey: apiKeyProp,
  mapId: mapIdProp,
  center,
  zoom = 12,
  variant = "light",
  markers = [],
  onMarkerClick,
  onViewRoomRate,
  className,
  height = "100%",
  fallback,
  perNightLabel,
  viewRoomRateLabel,
  mapApiKeyRequiredLabel,
  mapInvalidCoordinatesLabel,
  newLabel,
  noImageAvailableLabel,
  previousImageLabel,
  nextImageLabel,
  mapZoomControlsLabel,
  zoomInLabel,
  zoomOutLabel,
}: MapsProps) {
  const [activeMarkerId, setActiveMarkerId] = useState<string | null>(null);

  const apiKey =
    apiKeyProp?.trim() ||
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY?.trim() ||
    "";
  const mapId =
    mapIdProp?.trim() || process.env.NEXT_PUBLIC_GOOGLE_MAP_ID?.trim() || "";
  const styles = MAP_STYLES[variant];

  const hasValidCenter = isValidCoordinate(center.lat, center.lng);

  const validMarkers = useMemo(
    () => markers.filter((m) => isValidCoordinate(m.latitude, m.longitude)),
    [markers],
  );

  const activeMarker = useMemo(
    () => markers.find((m) => m.id === activeMarkerId),
    [markers, activeMarkerId],
  );

  const handleMarkerClick = useCallback(
    (id: string) => {
      setActiveMarkerId((prev) => (prev === id ? null : id));
      onMarkerClick?.(id);
    },
    [onMarkerClick],
  );

  const handleOutsideClick = useCallback(() => {
    setActiveMarkerId(null);
  }, []);

  if (!apiKey) {
    return (
      <div className={className} style={{ height, width: "100%" }}>
        <div className="flex h-full min-h-[200px] items-center justify-center rounded-lg bg-gray-neutral-100 px-6 text-center text-sm text-gray-neutral-500">
          {fallback ?? mapApiKeyRequiredLabel}
        </div>
      </div>
    );
  }

  if (!hasValidCenter) {
    return (
      <div className={className} style={{ height, width: "100%" }}>
        <div className="flex h-full min-h-[200px] items-center justify-center rounded-lg bg-gray-neutral-100 px-6 text-center text-sm text-gray-neutral-500">
          {mapInvalidCoordinatesLabel}
        </div>
      </div>
    );
  }

  return (
    <div className={`relative ${className || ""}`} style={{ height, width: "100%" }}>
      <APIProvider apiKey={apiKey}>
        <Map
          renderingType="RASTER"
          defaultCenter={center}
          defaultZoom={zoom}
          mapId={mapId}
          styles={styles}
          disableDefaultUI
          gestureHandling="greedy"
          clickableIcons={false}
          mapTypeControl={false}
          streetViewControl={false}
          fullscreenControl={false}
          zoomControl={false}
          className="h-full w-full"
        >
          {validMarkers.map((marker) => (
            <MapMarker
              key={marker.id}
              marker={marker}
              isActive={activeMarkerId === marker.id}
              onClick={handleMarkerClick}
              onViewRoomRate={onViewRoomRate}
              onOutsideClick={handleOutsideClick}
              perNightLabel={perNightLabel}
              viewRoomRateLabel={viewRoomRateLabel}
              newLabel={newLabel}
              noImageAvailableLabel={noImageAvailableLabel}
              previousImageLabel={previousImageLabel}
              nextImageLabel={nextImageLabel}
            />
          ))}

          <MapControl position={ControlPosition.RIGHT_BOTTOM}>
            <div className="mb-6 mr-6">
              <ZoomControls
              mapZoomControlsLabel={mapZoomControlsLabel}
              zoomInLabel={zoomInLabel}
              zoomOutLabel={zoomOutLabel}
            />
            </div>
          </MapControl>
        </Map>
      </APIProvider>

      {activeMarker && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-[9999] w-full max-w-[300px] md:hidden">
          <ExpandedMarker
            marker={activeMarker}
            onViewRoomRate={onViewRoomRate}
            onOutsideClick={handleOutsideClick}
            isModal={true}
            perNightLabel={perNightLabel}
            viewRoomRateLabel={viewRoomRateLabel}
            noImageAvailableLabel={noImageAvailableLabel}
            previousImageLabel={previousImageLabel}
            nextImageLabel={nextImageLabel}
          />
        </div>
      )}
    </div>
  );
});
