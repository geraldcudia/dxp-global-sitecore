export type PropertyTag = {
  label: string;
  value: string;
};

export type PropertyBrandLogo = {
  url: string;
  altText?: string;
};

export type PropertyBrand = {
  name: string;
  logo?: PropertyBrandLogo;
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
  propertyBrand?: PropertyBrand;
  media?: PropertyMedia;
  location?: {
    address: { fullAddress?: string };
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
  /** Whether the property is recommended */
  isRecommended?: boolean;
};
