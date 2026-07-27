/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useState, useEffect, useCallback, useMemo } from "react";
import { cn } from "../../../lib/utils";
import { DynamicIcon } from "../../../assets/icons/DynamicIcon";
import { Modal } from "../Modal/modal";
import { Typography } from "../Typography/typography";

export interface PropertyListingFilterValues {
  priceRange: [number, number];
  starRatings: number[];
  brands: string[];
  amenities: string[];
  propertyTypes: string[];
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

  /** If true, shows the brand filter section */
  showBrand?: boolean;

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
}

export interface BrandOption {
  id: string;
  name: string;
  logoUrl?: string;
  /** Optional inline SVG or component to render instead of image */
  logoComponent?: React.ReactNode;
}

export interface AmenityOption {
  id: string;
  label: string;
  iconName: string;
}

export interface PropertyTypeOption {
  id: string;
  label: string;
}

export interface StarRatingOption {
  value: number;
  label: string;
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
  showBrand = true,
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

  // Local values represent the temporary state inside the open modal
  const [localValues, setLocalValues] = useState<PropertyListingFilterValues>({
    priceRange: [priceRangeLimit.min, priceRangeLimit.max],
    starRatings: [],
    brands: [],
    amenities: [],
    propertyTypes: [],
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

  const handleClearAll = () => {
    setLocalValues({
      priceRange: [priceRangeLimit.min, priceRangeLimit.max],
      starRatings: [],
      brands: [],
      amenities: [],
      propertyTypes: [],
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
      <div className="w-full flex items-center justify-between py-3 md:py-4">
        {/* Filters Trigger Button */}
        <button
          onClick={() => setModalOpen(true)}
          className="flex gap-3 items-center justify-center py-2 px-3 hover:bg-gray-100/50 transition-colors duration-200 cursor-pointer outline-none group border border-transparent focus-visible:ring-2 focus-visible:ring-base-brand focus-visible:border-transparent"
        >
          <DynamicIcon
            name="filter"
            className="size-6 text-text-on-light-strong"
            aria-hidden
          />
          <span className="font-body font-medium text-[16px] leading-[24px] text-text-on-light-strong tracking-[1.6px]">
            {filtersLabel}
          </span>
        </button>

        {/* View Switch Toggle */}
        {onViewModeChange && (
          <div className="bg-ui-ghost flex items-center p-[6px] gap-1 shrink-0 relative select-none">
            {/* List Button */}
            <button
              onClick={() => onViewModeChange("list")}
              className={cn(
                "flex items-center gap-1.5 px-3 py-2 cursor-pointer transition-all duration-300 outline-none",
                viewMode === "list"
                  ? "bg-white shadow-sm border-0"
                  : "bg-transparent text-text-on-light-strong hover:bg-white/40 border-0",
              )}
            >
              <DynamicIcon
                name="list"
                className="size-5 text-text-on-light-strong"
                aria-hidden
              />
              <span className="hidden md:inline font-body font-medium text-[14px] leading-[20px] text-text-on-light-strong capitalize whitespace-nowrap">
                {listLabel}
              </span>
            </button>

            {/* Map Button */}
            <button
              onClick={() => onViewModeChange("map")}
              className={cn(
                "flex items-center gap-1.5 px-3 py-2 cursor-pointer transition-all duration-300 outline-none",
                viewMode === "map"
                  ? "bg-white shadow-sm border-0"
                  : "bg-transparent text-text-on-light-strong hover:bg-white/40 border-0",
              )}
            >
              <DynamicIcon
                name="map"
                className="size-5 text-text-on-light-strong"
                aria-hidden
              />
              <span className="hidden md:inline font-body font-medium text-[14px] leading-[20px] text-text-on-light-strong capitalize whitespace-nowrap">
                {mapLabel}
              </span>
            </button>
          </div>
        )}
      </div>

      {/* Modal Popup Filters */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setModalOpen(false)}
        backdropBgColor="bg-base-brand/60"
        backdropBlur="backdrop-blur-[4px]"
        showCloseButton={false} // We render our own premium close button
      >
        <div className="relative w-full h-full max-w-[666px] mx-auto bg-white flex flex-col md:shadow-2xl md:my-8 md:h-[auto] md:max-h-[85vh] md:border md:border-gray-100 overflow-hidden">
          {/* STICKY HEADER */}
          <div className="w-full h-[80px] bg-white border-b border-ui-ghost flex items-center justify-between px-6 md:px-8 shrink-0">
            <div className="w-11" /> {/* Spacer to center the title */}
            <Typography variant="h4">{modalTitleLabel}</Typography>
            <button
              onClick={() => setModalOpen(false)}
              className="size-11 flex items-center justify-center hover:bg-gray-100 text-text-on-light-strong transition-colors duration-200 cursor-pointer border-0 outline-none focus:ring-2 focus:ring-base-brand/30"
              aria-label="Close Filters"
            >
              <DynamicIcon name="close" className="size-6" aria-hidden />
            </button>
          </div>

          {/* SCROLLABLE BODY */}
          <div className="flex-1 overflow-y-auto px-6 py-6 md:px-8 md:py-8 flex flex-col gap-8">
            {/* SECTION 1: PRICE RANGE */}
            <div className="flex flex-col gap-4">
              <h3 className="font-body font-medium text-[16px] leading-[24px] text-text-on-light-strong tracking-[1.6px] uppercase select-none">
                {priceRangeLabel}
              </h3>

              <div className="flex justify-between items-center w-full">
                {/* Min Price Display */}
                <div className="flex flex-col">
                  <span className="font-body font-normal text-sm text-gray-neutral-600 leading-[20px] select-none">
                    {minPriceLabel}
                  </span>
                  <div className="flex items-baseline gap-1 mt-1 text-text-on-light-strong">
                    <span className="font-body font-bold text-[22px] md:text-[24px] leading-none">
                      {localValues.priceRange[0].toLocaleString()}
                    </span>
                    <span className="font-body font-normal text-[12px] uppercase tracking-normal">
                      {priceRangeLimit.currency}
                    </span>
                  </div>
                </div>

                {/* Max Price Display */}
                <div className="flex flex-col items-end">
                  <span className="font-body font-normal text-sm text-gray-neutral-600 leading-[20px] select-none">
                    {maxPriceLabel}
                  </span>
                  <div className="flex items-baseline gap-1 mt-1 text-text-on-light-strong">
                    <span className="font-body font-bold text-[22px] md:text-[24px] leading-none">
                      {localValues.priceRange[1].toLocaleString()}
                    </span>
                    <span className="font-body font-normal text-[12px] uppercase tracking-normal">
                      {priceRangeLimit.currency}
                    </span>
                  </div>
                </div>
              </div>

              {/* Pure CSS Dual Handle Range Slider */}
              <div className="relative w-full h-8 flex items-center select-none">
                {/* Visual Slider Tracks */}
                <div className="relative w-full h-[8px] bg-ui-ghost overflow-visible">
                  {/* Active Highlight Track */}
                  <div
                    className="absolute bg-brand-minor-navy-800 h-full"
                    style={{
                      left: `${minPercent}%`,
                      width: `${maxPercent - minPercent}%`,
                    }}
                  />

                  {/* Left Handle Visual Indicator */}
                  <div
                    className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 flex items-center justify-center size-[44px]"
                    style={{ left: `${minPercent}%` }}
                  >
                    <div className="bg-base-brand h-6 w-[2px]" />
                  </div>

                  {/* Right Handle Visual Indicator */}
                  <div
                    className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 flex items-center justify-center size-[44px]"
                    style={{ left: `${maxPercent}%` }}
                  >
                    <div className="bg-base-brand h-6 w-[2px]" />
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
            <div className="flex flex-col gap-4">
              <h3 className="font-body font-medium text-[16px] leading-[24px] text-text-on-light-strong tracking-[1.6px] uppercase select-none">
                {starRatingSectionLabel}
              </h3>

              <div className="border border-ui-muted flex items-center w-full select-none">
                {starRatingOptions.map((rating, idx) => {
                  const isSelected = localValues.starRatings.includes(
                    rating.value,
                  );
                  return (
                    <React.Fragment key={rating.value}>
                      <button
                        onClick={() => toggleStarRating(rating.value)}
                        className={cn(
                          "flex-1 flex gap-1.5 items-center justify-center p-3 cursor-pointer transition-all duration-300 outline-none border-0",
                          isSelected
                            ? "bg-base-brand text-white"
                            : "bg-transparent text-text-on-light-strong hover:bg-gray-50",
                        )}
                      >
                        <span className="font-body font-normal text-sm leading-[20px] select-none">
                          {rating.label}
                        </span>
                        <DynamicIcon
                          name="star-fill"
                          className={cn(
                            "size-6",
                            isSelected ? "text-white" : "text-text-on-light-strong",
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

            {showBrand && (
              <>
                {/* SECTION 3: BRAND */}
                <div className="flex flex-col gap-4">
                  <h3 className="font-body font-medium text-[16px] leading-[24px] text-text-on-light-strong tracking-[1.6px] uppercase select-none">
                    {brandSectionLabel}
                  </h3>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 w-full">
                    {visibleBrands.map((brand) => {
                      const isSelected = localValues.brands.includes(brand.id);
                      return (
                        <button
                          key={brand.id}
                          onClick={() => toggleBrand(brand.id)}
                          className={cn(
                            "relative bg-white flex items-center justify-center aspect-[193/70.6] px-4 border transition-all duration-300 cursor-pointer outline-none",
                            isSelected
                              ? "border-base-brand border-2 shadow-[0_0_0_1px_#13213c]"
                              : "border-ui-muted hover:border-base-brand",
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
                            <span className="font-body font-bold text-sm tracking-widest text-text-on-light-strong uppercase select-none">
                              {brand.name}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {brandOptions.length > 6 && (
                    <button
                      onClick={() => setShowAllBrands(!showAllBrands)}
                      className="flex gap-2 items-center text-left hover:opacity-80 cursor-pointer select-none outline-none group shrink-0 mt-1 self-start"
                    >
                      <span className="font-body font-medium text-[14px] leading-[20px] text-text-on-light-strong tracking-[1.4px] uppercase">
                        {showAllBrands
                          ? showLessBrandsLabel
                          : showMoreBrandsLabel}
                      </span>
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
            <div className="flex flex-col gap-4">
              <h3 className="font-body font-medium text-[16px] leading-[24px] text-text-on-light-strong tracking-[1.6px] uppercase select-none">
                {amenitiesSectionLabel}
              </h3>

              <div className="flex flex-wrap gap-2 w-full">
                {amenityOptions.map((amenity) => {
                  const isSelected = localValues.amenities.includes(amenity.id);
                  return (
                    <button
                      key={amenity.id}
                      onClick={() => toggleAmenity(amenity.id)}
                      className={cn(
                        "flex gap-1.5 items-center justify-center h-[36px] px-3 py-2 rounded-full cursor-pointer transition-all duration-300 border outline-none",
                        isSelected
                          ? "bg-base-brand border-base-brand text-white"
                          : "bg-white border-ui-muted text-text-on-light-strong hover:border-base-brand",
                      )}
                    >
                      <DynamicIcon
                        name={amenity.iconName}
                        className="size-6 shrink-0"
                        aria-hidden
                      />
                      <span className="font-body font-normal text-sm leading-[20px] whitespace-nowrap select-none">
                        {amenity.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <hr className="border-0 border-b border-ui-ghost w-full" />

            {/* SECTION 5: PROPERTY TYPE */}
            <div className="flex flex-col gap-4 pb-4">
              <h3 className="font-body font-medium text-[16px] leading-[24px] text-text-on-light-strong tracking-[1.6px] uppercase select-none">
                {propertyTypeSectionLabel}
              </h3>

              <div className="flex flex-col gap-3 w-full">
                {propertyTypeOptions.map((propType) => {
                  const isChecked = localValues.propertyTypes.includes(
                    propType.id,
                  );
                  return (
                    <button
                      key={propType.id}
                      onClick={() => togglePropertyType(propType.id)}
                      className="flex gap-2 items-center text-left hover:opacity-85 cursor-pointer outline-none w-full group shrink-0"
                      role="checkbox"
                      aria-checked={isChecked}
                    >
                      {/* Checkbox Box Visual */}
                      <div
                        className={cn(
                          "size-6 flex items-center justify-center shrink-0 border border-base-brand rounded-none transition-all duration-200",
                          isChecked
                            ? "bg-base-brand"
                            : "bg-white group-hover:border-base-brand",
                        )}
                      >
                        {isChecked && (
                          <DynamicIcon
                            name="check"
                            className="size-4 text-white"
                            strokeWidth={3}
                          />
                        )}
                      </div>
                      <span className="font-body font-normal text-sm text-text-on-light-strong leading-[20px] select-none">
                        {propType.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* STICKY FOOTER */}
          <div className="w-full bg-white border-t border-ui-ghost flex items-center justify-between px-6 py-4 md:px-8 md:py-6 shrink-0 z-10 shadow-[0_-4px_12px_rgba(0,0,0,0.03)]">
            <button
              onClick={handleClearAll}
              className="font-body font-medium text-[16px] leading-[24px] text-gray-neutral-600 hover:text-text-on-light-strong transition-colors duration-200 tracking-[1.6px] uppercase cursor-pointer border-0 bg-transparent outline-none py-2"
            >
              {clearAllLabel}
            </button>
            <button
              onClick={handleApply}
              className="bg-base-brand hover:bg-brand-minor-navy-800 text-white text-[16px] font-body font-medium uppercase tracking-[1.6px] py-3 px-5 transition-colors duration-200 cursor-pointer h-12 flex items-center justify-center outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-base-brand"
            >
              {applyLabel}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default PropertyListingFilter;
