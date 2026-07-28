export type MapStyle = {
  elementType?: string;
  featureType?: string;
  stylers: Record<string, string>[];
};

export type MapVariant = "light" | "dark";

export type MarkerVariant = "compact";

export type MarkerImage = {
  id: string;
  url: string;
  alt?: string;
};

export type MarkerData = {
  id: string;
  latitude: number;
  longitude: number;
  variant: MarkerVariant;
  rate?: string;
  price?: string;
  tripadvisorReviewScore?: number;
  currency?: string;
  currencyCode?: string;
  imageUrl?: string;
  title?: string;
  description?: string;
  isNew?: boolean;
  rating?: string;
  hotelName?: string;
  images?: MarkerImage[];
  bookingUrl?: string;
};

export type MapsProps = {
  apiKey?: string;
  mapId?: string;
  center: { lat: number; lng: number };
  zoom?: number;
  variant?: MapVariant;
  markers?: MarkerData[];
  onMarkerClick?: (markerId: string) => void;
  onViewRoomRate?: (markerId: string) => void;
  className?: string;
  height?: string;
  fallback?: React.ReactNode;
  perNightLabel?: string;
  viewRoomRateLabel?: string;
  mapApiKeyRequiredLabel?: string;
  mapInvalidCoordinatesLabel?: string;
  newLabel?: string;
  noImageAvailableLabel?: string;
  previousImageLabel?: string;
  nextImageLabel?: string;
  mapZoomControlsLabel?: string;
  zoomInLabel?: string;
  zoomOutLabel?: string;
};
