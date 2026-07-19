export type PropertyTag = {
  label: string;
  value: string;
};

export type BrandIcon = {
  domain?: string;
  path?: string;
};

export type GalleryImage = {
  id: string;
  url: string;
  thumbnailUrl: string;
  altText: string;
  sortOrder: number;
};

export type PropertyMedia = {
  gallery: GalleryImage[];
  view360Url?: string;
};

export type Coordinates = {
  latitude: number;
  longitude: number;
};

export type PropertyListItem = {
  propertyCode?: string;
  propertyBackCode?: string;
  propertyId?: string;
  title?: string;
  cityName?: string;
  locationName?: string;
  countryCode?: string;
  tags?: PropertyTag[];
  tripadvisorReviewScore?: number;
  hotelStars?: number;
  brandIcon?: BrandIcon;
  media?: PropertyMedia;
  location?: {
    address: { fullAddress: string };
    coordinates: Coordinates;
    travelInformation?: string[];
    directionUrl?: string;
  };
  /** Agent Search property document id. List search only. */
  searchId: string;
  /** Nightly rate from Agent Search catalog index. List search only. */
  pricePerNight: number;
  /** Three-letter currency code (e.g. USD). List search only. */
  currency: string;
};
