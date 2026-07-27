/* eslint-disable @next/next/no-img-element */
import React, { useState, useEffect, useRef } from "react";
import { SearchData, SearchPropertyLabels } from "./types";
import { DynamicIcon } from "@mhadm/ui-kit/assets/icons";

interface DestinationStepProps {
  searchData: SearchData;
  onChange: (destination: string, selectedExperience?: string) => void;
  onContinue: () => void;
  labels: Required<SearchPropertyLabels>;
}

const RECENT_SEARCHES = [
  { name: "Koh Samui, Thailand", subtitle: "Thailand · 14 properties" },
  { name: "Anvani Riverside", subtitle: "Thailand · 14 properties" },
  { name: "Anantara Bangkok", subtitle: "Thailand · 14 properties" },
];

const TRENDING_WORLDWIDE = [
  { name: "Sydney", country: "Australia" },
  { name: "Paris", country: "France" },
  { name: "Bangkok", country: "Thailand" },
  { name: "Sanya", country: "China" },
];

const CURATED_EXPERIENCES = [
  { name: "FIFA World Cup", country: "United States" },
  { name: "Wimbledon Championships", country: "United Kingdom" },
  { name: "Tennis", country: "Australia" },
  { name: "Golf", country: "France" },
];

const SUGGESTED_RESULTS = [
  {
    name: "Phuket",
    type: "destination",
    subtitle: "Thailand · 14 properties",
    icon: "marker-pin-01",
  },
  {
    name: "Phuket International Airport (HKT)",
    type: "destination",
    subtitle: "Thailand · Airport",
    icon: "airport",
  },
  {
    name: "Anantara Mai Khao Phuket Villas",
    type: "property",
    subtitle: "Phuket, Thailand",
    icon: "apartment",
  },
  {
    name: "Avani+ Patong Phuket",
    type: "property",
    subtitle: "Phuket, Thailand",
    icon: "apartment",
  },
  {
    name: "Elephant Care Park Phuket",
    type: "poi",
    subtitle: "Phuket, Thailand",
    icon: "things-to-do",
  },
  {
    name: "Aquaria Phuket",
    type: "poi",
    subtitle: "Phuket, Thailand",
    icon: "things-to-do",
  },
];

// Beautiful high-resolution placeholder images from Unsplash for mockup data
const TRENDING_IMGS: Record<string, string> = {
  Sydney:
    "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=600&q=80",
  Paris:
    "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80",
  Bangkok:
    "https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=600&q=80",
  Sanya:
    "https://images.unsplash.com/photo-1540206395-68808572332f?auto=format&fit=crop&w=600&q=80",
};

const EXPERIENCES_IMGS: Record<string, string> = {
  "FIFA World Cup":
    "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=600&q=80",
  "Wimbledon Championships":
    "https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?auto=format&fit=crop&w=600&q=80",
  Tennis:
    "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=600&q=80",
  Golf: "https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?auto=format&fit=crop&w=600&q=80",
};

export const DestinationStep: React.FC<DestinationStepProps> = ({
  searchData,
  onChange,
  onContinue,
  labels,
}) => {
  const [activeTab, setActiveTab] = useState<"destination" | "experience">(
    searchData.selectedExperience ? "experience" : "destination",
  );
  const [inputValue, setInputValue] = useState(
    activeTab === "destination"
      ? searchData.destination || ""
      : searchData.selectedExperience || "",
  );

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      inputRef.current?.focus();
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const handleTabChange = (tab: "destination" | "experience") => {
    setActiveTab(tab);
    const newVal =
      tab === "destination"
        ? searchData.destination || ""
        : searchData.selectedExperience || "";
    setInputValue(newVal);

    // Automatically re-focus input on tab switch
    setTimeout(() => {
      inputRef.current?.focus();
    }, 50);
  };

  const handleInputChange = (val: string) => {
    setInputValue(val);
    if (activeTab === "destination") {
      onChange(val, undefined);
    } else {
      onChange("", val);
    }
  };

  const handleClear = () => {
    setInputValue("");
    if (activeTab === "destination") {
      onChange("", undefined);
    } else {
      onChange("", "");
    }
  };

  const handleOptionSelect = (name: string, isExperience = false) => {
    setInputValue(name);
    if (isExperience) {
      onChange("", name);
    } else {
      onChange(name, undefined);
    }
    setTimeout(onContinue, 150);
  };

  const renderHighlightedText = (text: string, query: string) => {
    if (!query.trim()) return text;
    const regex = new RegExp(`(${query})`, "gi");
    const parts = text.split(regex);
    return (
      <>
        {parts.map((part, i) =>
          regex.test(part) ? (
            <span key={i} className="text-base-information">
              {part}
            </span>
          ) : (
            <span key={i}>{part}</span>
          ),
        )}
      </>
    );
  };

  const filteredResults = inputValue
    ? SUGGESTED_RESULTS.filter(
        (item) =>
          item.name.toLowerCase().includes(inputValue.toLowerCase()) ||
          item.subtitle.toLowerCase().includes(inputValue.toLowerCase()),
      )
    : [];

  const filteredExperiences = inputValue
    ? CURATED_EXPERIENCES.filter(
        (item) =>
          item.name.toLowerCase().includes(inputValue.toLowerCase()) ||
          item.country.toLowerCase().includes(inputValue.toLowerCase()),
      )
    : CURATED_EXPERIENCES;

  return (
    <div className="flex flex-col h-full bg-white select-none">
      {/* Sub tabs */}
      <div
        className="bg-base-brand flex items-center justify-between px-4 sm:px-12 sm:justify-center relative shrink-0 w-full"
        data-name="Tabs"
      >
        <button
          type="button"
          onClick={() => handleTabChange("destination")}
          className="flex flex-col gap-[4px] items-center pt-[4px] relative shrink-0 w-1/2 sm:w-[166px] focus:outline-none cursor-pointer"
        >
          <span
            className={`[word-break:break-word] text-[16px] leading-[24px] text-center text-white transition-all ${
              activeTab === "destination"
                ? "font-medium opacity-100"
                : "font-normal opacity-80"
            }`}
          >
            {labels.byDestinationLabel}
          </span>
          <div className="flex h-[9px] items-center justify-center relative shrink-0 w-[16px]">
            {activeTab === "destination" && (
              <svg
                width="16"
                height="9"
                viewBox="0 0 16 9"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M0 9L8 0L16 9H0Z" fill="white" />
              </svg>
            )}
          </div>
        </button>

        <button
          type="button"
          onClick={() => handleTabChange("experience")}
          className="flex flex-col gap-[4px] items-center pt-[4px] relative shrink-0 w-1/2 sm:w-[166px] focus:outline-none cursor-pointer"
        >
          <span
            className={`[word-break:break-word] text-[16px] leading-[24px] text-center text-white transition-all ${
              activeTab === "experience"
                ? "font-medium opacity-100"
                : "font-normal opacity-80"
            }`}
          >
            {labels.byExperienceLabel}
          </span>
          <div className="flex h-[9px] items-center justify-center relative shrink-0 w-[16px]">
            {activeTab === "experience" && (
              <svg
                width="16"
                height="9"
                viewBox="0 0 16 9"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M0 9L8 0L16 9H0Z" fill="white" />
              </svg>
            )}
          </div>
        </button>
      </div>

      {/* Main search and suggestion container */}
      <div className="flex flex-col px-4 sm:px-[48px] py-6 sm:py-[32px] gap-[20px] sm:gap-[24px] w-full bg-white flex-1 overflow-y-auto">
        {/* Search Field Container */}
        <div
          className="bg-white border border-brand-minor-navy-800 flex gap-[12px] items-center px-[16px] py-[12px] rounded-[8px] shrink-0 w-full"
          data-name="SearchField"
        >
          <DynamicIcon
            name="search"
            className="size-[24px] text-text-on-light-strong shrink-0"
          />

          <div className="flex-1 min-w-0 flex flex-col gap-[4px] items-start">
            <span className="font-sans font-medium text-[14px] leading-[20px] text-text-on-light-subtle tracking-[1.4px] uppercase w-full">
              {activeTab === "destination"
                ? labels.whereCanWeTakeYouLabel
                : labels.findWhatMovesYouLabel}
            </span>

            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => handleInputChange(e.target.value)}
              className="w-full bg-transparent font-sans font-bold text-[16px] leading-[24px] text-text-on-light-strong tracking-[0px] placeholder:text-neutral-400 focus:outline-none focus:ring-0 focus:border-none p-0 border-none select-text uppercase"
            />
          </div>

          {inputValue && (
            <button
              type="button"
              onClick={handleClear}
              className="relative shrink-0 size-[24px] flex items-center justify-center text-text-on-light-strong hover:opacity-70 focus:outline-none"
            >
              <DynamicIcon name="close" className="size-[24px]" />
            </button>
          )}
        </div>

        {/* Results List Container */}
        <div
          className="flex flex-col gap-[20px] sm:gap-[24px] w-full"
          data-name="Results-List"
        >
          {activeTab === "destination" ? (
            inputValue ? (
              // Filled input destination tab results
              filteredResults.length > 0 ? (
                <div className="flex flex-col gap-[24px] w-full">
                  {/* Categorized Suggestions */}
                  {/* 1. DESTINATION */}
                  {filteredResults.some((r) => r.type === "destination") && (
                    <div className="flex flex-col gap-[8px] items-start w-full">
                      <span className="font-sans font-bold text-[16px] leading-[24px] tracking-[1.6px] uppercase text-text-on-light-strong w-full">
                        {labels.destinationsSectionTitle}
                      </span>
                      <div className="flex flex-col gap-[4px] w-full">
                        {filteredResults
                          .filter((r) => r.type === "destination")
                          .map((r) => (
                            <button
                              key={r.name}
                              onClick={() => handleOptionSelect(r.name)}
                              className="py-[8px] px-0 sm:p-[8px] hover:bg-neutral-50 sm:rounded-[8px] transition-colors text-left w-full flex items-center gap-[8px] cursor-pointer focus:outline-none"
                            >
                              <DynamicIcon
                                name={r.icon}
                                className="size-[24px] text-text-on-light-strong shrink-0"
                              />
                              <div className="flex-1 min-w-0 flex flex-col">
                                <span className="font-sans font-semibold text-[16px] leading-[24px] text-base-information">
                                  {renderHighlightedText(r.name, inputValue)}
                                </span>
                                <span className="font-sans font-normal text-[14px] leading-[20px] text-ui-medium">
                                  {r.subtitle}
                                </span>
                              </div>
                            </button>
                          ))}
                      </div>
                    </div>
                  )}

                  {/* 2. PROPERTIES */}
                  {filteredResults.some((r) => r.type === "property") && (
                    <div className="flex flex-col gap-[8px] items-start w-full">
                      <span className="font-sans font-bold text-[16px] leading-[24px] tracking-[1.6px] uppercase text-text-on-light-strong w-full">
                        {labels.propertiesSectionTitle}
                      </span>
                      <div className="flex flex-col gap-[4px] w-full">
                        {filteredResults
                          .filter((r) => r.type === "property")
                          .map((r) => (
                            <button
                              key={r.name}
                              onClick={() => handleOptionSelect(r.name)}
                              className="py-[8px] px-0 sm:p-[8px] hover:bg-neutral-50 sm:rounded-[8px] transition-colors text-left w-full flex items-center gap-[8px] cursor-pointer focus:outline-none"
                            >
                              <DynamicIcon
                                name={r.icon}
                                className="size-[24px] text-text-on-light-strong shrink-0"
                              />
                              <div className="flex-1 min-w-0 flex flex-col">
                                <span className="font-sans font-semibold text-[16px] leading-[24px] text-text-on-light-strong">
                                  {renderHighlightedText(r.name, inputValue)}
                                </span>
                                <span className="font-sans font-normal text-[14px] leading-[20px] text-ui-medium">
                                  {r.subtitle}
                                </span>
                              </div>
                            </button>
                          ))}
                      </div>
                    </div>
                  )}

                  {/* 3. POINTS OF INTEREST */}
                  {filteredResults.some((r) => r.type === "poi") && (
                    <div className="flex flex-col gap-[8px] items-start w-full">
                      <span className="font-sans font-bold text-[16px] leading-[24px] tracking-[1.6px] uppercase text-text-on-light-strong w-full">
                        {labels.pointsOfInterestSectionTitle}
                      </span>
                      <div className="flex flex-col gap-[4px] w-full">
                        {filteredResults
                          .filter((r) => r.type === "poi")
                          .map((r) => (
                            <button
                              key={r.name}
                              onClick={() => handleOptionSelect(r.name)}
                              className="py-[8px] px-0 sm:p-[8px] hover:bg-neutral-50 sm:rounded-[8px] transition-colors text-left w-full flex items-center gap-[8px] cursor-pointer focus:outline-none"
                            >
                              <DynamicIcon
                                name={r.icon}
                                className="size-[24px] text-text-on-light-strong shrink-0"
                              />
                              <div className="flex-1 min-w-0 flex flex-col">
                                <span className="font-sans font-semibold text-[16px] leading-[24px] text-text-on-light-strong">
                                  {renderHighlightedText(r.name, inputValue)}
                                </span>
                                <span className="font-sans font-normal text-[14px] leading-[20px] text-ui-medium">
                                  {r.subtitle}
                                </span>
                              </div>
                            </button>
                          ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center py-12 text-text-on-light-subtle text-[16px]">
                  {labels.noMatchingDestinationsLabel}
                </div>
              )
            ) : (
              // Empty input destination tab defaults (Current location + Recent searches + Trending worldwide)
              <div className="flex flex-col gap-[24px] w-full">
                {/* Use my current location */}
                <button
                  type="button"
                  onClick={() => handleOptionSelect(labels.nearBangkokLabel || "Bangkok, Thailand")}
                  className="flex flex-col items-start justify-center min-h-[60px] py-[8px] px-0 sm:p-[8px] w-full hover:bg-neutral-50 sm:rounded-[8px] transition-colors cursor-pointer text-left focus:outline-none"
                >
                  <div className="flex gap-[8px] items-center min-h-[44px] w-full">
                    <DynamicIcon
                      name="current-location"
                      className="size-[24px] text-text-on-light-strong shrink-0"
                    />
                    <div className="flex-1 min-w-0 flex flex-col justify-center">
                      <span className="font-sans font-medium text-[16px] leading-[24px] text-text-on-light-strong">
                        {labels.useCurrentLocationLabel}
                      </span>
                      <span className="font-sans font-normal text-[14px] leading-[20px] text-ui-medium">
                        {labels.nearBangkokLabel}
                      </span>
                    </div>
                  </div>
                </button>

                {/* RECENT SEARCHES */}
                <div className="flex flex-col gap-[8px] items-start w-full">
                  <span className="font-sans font-bold text-[16px] leading-[24px] tracking-[1.6px] uppercase text-text-on-light-strong w-full">
                    {labels.recentSearchesSectionTitle}
                  </span>
                  <div className="flex flex-col gap-[4px] w-full">
                    {RECENT_SEARCHES.map((item) => (
                      <button
                        key={item.name}
                        onClick={() => handleOptionSelect(item.name)}
                        className="py-[8px] px-0 sm:p-[8px] hover:bg-neutral-50 sm:rounded-[8px] transition-colors text-left w-full flex items-center gap-[8px] cursor-pointer focus:outline-none"
                      >
                        <DynamicIcon
                          name="recent"
                          className="size-[24px] text-text-on-light-strong shrink-0"
                        />
                        <div className="flex-1 min-w-0 flex flex-col">
                          <span className="font-sans font-semibold text-[16px] leading-[24px] text-text-on-light-strong">
                            {item.name}
                          </span>
                          <span className="font-sans font-normal text-[14px] leading-[20px] text-ui-medium">
                            {item.subtitle}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* TRENDING WORLDWIDE */}
                <div className="flex flex-col gap-[8px] items-start w-full">
                  <span className="font-sans font-bold text-[16px] leading-[24px] tracking-[1.6px] uppercase text-text-on-light-strong w-full">
                    {labels.exploreTheWorldSectionTitle}
                  </span>
                  <div className="grid grid-cols-2 gap-[11px] sm:gap-[12px] w-full">
                    {TRENDING_WORLDWIDE.map((item) => (
                      <button
                        key={item.name}
                        type="button"
                        onClick={() =>
                          handleOptionSelect(`${item.name}, ${item.country}`)
                        }
                        className="bg-base-brand h-[222px] sm:h-[202px] rounded-[8px] overflow-hidden relative cursor-pointer group w-full text-left focus:outline-none"
                      >
                        <img
                          src={TRENDING_IMGS[item.name]}
                          alt={item.name}
                          className="absolute inset-0 size-full object-cover group-hover:scale-105 transition-transform duration-500 pointer-events-none"
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(0,0,0,0.1)] from-[30%] to-[rgba(0,0,0,0.4)] to-[80%] pointer-events-none" />

                        <div className="absolute top-0 left-0 right-0 py-[16px] px-[12px] flex items-center justify-center text-center pointer-events-none">
                          <span className="font-sans font-semibold text-[14px] leading-[16px] tracking-[1.4px] uppercase text-white">
                            {item.country}
                          </span>
                        </div>

                        <div className="absolute bottom-[0.33px] left-0 right-0 p-[24px] flex flex-col items-center justify-center text-center pointer-events-none">
                          <span className="font-display font-bold text-[30px] leading-[27px] text-white uppercase tracking-normal">
                            {item.name}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )
          ) : (
            // Experience Tab
            <div className="flex flex-col gap-[20px] sm:gap-[24px] w-full">
              {/* Use my current location (also shown on Experience tab in Figma) */}
              <button
                type="button"
                onClick={() => handleOptionSelect(labels.nearBangkokLabel || "Bangkok, Thailand")}
                className="flex flex-col items-start justify-center min-h-[60px] py-[8px] px-0 sm:p-[8px] w-full hover:bg-neutral-50 sm:rounded-[8px] transition-colors cursor-pointer text-left focus:outline-none"
              >
                <div className="flex gap-[8px] items-center min-h-[44px] w-full">
                  <DynamicIcon
                    name="current-location"
                    className="size-[24px] text-text-on-light-strong shrink-0"
                  />
                  <div className="flex-1 min-w-0 flex flex-col justify-center">
                    <span className="font-sans font-medium text-[16px] leading-[24px] text-text-on-light-strong">
                      {labels.useCurrentLocationLabel}
                    </span>
                    <span className="font-sans font-normal text-[14px] leading-[20px] text-ui-medium">
                      {labels.nearBangkokLabel}
                    </span>
                  </div>
                </div>
              </button>

              {/* CURATED EXPERIENCES */}
              {filteredExperiences.length > 0 && (
                <div className="flex flex-col gap-[8px] items-start w-full">
                  <span className="font-sans font-bold text-[16px] leading-[24px] tracking-[1.6px] uppercase text-text-on-light-strong w-full">
                    {labels.curatedExperiencesSectionTitle}
                  </span>

                  <div className="grid grid-cols-2 gap-[11px] sm:gap-[12px] w-full">
                    {filteredExperiences.map((item) => (
                      <button
                        key={item.name}
                        type="button"
                        onClick={() => handleOptionSelect(item.name, true)}
                        className="bg-base-brand h-[222px] sm:h-[202px] rounded-[8px] overflow-hidden relative cursor-pointer group w-full text-left focus:outline-none"
                      >
                        <img
                          src={
                            EXPERIENCES_IMGS[item.name] || TRENDING_IMGS.Sydney
                          }
                          alt={item.name}
                          className="absolute inset-0 size-full object-cover group-hover:scale-105 transition-transform duration-500 pointer-events-none"
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(0,0,0,0.1)] from-[30%] to-[rgba(0,0,0,0.4)] to-[80%] pointer-events-none" />

                        <div className="absolute top-0 left-0 right-0 py-[16px] px-[12px] flex items-center justify-center pointer-events-none">
                          <span className="font-sans font-semibold text-[14px] leading-[16px] tracking-[1.4px] uppercase text-white">
                            {item.country}
                          </span>
                        </div>

                        <div className="absolute bottom-[0.33px] left-0 right-0 p-[24px] flex flex-col items-center justify-center text-center pointer-events-none">
                          <span className="font-display font-bold text-[30px] leading-[27px] text-white uppercase tracking-normal whitespace-normal break-words">
                            {item.name}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
