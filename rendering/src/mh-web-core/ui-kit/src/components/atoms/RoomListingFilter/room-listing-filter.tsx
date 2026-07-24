"use client";

import React, { useState, useEffect, useCallback, useMemo } from "react";
import { cn } from "../../../lib/utils";
import { DynamicIcon } from "../../../assets/icons/DynamicIcon";
import { Modal } from "../Modal/modal";

export interface RoomListingFilterValues {
  priceRange: [number, number];
  roomTypes: string[];
  roomAmenities: string[];
}

export interface RoomTypeOption {
  id: string;
  label: string;
}

export interface RoomAmenityOption {
  id: string;
  label: string;
  iconName?: string;
  iconComponent?: React.ReactNode;
}

export interface RoomListingFilterProps {
  className?: string;
  /** Label for the Filters bar trigger button */
  filtersLabel?: string;

  /** Price range limits and currency configuration */
  priceRangeLimit?: {
    min: number;
    max: number;
    currency: string;
  };

  /** Selected filter values */
  selectedValues: RoomListingFilterValues;
  /** Callback when selected filter values change */
  onSelectedValuesChange?: (values: RoomListingFilterValues) => void;
  /** Callback when filters are applied (Apply button clicked) */
  onApply?: (values: RoomListingFilterValues) => void;
  /** Callback when clear all is clicked */
  onClearAll?: () => void;

  /** Selected currency code */
  selectedCurrency?: string;
  /** Callback when currency changes */
  onCurrencyChange?: (currency: string) => void;
  /** List of available currency options */
  currencies?: string[];

  /** List of available room type options */
  roomTypeOptions?: RoomTypeOption[];

  /** List of available room amenity options */
  roomAmenityOptions?: RoomAmenityOption[];

  /** If true, the modal popup is open */
  isModalOpen?: boolean;
  /** Callback when modal open state changes */
  onModalOpenChange?: (isOpen: boolean) => void;

  // Customizable localizable labels matching Figma and BFF structures
  modalTitleLabel?: string;
  priceRangeLabel?: string;
  minPriceLabel?: string;
  maxPriceLabel?: string;
  roomTypeSectionLabel?: string;
  roomAmenitiesSectionLabel?: string;
  clearAllLabel?: string;
  applyLabel?: string;

  // Aria-labels for accessibility / i18n
  selectCurrencyAriaLabel?: string;
  closeFiltersAriaLabel?: string;
  minPriceSliderAriaLabel?: string;
  maxPriceSliderAriaLabel?: string;
}

const DEFAULT_ROOM_TYPES: RoomTypeOption[] = [
  { id: "deluxe", label: "Deluxe" },
  { id: "superior", label: "Superior" },
  { id: "suite", label: "Suite" },
  { id: "villa", label: "Villa" },
  { id: "pool-villa", label: "Pool Villa" },
];

const DEFAULT_ROOM_AMENITIES: RoomAmenityOption[] = [
  {
    id: "desk",
    label: "Desk",
    iconComponent: <DynamicIcon name="desk" className="size-5 shrink-0" />,
  },
  {
    id: "alarm",
    label: "Alarm clock",
    iconComponent: <DynamicIcon name="alarm" className="size-5 shrink-0" />,
  },
  {
    id: "iron",
    label: "Iron and ironing board",
    iconComponent: <DynamicIcon name="iron" className="size-5 shrink-0" />,
  },
  {
    id: "speaker",
    label: "Bluetooth speaker",
    iconComponent: <DynamicIcon name="speaker" className="size-5 shrink-0" />,
  },
];

export const RoomListingFilter: React.FC<RoomListingFilterProps> = ({
  className,
  filtersLabel = "Filters",
  priceRangeLimit = { min: 1500, max: 38000, currency: "THB" },
  selectedValues,
  onSelectedValuesChange,
  onApply,
  onClearAll,
  selectedCurrency,
  onCurrencyChange,
  currencies = ["THB", "USD", "EUR", "GBP", "SGD"],
  roomTypeOptions = DEFAULT_ROOM_TYPES,
  roomAmenityOptions = DEFAULT_ROOM_AMENITIES,
  isModalOpen: controlledIsModalOpen,
  onModalOpenChange,

  // Default labels and text values configured from Figma nodes
  modalTitleLabel = "Filters",
  priceRangeLabel = "Price range",
  minPriceLabel = "Min",
  maxPriceLabel = "Max",
  roomTypeSectionLabel = "Room type",
  roomAmenitiesSectionLabel = "Room amenities",
  clearAllLabel = "Clear all",
  applyLabel = "Apply",

  // Aria-labels
  selectCurrencyAriaLabel = "Select currency",
  closeFiltersAriaLabel = "Close Filters",
  minPriceSliderAriaLabel = "Minimum Price Limit",
  maxPriceSliderAriaLabel = "Maximum Price Limit",
}) => {
  // Currency selection state (controlled vs internal)
  const [internalCurrency, setInternalCurrency] = useState("THB");
  const currentCurrency =
    selectedCurrency !== undefined ? selectedCurrency : internalCurrency;
  const [isCurrencyOpen, setIsCurrencyOpen] = useState(false);

  // Modal open state management (controlled vs internal)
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

  // Local values representing selections while the modal is open
  const [localValues, setLocalValues] = useState<RoomListingFilterValues>({
    priceRange: [priceRangeLimit.min, priceRangeLimit.max],
    roomTypes: [],
    roomAmenities: [],
  });

  // Sync selectedValues to local state when modal opens
  useEffect(() => {
    if (isModalOpen) {
      setLocalValues({
        priceRange: [...selectedValues.priceRange] as [number, number],
        roomTypes: [...selectedValues.roomTypes],
        roomAmenities: [...selectedValues.roomAmenities],
      });
    }
  }, [isModalOpen, selectedValues]);

  // Dual handle range slider percentage mathematics
  const currentMinPrice = localValues.priceRange[0];
  const currentMaxPrice = localValues.priceRange[1];

  const minPercent = useMemo(() => {
    const { min, max } = priceRangeLimit;
    return Math.round(((currentMinPrice - min) / (max - min)) * 100);
  }, [currentMinPrice, priceRangeLimit]);

  const maxPercent = useMemo(() => {
    const { min, max } = priceRangeLimit;
    return Math.round(((currentMaxPrice - min) / (max - min)) * 100);
  }, [currentMaxPrice, priceRangeLimit]);

  // Dual Slider Inputs change handles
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

  // Toggle handlers for checkboxes and chips
  const toggleRoomType = (id: string) => {
    setLocalValues((prev) => {
      const isSelected = prev.roomTypes.includes(id);
      const roomTypes = isSelected
        ? prev.roomTypes.filter((t) => t !== id)
        : [...prev.roomTypes, id];
      return { ...prev, roomTypes };
    });
  };

  const toggleRoomAmenity = (id: string) => {
    setLocalValues((prev) => {
      const isSelected = prev.roomAmenities.includes(id);
      const roomAmenities = isSelected
        ? prev.roomAmenities.filter((a) => a !== id)
        : [...prev.roomAmenities, id];
      return { ...prev, roomAmenities };
    });
  };

  const handleClearAll = () => {
    setLocalValues({
      priceRange: [priceRangeLimit.min, priceRangeLimit.max],
      roomTypes: [],
      roomAmenities: [],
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

  return (
    <div className={cn("w-full", className)}>
      {/* Header bar triggers matching Node 40000615:50830 */}
      <div className="w-full flex items-center justify-between border-b border-ui-ghost py-3 md:py-4">
        <button
          onClick={() => setModalOpen(true)}
          className="flex gap-2 items-center justify-center py-2 px-2.5 hover:bg-gray-100/50 transition-colors duration-200 cursor-pointer outline-none border border-transparent focus-visible:ring-2 focus-visible:ring-base-brand"
        >
          <DynamicIcon
            name="filter"
            className="size-6 text-text-on-light-strong"
            aria-hidden
          />
          <span className="font-body font-medium text-[16px] leading-[24px] text-text-on-light-strong tracking-[1.6px] uppercase select-none">
            {filtersLabel}
          </span>
        </button>

        {/* Currency Dropdown matching Node 40000615:50834 */}
        <div className="relative inline-block text-left">
          <button
            onClick={() => setIsCurrencyOpen(!isCurrencyOpen)}
            className="flex gap-2 items-center justify-center py-2 px-2.5 hover:bg-gray-100/50 transition-colors duration-200 cursor-pointer outline-none border border-transparent focus-visible:ring-2 focus-visible:ring-base-brand"
            aria-expanded={isCurrencyOpen}
            aria-haspopup="listbox"
            aria-label={selectCurrencyAriaLabel}
          >
            <span className="font-body font-medium text-[16px] leading-[24px] text-text-on-light-strong tracking-[1.6px] uppercase select-none">
              {currentCurrency}
            </span>
            <DynamicIcon
              name="chevron-down"
              className={cn(
                "size-6 text-text-on-light-strong transition-transform duration-200",
                isCurrencyOpen && "rotate-180",
              )}
              aria-hidden
            />
          </button>

          {isCurrencyOpen && (
            <>
              {/* Overlay backdrop to close dropdown on click outside */}
              <div
                className="fixed inset-0 z-30"
                onClick={() => setIsCurrencyOpen(false)}
              />
              <ul
                className="absolute right-0 mt-1 w-28 bg-white border border-ui-ghost shadow-lg focus:outline-none z-40"
                role="listbox"
              >
                {currencies.map((currency) => (
                  <li
                    key={currency}
                    role="option"
                    aria-selected={currency === currentCurrency}
                  >
                    <button
                      onClick={() => {
                        if (onCurrencyChange) {
                          onCurrencyChange(currency);
                        } else {
                          setInternalCurrency(currency);
                        }
                        setIsCurrencyOpen(false);
                      }}
                      className={cn(
                        "w-full text-left px-4 py-2.5 text-[14px] font-body tracking-wider uppercase transition-colors hover:bg-gray-50",
                        currency === currentCurrency
                          ? "bg-gray-100 font-bold text-text-on-light-strong"
                          : "text-brand-minor-navy-600",
                      )}
                    >
                      {currency}
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>

      {/* Modal matching specifications of Pop Up Node 40000694:53721 */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setModalOpen(false)}
        backdropBgColor="bg-base-brand/60"
        backdropBlur="backdrop-blur-[4px]"
        showCloseButton={false}
      >
        <div className="relative w-full h-full max-w-[666px] mx-auto bg-white flex flex-col md:shadow-2xl md:my-8 md:h-[auto] md:max-h-[85vh] md:border md:border-gray-100 overflow-hidden">
          {/* HEADER */}
          <div className="w-full h-[80px] bg-white border-b border-ui-ghost flex items-center justify-between px-6 md:px-8 shrink-0">
            <div className="w-11" /> {/* Layout spacer */}
            <h2 className="font-display font-bold text-text-on-light-strong text-[40px] md:text-[54px] leading-none text-center select-none tracking-normal">
              {modalTitleLabel}
            </h2>
            <button
              onClick={() => setModalOpen(false)}
              className="size-11 flex items-center justify-center hover:bg-gray-100 text-text-on-light-strong transition-colors duration-200 cursor-pointer border-0 outline-none focus:ring-2 focus:ring-base-brand/30"
              aria-label={closeFiltersAriaLabel}
            >
              <DynamicIcon name="close" className="size-6" aria-hidden />
            </button>
          </div>

          {/* SCROLLABLE LIST OF SECTIONS */}
          <div className="flex-1 overflow-y-auto px-6 py-6 md:px-8 md:py-8 flex flex-col gap-6 md:gap-8">
            {/* PRICE RANGE */}
            <div className="flex flex-col gap-4 w-full">
              <h3 className="font-body font-medium text-[16px] leading-[24px] text-text-on-light-strong tracking-[1.6px] uppercase select-none">
                {priceRangeLabel}
              </h3>

              <div className="flex justify-between items-center w-full">
                {/* Min price display */}
                <div className="flex flex-col items-start">
                  <span className="font-body font-normal text-sm text-gray-neutral-600 leading-[20px] select-none">
                    {minPriceLabel}
                  </span>
                  <div className="flex items-baseline gap-1 mt-1 text-text-on-light-strong">
                    <span className="font-body font-bold text-[22px] md:text-[30px] leading-none">
                      {localValues.priceRange[0].toLocaleString()}
                    </span>
                    <span className="font-body font-normal text-[12px] uppercase tracking-normal">
                      {currentCurrency}
                    </span>
                  </div>
                </div>

                {/* Max price display */}
                <div className="flex flex-col items-end">
                  <span className="font-body font-normal text-sm text-gray-neutral-600 leading-[20px] select-none">
                    {maxPriceLabel}
                  </span>
                  <div className="flex items-baseline gap-1 mt-1 text-text-on-light-strong">
                    <span className="font-body font-bold text-[22px] md:text-[30px] leading-none">
                      {localValues.priceRange[1].toLocaleString()}
                    </span>
                    <span className="font-body font-normal text-[12px] uppercase tracking-normal">
                      {currentCurrency}
                    </span>
                  </div>
                </div>
              </div>

              {/* Dual Slider */}
              <div className="relative w-full h-8 flex items-center select-none">
                <div className="relative w-full h-[8px] bg-ui-ghost overflow-visible">
                  <div
                    className="absolute bg-brand-minor-navy-800 h-full"
                    style={{
                      left: `${minPercent}%`,
                      width: `${maxPercent - minPercent}%`,
                    }}
                  />

                  {/* Left Handle slider touch area */}
                  <div
                    className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 flex items-center justify-center size-[44px]"
                    style={{ left: `${minPercent}%` }}
                  >
                    <div className="bg-base-brand h-6 w-[2px]" />
                  </div>

                  {/* Right Handle slider touch area */}
                  <div
                    className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 flex items-center justify-center size-[44px]"
                    style={{ left: `${maxPercent}%` }}
                  >
                    <div className="bg-base-brand h-6 w-[2px]" />
                  </div>
                </div>

                {/* Overlaid Inputs */}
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
                  aria-label={minPriceSliderAriaLabel}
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
                  aria-label={maxPriceSliderAriaLabel}
                />
              </div>
            </div>

            <hr className="border-0 border-b border-ui-ghost w-full" />

            {/* ROOM TYPE SECTION */}
            <div className="flex flex-col gap-4 w-full">
              <h3 className="font-body font-medium text-[16px] leading-[24px] text-text-on-light-strong tracking-[1.6px] uppercase select-none">
                {roomTypeSectionLabel}
              </h3>

              <div className="flex flex-col gap-4 items-start w-full">
                {roomTypeOptions.map((roomType) => {
                  const isChecked = localValues.roomTypes.includes(roomType.id);
                  return (
                    <button
                      key={roomType.id}
                      onClick={() => toggleRoomType(roomType.id)}
                      className="flex gap-2 items-center w-full text-left cursor-pointer outline-none group bg-transparent border-none py-1"
                    >
                      {/* Checkbox box */}
                      <div
                        className={cn(
                          "size-[24px] border flex items-center justify-center shrink-0 transition-all duration-200 rounded-none",
                          isChecked
                            ? "bg-base-brand border-base-brand"
                            : "bg-white border-ui-muted group-hover:border-base-brand",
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
                      {/* Label */}
                      <span className="font-body font-normal text-sm text-text-on-light-strong leading-[20px] select-none">
                        {roomType.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <hr className="border-0 border-b border-ui-ghost w-full" />

            {/* ROOM AMENITIES SECTION */}
            <div className="flex flex-col gap-4 w-full">
              <h3 className="font-body font-medium text-[16px] leading-[24px] text-text-on-light-strong tracking-[1.6px] uppercase select-none">
                {roomAmenitiesSectionLabel}
              </h3>

              <div className="flex flex-wrap gap-2 w-full select-none">
                {roomAmenityOptions.map((amenity) => {
                  const isSelected = localValues.roomAmenities.includes(
                    amenity.id,
                  );
                  return (
                    <button
                      key={amenity.id}
                      onClick={() => toggleRoomAmenity(amenity.id)}
                      className={cn(
                        "flex gap-1.5 items-center justify-center h-[36px] px-3 py-2 rounded-full cursor-pointer transition-all duration-300 border outline-none",
                        isSelected
                          ? "bg-base-brand border-base-brand text-white"
                          : "bg-white border-ui-muted text-text-on-light-strong hover:border-base-brand",
                      )}
                    >
                      {amenity.iconComponent ? (
                        <div
                          className={cn(
                            "size-5 flex items-center justify-center shrink-0",
                            isSelected ? "text-white" : "text-text-on-light-strong",
                          )}
                        >
                          {amenity.iconComponent}
                        </div>
                      ) : amenity.iconName ? (
                        <DynamicIcon
                          name={amenity.iconName}
                          className={cn(
                            "size-5 shrink-0",
                            isSelected ? "text-white" : "text-text-on-light-strong",
                          )}
                          aria-hidden
                        />
                      ) : null}
                      <span className="font-body font-normal text-sm leading-[20px] whitespace-nowrap">
                        {amenity.label}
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

export default RoomListingFilter;
