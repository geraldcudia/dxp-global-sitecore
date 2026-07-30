/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useState, useEffect, useCallback, useMemo } from "react";
import { cn } from "../../../lib/utils";
import { DynamicIcon } from "../../../assets/icons/DynamicIcon";
import { Modal } from "../Modal/modal";
import { Typography } from "../Typography/typography";
import { Button } from "../Button/button";

export interface SortOption {
  id: string;
  label: string;
}

export interface PropertyListingFilterValues {
  priceRange: [number, number];
  starRatings: number[];
  brands: string[];
  amenities: string[];
  propertyTypes: string[];
  sort?: string;
}

export interface PropertyListingFilterProps {
  className?: string;
  /** Label for the Filters button */
  filtersLabel?: string;
  /** Current view mode: 'list' | 'map' */
  viewMode?: "list" | "map";
  /** Callback when view mode is changed */
  onViewModeChange?: (mode: "list" | "map") => void;

  /** Price range limits and currency */
  priceRangeLimit: {
    min: number;
    max: number;
    currency: string;
  };

  /** Selected filter values */
  selectedValues: PropertyListingFilterValues;
  /** Callback when selected filter values change */
  onSelectedValuesChange?: (values: PropertyListingFilterValues) => void;
  /** Callback when filters are applied (Apply button clicked) */
  onApply?: (values: PropertyListingFilterValues) => void;
  /** Callback when clear all is clicked */
  onClearAll?: () => void;

  /** List of available star rating options */
  starRatingOptions?: StarRatingOption[];

  /** List of available brands */
  brandOptions?: BrandOption[];

  /** List of available amenities */
  amenityOptions?: AmenityOption[];

  /** List of available property types */
  propertyTypeOptions?: PropertyTypeOption[];

  /** List of available sorting options */
  sortOptions?: SortOption[];

  /** If true, shows the brand filter section */
  showBrand?: boolean;

  /** If true, shows the star rating filter section */
  showStarRating?: boolean;

  /** If true, shows the amenities filter section */
  showAmenities?: boolean;

  /** If true, shows the property type filter section */
  showPropertyType?: boolean;

  /** If true, the modal popup is open */
  isModalOpen?: boolean;
  /** Callback when modal open state changes */
  onModalOpenChange?: (isOpen: boolean) => void;

  // New customizable text labels with fallback defaults
  listLabel?: string;
  mapLabel?: string;
  modalTitleLabel?: string;
  priceRangeLabel?: string;
  minPriceLabel?: string;
  maxPriceLabel?: string;
  starRatingSectionLabel?: string;
  brandSectionLabel?: string;
  showMoreBrandsLabel?: string;
  showLessBrandsLabel?: string;
  amenitiesSectionLabel?: string;
  propertyTypeSectionLabel?: string;
  clearAllLabel?: string;
  applyLabel?: string;
  sortByLabel?: string;
}

export interface BrandOption {
  id: string;
  name: string;
  logoUrl?: string;
  /** Optional inline SVG or component to render instead of image */
  logoComponent?: React.ReactNode;
  disabled?: boolean;
}

export interface AmenityOption {
  id: string;
  label: string;
  iconName: string;
  disabled?: boolean;
}

export interface PropertyTypeOption {
  id: string;
  label: string;
  disabled?: boolean;
}

export interface StarRatingOption {
  value: number;
  label: string;
  disabled?: boolean;
}

// Default brand logo options to render nicely in storybook/workspace
const DEFAULT_BRAND_OPTIONS: BrandOption[] = [
  { id: "anantara", name: "Anantara" },
  { id: "elewana", name: "Elewana" },
  { id: "the-wolseley", name: "The Wolseley" },
  { id: "tivoli", name: "Tivoli" },
  { id: "minor-reserve", name: "Minor Reserve" },
  { id: "nh-collection", name: "NH Collection" },
  { id: "nhow", name: "nhow" },
  { id: "avani", name: "Avani" },
  { id: "colbert", name: "Colbert" },
  { id: "nh", name: "NH" },
  { id: "oaks", name: "Oaks" },
  { id: "istay", name: "iStay" },
];

const DEFAULT_AMENITY_OPTIONS: AmenityOption[] = [
  { id: "pool", label: "Pool", iconName: "pool" },
  { id: "gym", label: "Gym", iconName: "gym" },
  { id: "kids-club", label: "Kids club", iconName: "family" },
  { id: "spa", label: "Spa", iconName: "spa" },
  { id: "ev-charger", label: "EV Charger", iconName: "ev-charger" },
  { id: "wifi", label: "Free Wi-fi", iconName: "wifi" },
  { id: "meeting-room", label: "Meeting room", iconName: "meeting-room" },
];

const DEFAULT_PROPERTY_TYPES: PropertyTypeOption[] = [
  { id: "hotel", label: "Hotel" },
  { id: "resort", label: "Resort" },
  { id: "villa", label: "Villa" },
  { id: "pool-villa", label: "Pool Villa" },
];

const DEFAULT_STAR_RATINGS: StarRatingOption[] = [
  { value: 5, label: "5" },
  { value: 4, label: "4" },
  { value: 3, label: "3" },
];

const DEFAULT_SORT_OPTIONS: SortOption[] = [
  { id: "best-match", label: "Best Match" },
  { id: "recommendation", label: "Recommendation" },
  { id: "price-low-to-high", label: "Price (low to high)" },
  { id: "price-high-to-low", label: "Price (high to Low)" },
  { id: "top-guest-rating", label: "Top Guest Rating" },
];

export const PropertyListingFilter: React.FC<PropertyListingFilterProps> = ({
  className,
  filtersLabel = "Filters",
  viewMode = "list",
  onViewModeChange,
  priceRangeLimit = { min: 1500, max: 38000, currency: "THB" },
  selectedValues,
  onSelectedValuesChange,
  onApply,
  onClearAll,
  starRatingOptions = DEFAULT_STAR_RATINGS,
  brandOptions = DEFAULT_BRAND_OPTIONS,
  amenityOptions = DEFAULT_AMENITY_OPTIONS,
  propertyTypeOptions = DEFAULT_PROPERTY_TYPES,
  sortOptions = DEFAULT_SORT_OPTIONS,
  showBrand = true,
  showStarRating = true,
  showAmenities = true,
  showPropertyType = true,
  isModalOpen: controlledIsModalOpen,
  onModalOpenChange,

  // Extract from props with defaults
  listLabel = "list",
  mapLabel = "map",
  modalTitleLabel = "Filters",
  priceRangeLabel = "Price range",
  minPriceLabel = "Min",
  maxPriceLabel = "Max",
  starRatingSectionLabel = "Star rating",
  brandSectionLabel = "Brand",
  showMoreBrandsLabel = "show all",
  showLessBrandsLabel = "show less",
  amenitiesSectionLabel = "Amenities",
  propertyTypeSectionLabel = "Property type",
  clearAllLabel = "Clear all",
  applyLabel = "Apply",
  sortByLabel = "Sort by",
}) => {
  // Modal open state
  const [internalIsModalOpen, setInternalIsModalOpen] = useState(false);
  const isModalOpen =
    controlledIsModalOpen !== undefined
      ? controlledIsModalOpen
      : internalIsModalOpen;

  const setModalOpen = useCallback(
    (open: boolean) => {
      if (onModalOpenChange) {
        onModalOpenChange(open);
      } else {
        setInternalIsModalOpen(open);
      }
    },
    [onModalOpenChange],
  );

  // Dropdown open state
  const [isSortDropdownOpen, setIsSortDropdownOpen] = useState(false);

  // Local values represent the temporary state inside the open modal
  const [localValues, setLocalValues] = useState<PropertyListingFilterValues>({
    priceRange: [priceRangeLimit.min, priceRangeLimit.max],
    starRatings: [],
    brands: [],
    amenities: [],
    propertyTypes: [],
    sort: selectedValues.sort || "recommended",
  });

  // Sync selectedValues to localValues when modal opens
  useEffect(() => {
    if (isModalOpen) {
      setLocalValues({
        priceRange: [...selectedValues.priceRange] as [number, number],
        starRatings: [...selectedValues.starRatings],
        brands: [...selectedValues.brands],
        amenities: [...selectedValues.amenities],
        propertyTypes: [...selectedValues.propertyTypes],
        sort: selectedValues.sort || "recommended",
      });
    }
  }, [isModalOpen, selectedValues]);

  // Brand list show all/less state
  const [showAllBrands, setShowAllBrands] = useState(false);

  // Destructure localValues.priceRange for clean hook dependencies
  const localPriceRange = localValues.priceRange;
  const currentMinPrice = localPriceRange[0];
  const currentMaxPrice = localPriceRange[1];

  // Math for range slider
  const minPercent = useMemo(() => {
    const { min, max } = priceRangeLimit;
    return Math.round(((currentMinPrice - min) / (max - min)) * 100);
  }, [currentMinPrice, priceRangeLimit]);

  const maxPercent = useMemo(() => {
    const { min, max } = priceRangeLimit;
    return Math.round(((currentMaxPrice - min) / (max - min)) * 100);
  }, [currentMaxPrice, priceRangeLimit]);

  // Handle dual slider changes
  const handleMinSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newMin = Math.min(
      Number(e.target.value),
      localValues.priceRange[1] - 1,
    );
    setLocalValues((prev) => ({
      ...prev,
      priceRange: [newMin, prev.priceRange[1]],
    }));
  };

  const handleMaxSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newMax = Math.max(
      Number(e.target.value),
      localValues.priceRange[0] + 1,
    );
    setLocalValues((prev) => ({
      ...prev,
      priceRange: [prev.priceRange[0], newMax],
    }));
  };

  // Toggle selection functions
  const toggleStarRating = (value: number) => {
    setLocalValues((prev) => {
      const isSelected = prev.starRatings.includes(value);
      const starRatings = isSelected
        ? prev.starRatings.filter((r) => r !== value)
        : [...prev.starRatings, value];
      return { ...prev, starRatings };
    });
  };

  const toggleBrand = (id: string) => {
    setLocalValues((prev) => {
      const isSelected = prev.brands.includes(id);
      const brands = isSelected
        ? prev.brands.filter((b) => b !== id)
        : [...prev.brands, id];
      return { ...prev, brands };
    });
  };

  const toggleAmenity = (id: string) => {
    setLocalValues((prev) => {
      const isSelected = prev.amenities.includes(id);
      const amenities = isSelected
        ? prev.amenities.filter((a) => a !== id)
        : [...prev.amenities, id];
      return { ...prev, amenities };
    });
  };

  const togglePropertyType = (id: string) => {
    setLocalValues((prev) => {
      const isSelected = prev.propertyTypes.includes(id);
      const propertyTypes = isSelected
        ? prev.propertyTypes.filter((p) => p !== id)
        : [...prev.propertyTypes, id];
      return { ...prev, propertyTypes };
    });
  };

  const handleSortChange = (sortId: string) => {
    setLocalValues((prev) => ({
      ...prev,
      sort: sortId,
    }));
  };

  const handleClearAll = () => {
    setLocalValues({
      priceRange: [priceRangeLimit.min, priceRangeLimit.max],
      starRatings: [],
      brands: [],
      amenities: [],
      propertyTypes: [],
      sort: "recommended",
    });
    if (onClearAll) {
      onClearAll();
    }
  };

  const handleApply = () => {
    if (onSelectedValuesChange) {
      onSelectedValuesChange(localValues);
    }
    if (onApply) {
      onApply(localValues);
    }
    setModalOpen(false);
  };

  const visibleBrands = showAllBrands ? brandOptions : brandOptions.slice(0, 6);

  return (
    <div className={cn("w-full", className)}>
      {/* Listing Functions Filter Bar */}
      <div className="w-full flex items-center justify-between py-stack-lg md:py-stack-xl">
        {/* Filters Trigger Button */}
        <button
          onClick={() => setModalOpen(true)}
          className="flex gap-inline-lg items-center justify-center py-2 px-3 hover:bg-base-secondary-lower transition-colors duration-200 cursor-pointer outline-none group border border-transparent focus-visible:ring-2 focus-visible:ring-base-brand focus-visible:border-transparent"
        >
          <DynamicIcon
            name="filter"
            className="size-6 text-text-on-light-strong"
            aria-hidden
          />
          <Typography
            variant="sh4"
            color="on-light-strong"
            className="uppercase"
          >
            {filtersLabel}
          </Typography>
        </button>

        {/* View Switch Toggle */}
        {onViewModeChange && (
          <div className="bg-ui-ghost flex items-center p-[6px] gap-inline-xs shrink-0 relative select-none">
            {/* List Button */}
            <button
              onClick={() => onViewModeChange("list")}
              className={cn(
                "flex items-center gap-inline-md px-padding-md py-padding-xs cursor-pointer transition-all duration-300 outline-none",
                viewMode === "list"
                  ? "bg-base-surface shadow-sm border-0"
                  : "bg-transparent text-text-on-light-strong hover:bg-base-secondary-lower border-0",
              )}
            >
              <DynamicIcon
                name="list"
                className="size-5 text-text-on-light-strong"
                aria-hidden
              />
              <Typography
                variant="button-s"
                color="on-light-strong"
                className="hidden md:inline capitalize whitespace-nowrap font-medium"
              >
                {listLabel}
              </Typography>
            </button>

            {/* Map Button */}
            <button
              onClick={() => onViewModeChange("map")}
              className={cn(
                "flex items-center gap-inline-md px-padding-md py-padding-xs cursor-pointer transition-all duration-300 outline-none",
                viewMode === "map"
                  ? "bg-base-surface shadow-sm border-0"
                  : "bg-transparent text-text-on-light-strong hover:bg-base-secondary-lower border-0",
              )}
            >
              <DynamicIcon
                name="map"
                className="size-5 text-text-on-light-strong"
                aria-hidden
              />
              <Typography
                variant="button-s"
                color="on-light-strong"
                className="hidden md:inline capitalize whitespace-nowrap font-medium"
              >
                {mapLabel}
              </Typography>
            </button>
          </div>
        )}
      </div>

      {/* Modal Popup Filters */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setModalOpen(false)}
        width="medium"
        position="center"
      >
        <Modal.Header
          title={modalTitleLabel}
          onClose={() => setModalOpen(false)}
          theme="light"
        />

        <Modal.Content className="px-padding-2xl py-padding-2xl md:px-padding-3xl md:py-padding-3xl gap-stack-4xl">
          {/* SECTION 0: SORT BY */}
          <div className="flex flex-col gap-stack-xl">
            <Typography
              variant="sh4"
              color="on-light-strong"
              className="uppercase select-none"
            >
              {sortByLabel}
            </Typography>

            {/* Custom Sort Dropdown Select */}
            <div className="relative w-full">
              <button
                onClick={() => setIsSortDropdownOpen(!isSortDropdownOpen)}
                className="w-full flex items-center justify-between border border-ui-muted bg-base-surface px-4 py-3 cursor-pointer outline-none transition-all duration-300 hover:border-base-brand focus-visible:ring-2 focus-visible:ring-base-brand"
                aria-haspopup="listbox"
                aria-expanded={isSortDropdownOpen}
              >
                <Typography
                  variant="body-s"
                  color="on-light-strong"
                  className="font-medium select-none"
                >
                  {sortOptions.find((opt) => opt.id === localValues.sort)
                    ?.label || "Select sort option"}
                </Typography>
                <DynamicIcon
                  name="chevron-down"
                  className={cn(
                    "size-5 text-text-on-light-strong transition-transform duration-300",
                    isSortDropdownOpen && "rotate-180",
                  )}
                  aria-hidden
                />
              </button>

              {isSortDropdownOpen && (
                <>
                  {/* Click-away backdrop */}
                  <div
                    className="fixed inset-0 z-30"
                    onClick={() => setIsSortDropdownOpen(false)}
                  />
                  {/* Dropdown Options List */}
                  <ul
                    className="absolute left-0 right-0 mt-1 bg-base-surface border border-ui-ghost shadow-lg focus:outline-none z-40 py-2 flex flex-col"
                    role="listbox"
                  >
                    {sortOptions.map((option) => {
                      const isSelected = localValues.sort === option.id;
                      return (
                        <li
                          key={option.id}
                          onClick={() => {
                            handleSortChange(option.id);
                            setIsSortDropdownOpen(false);
                          }}
                          className={cn(
                            "px-4 py-2.5 cursor-pointer transition-colors duration-200 hover:bg-base-secondary-lower flex justify-between items-center",
                            isSelected ? "bg-base-secondary-lower" : "",
                          )}
                          role="option"
                          aria-selected={isSelected}
                        >
                          <Typography
                            variant="body-s"
                            color={
                              isSelected ? "on-light-strong" : "on-light-medium"
                            }
                            className={cn(
                              "font-medium",
                              isSelected ? "font-bold" : "",
                            )}
                          >
                            {option.label}
                          </Typography>
                          {isSelected && (
                            <DynamicIcon
                              name="check"
                              className="size-4 text-text-on-light-strong"
                            />
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </>
              )}
            </div>
          </div>

          <hr className="border-0 border-b border-ui-ghost w-full" />

          {/* SECTION 1: PRICE RANGE */}
          <div className="flex flex-col gap-stack-xl">
            <Typography
              variant="sh4"
              color="on-light-strong"
              className="uppercase select-none"
            >
              {priceRangeLabel}
            </Typography>

            <div className="flex justify-between items-center w-full">
              {/* Min Price Display */}
              <div className="flex flex-col">
                <Typography
                  variant="body-s"
                  color="on-light-medium"
                  className="select-none"
                >
                  {minPriceLabel}
                </Typography>
                <div className="flex items-baseline gap-inline-xs mt-1 text-text-on-light-strong">
                  <Typography
                    variant="body-l"
                    color="on-light-strong"
                    className="font-bold leading-none"
                  >
                    {localValues.priceRange[0].toLocaleString()}
                  </Typography>
                  <Typography
                    variant="caption"
                    color="on-light-medium"
                    className="uppercase tracking-normal"
                  >
                    {priceRangeLimit.currency}
                  </Typography>
                </div>
              </div>

              {/* Max Price Display */}
              <div className="flex flex-col items-end">
                <Typography
                  variant="body-s"
                  color="on-light-medium"
                  className="select-none"
                >
                  {maxPriceLabel}
                </Typography>
                <div className="flex items-baseline gap-inline-xs mt-1 text-text-on-light-strong">
                  <Typography
                    variant="body-l"
                    color="on-light-strong"
                    className="font-bold leading-none"
                  >
                    {localValues.priceRange[1].toLocaleString()}
                  </Typography>
                  <Typography
                    variant="caption"
                    color="on-light-medium"
                    className="uppercase tracking-normal"
                  >
                    {priceRangeLimit.currency}
                  </Typography>
                </div>
              </div>
            </div>

            {/* Pure CSS Dual Handle Range Slider */}
            <div className="relative w-full h-8 flex items-center select-none">
              {/* Visual Slider Tracks */}
              <div className="relative w-full h-2 bg-ui-ghost overflow-visible">
                {/* Active Highlight Track */}
                <div
                  className="absolute bg-base-brand h-full"
                  style={{
                    left: `${minPercent}%`,
                    width: `${maxPercent - minPercent}%`,
                  }}
                />

                {/* Left Handle Visual Indicator */}
                <div
                  className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 flex items-center justify-center size-11"
                  style={{ left: `${minPercent}%` }}
                >
                  <div className="bg-base-brand h-6 w-0.5" />
                </div>

                {/* Right Handle Visual Indicator */}
                <div
                  className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 flex items-center justify-center size-11"
                  style={{ left: `${maxPercent}%` }}
                >
                  <div className="bg-base-brand h-6 w-0.5" />
                </div>
              </div>

              {/* Overlaid Webkit Transparent Range inputs */}
              <input
                type="range"
                min={priceRangeLimit.min}
                max={priceRangeLimit.max}
                value={localValues.priceRange[0]}
                onChange={handleMinSliderChange}
                className="pointer-events-none absolute w-full h-8 appearance-none bg-transparent outline-none
                    [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-11 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:rounded-none [&::-webkit-slider-thumb]:bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:cursor-pointer
                    [&::-moz-range-thumb]:appearance-none [&::-moz-range-thumb]:w-11 [&::-moz-range-thumb]:h-6 [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:rounded-none [&::-moz-range-thumb]:bg-transparent [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:cursor-pointer"
                style={{
                  zIndex:
                    localValues.priceRange[0] >
                    (priceRangeLimit.max - priceRangeLimit.min) / 2
                      ? 20
                      : 10,
                }}
                aria-label="Minimum Price"
              />
              <input
                type="range"
                min={priceRangeLimit.min}
                max={priceRangeLimit.max}
                value={localValues.priceRange[1]}
                onChange={handleMaxSliderChange}
                className="pointer-events-none absolute w-full h-8 appearance-none bg-transparent outline-none
                    [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-11 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:rounded-none [&::-webkit-slider-thumb]:bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:cursor-pointer
                    [&::-moz-range-thumb]:appearance-none [&::-moz-range-thumb]:w-11 [&::-moz-range-thumb]:h-6 [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:rounded-none [&::-moz-range-thumb]:bg-transparent [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:cursor-pointer"
                style={{
                  zIndex:
                    localValues.priceRange[0] >
                    (priceRangeLimit.max - priceRangeLimit.min) / 2
                      ? 10
                      : 20,
                }}
                aria-label="Maximum Price"
              />
            </div>
          </div>

          <hr className="border-0 border-b border-ui-ghost w-full" />

          {/* SECTION 2: STAR RATING */}
          {showStarRating && (
            <>
              <div className="flex flex-col gap-stack-xl">
                <Typography
                  variant="sh4"
                  color="on-light-strong"
                  className="uppercase select-none"
                >
                  {starRatingSectionLabel}
                </Typography>

                <div className="border border-ui-muted flex items-center w-full select-none">
                  {starRatingOptions.map((rating, idx) => {
                    const isSelected = localValues.starRatings.includes(
                      rating.value,
                    );
                    return (
                      <React.Fragment key={rating.value}>
                        <button
                          onClick={() => !rating.disabled && toggleStarRating(rating.value)}
                          disabled={rating.disabled}
                          className={cn(
                            "flex-1 flex gap-inline-md items-center justify-center p-3 cursor-pointer transition-all duration-300 outline-none border-0",
                            isSelected
                              ? "bg-base-brand text-text-on-dark-strong"
                              : "bg-transparent text-text-on-light-strong hover:bg-base-secondary-lower",
                            rating.disabled && "opacity-40 cursor-not-allowed hover:bg-transparent"
                          )}
                        >
                          <Typography
                            variant="body-s"
                            className="select-none font-medium"
                          >
                            {rating.label}
                          </Typography>
                          <DynamicIcon
                            name="star-fill"
                            className={cn(
                              "size-6",
                              isSelected
                                ? "text-text-on-dark-strong"
                                : "text-text-on-light-strong",
                              rating.disabled && "text-text-on-light-subtle"
                            )}
                            aria-hidden
                          />
                        </button>
                        {idx < starRatingOptions.length - 1 && (
                          <div className="h-8 w-px bg-ui-muted shrink-0" />
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>
              </div>

              <hr className="border-0 border-b border-ui-ghost w-full" />
            </>
          )}

          {showBrand && (
            <>
              {/* SECTION 3: BRAND */}
              <div className="flex flex-col gap-stack-xl">
                <Typography
                  variant="sh4"
                  color="on-light-strong"
                  className="uppercase select-none"
                >
                  {brandSectionLabel}
                </Typography>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-stack-lg gap-inline-lg w-full">
                  {visibleBrands.map((brand) => {
                    const isSelected = localValues.brands.includes(brand.id);
                    return (
                      <button
                        key={brand.id}
                        onClick={() => !brand.disabled && toggleBrand(brand.id)}
                        disabled={brand.disabled}
                        className={cn(
                          "relative bg-base-surface flex items-center justify-center aspect-[193/70.6] px-4 border transition-all duration-300 cursor-pointer outline-none",
                          isSelected
                            ? "border-base-brand border-md ring-1 ring-base-brand"
                            : "border-ui-muted hover:border-base-brand",
                          brand.disabled && "opacity-40 cursor-not-allowed border-ui-muted hover:border-ui-muted"
                        )}
                      >
                        {/* White Brand Logo overlay */}
                        {brand.logoComponent ? (
                          <div
                            className={cn(
                              "transition-transform duration-300 max-h-[70%] select-none pointer-events-none",
                              isSelected ? "scale-[1.03]" : "",
                            )}
                          >
                            {brand.logoComponent}
                          </div>
                        ) : brand.logoUrl ? (
                          <img
                            src={brand.logoUrl}
                            alt={brand.name}
                            className="max-h-[70%] max-w-[90%] object-contain select-none pointer-events-none"
                            loading="lazy"
                          />
                        ) : (
                          <Typography
                            variant="body-s"
                            color="on-light-strong"
                            className="font-bold tracking-widest uppercase select-none"
                          >
                            {brand.name}
                          </Typography>
                        )}
                      </button>
                    );
                  })}
                </div>

                {brandOptions.length > 6 && (
                  <button
                    onClick={() => setShowAllBrands(!showAllBrands)}
                    className="flex gap-inline-md items-center text-left hover:opacity-80 cursor-pointer select-none outline-none group shrink-0 mt-1 self-start"
                  >
                    <Typography
                      variant="button-s"
                      color="on-light-strong"
                      className="font-medium tracking-[1.4px] uppercase"
                    >
                      {showAllBrands
                        ? showLessBrandsLabel
                        : showMoreBrandsLabel}
                    </Typography>
                    <DynamicIcon
                      name="chevron-down"
                      className={cn(
                        "size-5 text-text-on-light-strong transition-transform duration-300",
                        showAllBrands ? "rotate-180" : "",
                      )}
                      aria-hidden
                    />
                  </button>
                )}
              </div>

              <hr className="border-0 border-b border-ui-ghost w-full" />
            </>
          )}

          {/* SECTION 4: AMENITIES */}
          {showAmenities && (
            <>
              <div className="flex flex-col gap-stack-xl">
                <Typography
                  variant="sh4"
                  color="on-light-strong"
                  className="uppercase select-none"
                >
                  {amenitiesSectionLabel}
                </Typography>

                <div className="flex flex-wrap gap-stack-md gap-inline-md w-full">
                  {amenityOptions.map((amenity) => {
                    const isSelected = localValues.amenities.includes(amenity.id);
                    return (
                      <button
                        key={amenity.id}
                        onClick={() => !amenity.disabled && toggleAmenity(amenity.id)}
                        disabled={amenity.disabled}
                        className={cn(
                          "flex gap-inline-md items-center justify-center h-9 px-padding-md py-padding-xs rounded-full cursor-pointer transition-all duration-300 border outline-none",
                          isSelected
                            ? "bg-base-brand border-base-brand text-text-on-dark-strong"
                            : "bg-base-surface border-ui-muted text-text-on-light-strong hover:border-base-brand",
                          amenity.disabled && "opacity-40 cursor-not-allowed border-ui-muted hover:border-ui-muted text-text-on-light-subtle"
                        )}
                      >
                        <DynamicIcon
                          name={amenity.iconName}
                          className="size-6 shrink-0"
                          aria-hidden
                        />
                        <Typography
                          variant="body-s"
                          className="whitespace-nowrap select-none font-medium"
                        >
                          {amenity.label}
                        </Typography>
                      </button>
                    );
                  })}
                </div>
              </div>

              <hr className="border-0 border-b border-ui-ghost w-full" />
            </>
          )}

          {/* SECTION 5: PROPERTY TYPE */}
          {showPropertyType && (
            <div className="flex flex-col gap-stack-xl pb-4">
              <Typography
                variant="sh4"
                color="on-light-strong"
                className="uppercase select-none"
              >
                {propertyTypeSectionLabel}
              </Typography>

              <div className="flex flex-col gap-stack-lg w-full">
                {propertyTypeOptions.map((propType) => {
                  const isChecked = localValues.propertyTypes.includes(
                    propType.id,
                  );
                  return (
                    <button
                      key={propType.id}
                      onClick={() => !propType.disabled && togglePropertyType(propType.id)}
                      disabled={propType.disabled}
                      className={cn(
                        "flex gap-inline-lg items-center text-left hover:opacity-85 cursor-pointer outline-none w-full group shrink-0",
                        propType.disabled && "opacity-40 cursor-not-allowed hover:opacity-100"
                      )}
                      role="checkbox"
                      aria-checked={isChecked}
                    >
                      {/* Checkbox Box Visual */}
                      <div
                        className={cn(
                          "size-6 flex items-center justify-center shrink-0 border border-base-brand rounded-none transition-all duration-200",
                          isChecked
                            ? "bg-base-brand"
                            : "bg-base-surface group-hover:border-base-brand",
                          propType.disabled && "border-ui-muted"
                        )}
                      >
                        {isChecked && (
                          <DynamicIcon
                            name="check"
                            className="size-4 text-text-on-dark-strong"
                            strokeWidth={3}
                          />
                        )}
                      </div>
                      <Typography
                        variant="body-s"
                        color="on-light-strong"
                        className="select-none font-medium"
                      >
                        {propType.label}
                      </Typography>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </Modal.Content>

        {/* STICKY FOOTER */}
        <Modal.Footer className="flex justify-between">
          <Button
            type="tertiary"
            surface="on-light"
            onClick={handleClearAll}
            className="text-text-on-light-subtle hover:text-text-on-light-strong transition-colors duration-200"
          >
            {clearAllLabel}
          </Button>
          <Button type="primary" surface="on-light" onClick={handleApply}>
            {applyLabel}
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default PropertyListingFilter;
