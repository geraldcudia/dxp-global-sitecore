import React, { useState } from "react";
import { SearchData, SearchStep, SearchPropertyLabels } from "./types";
import { formatDateRange, formatGuests } from "./utils";
import { Modal } from "../Modal";
import { ModalFooter } from "./ModalFooter";
import { ChevronDownIcon } from "../../../assets/icons/generated";

interface SummaryStepProps {
  searchData: SearchData;
  onEdit: (step: SearchStep) => void;
  onBack: () => void;
  onClose: () => void;
  onSearch: (data: SearchData) => void;
  labels: Required<SearchPropertyLabels>;
}

const getDestinationImage = (destination: string) => {
  const dest = (destination || "").toLowerCase();
  if (dest.includes("phuket")) {
    return "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=800&q=80";
  }
  if (dest.includes("bangkok")) {
    return "https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=800&q=80";
  }
  if (dest.includes("bali")) {
    return "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80";
  }
  return "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80";
};

const getCountryFromDestination = (destination: string) => {
  if (!destination) return "Thailand";
  const parts = destination.split(",");
  if (parts.length > 1) {
    return parts[parts.length - 1].trim();
  }
  const destLower = destination.toLowerCase();
  if (
    destLower.includes("phuket") ||
    destLower.includes("bangkok") ||
    destLower.includes("samui")
  ) {
    return "Thailand";
  }
  if (destLower.includes("bali") || destLower.includes("jakarta")) {
    return "Indonesia";
  }
  return "Thailand";
};

const getCityFromDestination = (
  destination: string,
  phuketFallback: string,
) => {
  if (!destination) return phuketFallback;
  const parts = destination.split(",");
  return parts[0].trim();
};

export const SummaryStep: React.FC<SummaryStepProps> = ({
  searchData,
  onEdit,
  onBack,
  onClose,
  onSearch,
  labels,
}) => {
  const [promoCode, setPromoCode] = useState(searchData.promoCode || "");
  const [isPromoExpanded, setIsPromoExpanded] = useState(
    !!searchData.promoCode,
  );
  const [includeTaxes, setIncludeTaxes] = useState(false);

  const handleSearchClick = () => {
    onSearch({
      ...searchData,
      promoCode: promoCode ? promoCode : undefined,
    });
  };

  const Toggle = ({
    checked,
    onChange,
  }: {
    checked: boolean;
    onChange: () => void;
  }) => {
    return (
      <button
        type="button"
        onClick={onChange}
        className={`relative inline-flex h-[32px] w-[56px] shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
          checked ? "bg-base-brand" : "bg-[#e4e4e4]"
        }`}
      >
        <span
          className={`pointer-events-none inline-block h-[28px] w-[28px] transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
            checked ? "translate-x-[24px]" : "translate-x-0"
          }`}
        />
      </button>
    );
  };

  const destination = searchData.destination || labels.phuketFallbackLabel;
  const country = getCountryFromDestination(destination);
  const city = getCityFromDestination(destination, labels.phuketFallbackLabel);

  return (
    <div className="flex flex-col h-full bg-white select-none">
      <Modal.Header
        title={labels.headerReviewDetailsTitle}
        onBack={onBack}
        onClose={onClose}
        showBack={true}
        theme="dark"
      />

      {/* Main scrollable body matching exact spacing, colors, and margins from Figma */}
      <div className="flex-1 overflow-y-auto px-[16px] md:px-[24px] py-[16px] md:py-[24px]">
        <div className="flex flex-col gap-[16px] max-w-[440px] mx-auto w-full">
          {/* Image Card Navigation */}
          <div className="relative w-full aspect-[343/228.6] md:h-[293px] md:aspect-none bg-base-brand overflow-clip rounded-[8px] shrink-0 shadow-sm">
            <img
              alt={destination}
              className="absolute inset-0 max-w-none object-cover pointer-events-none size-full animate-fade-in"
              src={getDestinationImage(destination)}
            />
            {/* Dark overlay with gradience exactly matching Figma */}
            <div className="absolute bg-gradient-to-b from-[rgba(0,0,0,0.1)] via-[rgba(0,0,0,0.2)] to-[rgba(0,0,0,0.4)] inset-0" />

            {/* Top Region Title: Country Name */}
            <div className="absolute top-0 left-0 right-0 py-[16px] px-[12px] flex items-center justify-center">
              <span className="font-sans font-semibold text-[16px] leading-[24px] text-white tracking-[1.6px] uppercase text-center drop-shadow-sm">
                {country}
              </span>
            </div>

            {/* Bottom Region Title: City Name */}
            <div className="absolute bottom-0 left-0 right-0 pb-[32px] pt-[16px] px-[12px] flex flex-col items-center">
              <span className="font-header md:text-[72px] text-[30px] md:leading-[64px] leading-[27px] font-semibold text-white tracking-normal text-center uppercase drop-shadow-md">
                {city}
              </span>
              <div className="h-[20px] w-[1px] bg-white/60 mt-2" />
            </div>
          </div>

          {/* Selections Section matching Figma layout precisely */}
          <div className="flex flex-col gap-[4px] w-full">
            {/* Destination Selection Row */}
            <div className="flex justify-between items-center py-[8px] w-full border-b border-neutral-100/40">
              <div className="flex flex-col gap-[4px] items-start min-w-0">
                <span className="text-[14px] font-medium text-text-on-light-subtle tracking-[1.4px] uppercase leading-[20px]">
                  {labels.destinationLabel}
                </span>
                <span className="text-[16px] font-bold text-text-on-light-strong leading-[24px] truncate max-w-full">
                  {destination}
                </span>
              </div>
              <button
                type="button"
                onClick={() => onEdit("destination")}
                className="text-[14px] font-medium text-text-on-light-strong tracking-[1.4px] uppercase hover:opacity-80 transition-opacity underline decoration-1 underline-offset-4 font-sans"
              >
                {labels.editLabel}
              </button>
            </div>

            {/* Stay Dates Selection Row */}
            <div className="flex justify-between items-center py-[8px] w-full border-b border-neutral-100/40">
              <div className="flex flex-col gap-[4px] items-start min-w-0">
                <span className="text-[14px] font-medium text-text-on-light-subtle tracking-[1.4px] uppercase leading-[20px]">
                  {labels.datesLabel}
                </span>
                <span className="text-[16px] font-bold text-text-on-light-strong leading-[24px] truncate max-w-full">
                  {formatDateRange(
                    searchData.checkIn,
                    searchData.checkOut,
                    labels.selectDatesLabel,
                  )}
                </span>
              </div>
              <button
                type="button"
                onClick={() => onEdit("dates")}
                className="text-[14px] font-medium text-text-on-light-strong tracking-[1.4px] uppercase hover:opacity-80 transition-opacity underline decoration-1 underline-offset-4 font-sans"
              >
                {labels.editLabel}
              </button>
            </div>

            {/* Rooms and Guests Selection Row */}
            <div className="flex justify-between items-center py-[8px] w-full">
              <div className="flex flex-col gap-[4px] items-start min-w-0">
                <span className="text-[14px] font-medium text-text-on-light-subtle tracking-[1.4px] uppercase leading-[20px]">
                  {labels.roomsLabel}
                </span>
                <span className="text-[16px] font-bold text-text-on-light-strong leading-[24px] truncate max-w-full">
                  {formatGuests(
                    searchData.rooms,
                    searchData.adults,
                    searchData.children,
                    labels.roomSingleLabel,
                    labels.roomPluralLabel,
                    labels.guestSingleLabel,
                    labels.guestPluralLabel,
                  )}
                </span>
              </div>
              <button
                type="button"
                onClick={() => onEdit("guests")}
                className="text-[14px] font-medium text-text-on-light-strong tracking-[1.4px] uppercase hover:opacity-80 transition-opacity underline decoration-1 underline-offset-4 font-sans"
              >
                {labels.editLabel}
              </button>
            </div>
          </div>

          {/* Divider */}
          <div className="w-full h-[1px] bg-neutral-200/80 my-2" />

          {/* Accordion and Switch Settings */}
          <div className="flex flex-col gap-[4px] w-full">
            {/* Promo Code Accordion */}
            <div className="w-full">
              <button
                type="button"
                onClick={() => setIsPromoExpanded(!isPromoExpanded)}
                className="flex justify-between items-center w-full py-[12px] text-left focus:outline-none"
              >
                <span className="text-[16px] font-semibold text-text-on-light-strong leading-[24px]">
                  {labels.addPromoCodeLabel}
                </span>
                <ChevronDownIcon
                  className={`w-5 h-5 text-text-on-light-strong transition-transform duration-200 ${
                    isPromoExpanded ? "rotate-180" : ""
                  }`}
                />
              </button>
              {isPromoExpanded && (
                <div className="pb-[12px] pt-1 transition-all duration-200">
                  <input
                    id="promo"
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder={labels.enterPromoCodePlaceholder}
                    className="w-full bg-neutral-50 border border-neutral-200 rounded-[8px] px-4 py-3 text-sm font-semibold uppercase tracking-wider text-text-on-light-strong placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-base-brand/20 focus:border-base-brand transition-all font-sans"
                  />
                </div>
              )}
            </div>

            {/* Include taxes and fees Switch Toggle */}
            <div className="flex justify-between items-center py-[12px] w-full">
              <span className="text-[16px] font-semibold text-text-on-light-strong leading-[24px]">
                {labels.includeTaxesLabel}
              </span>
              <Toggle
                checked={includeTaxes}
                onChange={() => setIncludeTaxes(!includeTaxes)}
              />
            </div>
          </div>
        </div>
      </div>
      <Modal.Footer>
        <ModalFooter
          onContinue={handleSearchClick}
          continueLabel={labels.searchPropertiesLabel}
          labels={labels}
        />
      </Modal.Footer>
    </div>
  );
};
