export type FieldLike<T = string> =
  | T
  | {
      value?: T;
    };

export type AmenityItem = {
  icon: string;
  label: FieldLike<string>;
};

export type FeatureItem = {
  label: FieldLike<string>;
};

export type Policies = {
  checkInTime: FieldLike<string>;
  checkOutTime: FieldLike<string>;
};

export type HeroImage = {
  src: string;
  alt: FieldLike<string>;
};

export type PropertyDetailSummaryLayout = "horizontal" | "vertical";

export type PropertyDetailSummaryFields = {
  hero: {
    hotelName: FieldLike<string>;
    photoLibraryLabel: FieldLike<string>;
    view360Label: FieldLike<string>;
    shareLabel: FieldLike<string>;
  };
  location: {
    addressLabel: FieldLike<string>;
    directionUrl?: string;
  };
  rating?: {
    value: FieldLike<string>;
    reviewsCount: FieldLike<string>;
    reviewsLabel: FieldLike<string>;
  };
  description: FieldLike<string>;
  readMoreLabel: FieldLike<string>;
  readLessLabel: FieldLike<string>;
  allAmenitiesLabel: FieldLike<string>;
  modalTitle: FieldLike<string>;
  amenitiesYoullEnjoyTitleLabel: FieldLike<string>;
  moreAmenitiesTitleLabel: FieldLike<string>;
  closeLabel: FieldLike<string>;
  featuresTitleLabel: FieldLike<string>;
  policiesTitleLabel: FieldLike<string>;
  checkInLabel: FieldLike<string>;
  checkOutLabel: FieldLike<string>;
};

export type PropertyDetailSummaryProps = {
  fields: PropertyDetailSummaryFields;
  heroImages: HeroImage[];
  hotelStarRating?: number;
  amenities: AmenityItem[];
  moreAmenities?: AmenityItem[];
  features: FeatureItem[];
  policies: Policies;
  layout?: PropertyDetailSummaryLayout;
  /** Alt text for brand logo image */
  brandLogoAlt?: string;
  /** Full URL to the brand logo image (e.g. from BFF brandIcon domain+path). Falls back to built-in MH logo when absent. */
  brandLogoUrl?: string;
  /** Aria-label for carousel previous button */
  prevSlideAriaLabel?: string;
  /** Aria-label for carousel next button */
  nextSlideAriaLabel?: string;
  onPhotoLibraryClick?: () => void;
  onView360Click?: () => void;
  onShareClick?: () => void;
};
