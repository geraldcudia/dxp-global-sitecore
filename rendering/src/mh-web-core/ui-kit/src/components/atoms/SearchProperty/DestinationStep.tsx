/* eslint-disable @next/next/no-img-element */
import React, { useState, useEffect, useRef } from "react";
import { useRouter, useParams } from "next/navigation";
import { SearchData, SearchPropertyLabels } from "./types";
import { DynamicIcon } from "@mhadm/ui-kit/assets/icons";
import {
  getDestinationSearch,
  type DestinationSearchData,
} from "../../../../../sdk-api/src";
import { useAtomValue, useSetAtom } from "jotai";
import { searchExploreAtom, loadSearchExploreAtom, resolveLocale } from "./search-state";

interface DestinationStepProps {
  searchData: SearchData;
  onChange: (
    destination: string,
    selectedExperience?: string,
    cityCode?: string,
    countryCode?: string,
    destinationType?: string,
  ) => void;
  onContinue: () => void;
  labels: Required<SearchPropertyLabels>;
  propertyDetailUrl?: string;
}

export const DestinationStep: React.FC<DestinationStepProps> = ({
  searchData,
  onChange,
  onContinue,
  labels,
  propertyDetailUrl,
}) => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"destination" | "experience">(
    searchData.selectedExperience ? "experience" : "destination",
  );
  const [inputValue, setInputValue] = useState(
    activeTab === "destination"
      ? searchData.destination || ""
      : searchData.selectedExperience || "",
  );
  const exploreState = useAtomValue(searchExploreAtom);
  const loadSearchExplore = useSetAtom(loadSearchExploreAtom);
  const { trendingItems, experienceItems, exploreTitles } = exploreState;

  const [apiSearchResults, setApiSearchResults] =
    useState<DestinationSearchData | null>(null);
  const [isSearching, setIsSearching] = useState(false);

  const [recentSearches, setRecentSearches] = useState<
    Array<{
      title: string;
      destinationType: string;
      cityCode?: string;
      countryCode?: string;
      countryName?: string;
      propertyCount?: number;
    }>
  >([]);

  const [hasLocationAccess, setHasLocationAccess] = useState<boolean>(false);
  const [currentLocationText, setCurrentLocationText] = useState<string>("");

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      inputRef.current?.focus();
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const params = useParams();
  const locale = (params?.locale as string) || "";

  useEffect(() => {
    loadSearchExplore(locale);
  }, [loadSearchExplore, locale]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("recent_searches");
      if (stored) {
        setRecentSearches(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Failed to read recent searches from localStorage:", e);
    }
  }, []);

  const fetchLocationString = async (
    lat: number,
    lon: number,
  ): Promise<string> => {
    const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
    if (!apiKey) {
      console.warn("Google Maps API Key is missing.");
      return "";
    }

    try {
      const res = await fetch(
        `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lon}&key=${apiKey}`,
      );

      if (!res.ok) return "";

      const data = await res.json();
      if (data.status !== "OK" || !data.results || data.results.length === 0) {
        return "";
      }

      const result = data.results[0];
      const addressComponents = result.address_components || [];

      // Find city (locality, suburb, administrative_area_level_2)
      let city = "";
      const cityTypes = [
        "locality",
        "sublocality_level_1",
        "administrative_area_level_2",
        "postal_town",
      ];
      for (const type of cityTypes) {
        const comp = addressComponents.find(
          (c: { types: string[]; long_name: string }) => c.types.includes(type),
        );
        if (comp) {
          city = comp.long_name;
          break;
        }
      }

      // Find country
      let country = "";
      const countryComp = addressComponents.find(
        (c: { types: string[]; long_name: string }) =>
          c.types.includes("country"),
      );
      if (countryComp) {
        country = countryComp.long_name;
      }

      return city && country ? `${city}, ${country}` : city || country || "";
    } catch (e) {
      console.error("Failed to reverse geocode:", e);
      return "";
    }
  };

  useEffect(() => {
    if (typeof window !== "undefined" && navigator.geolocation) {
      // Small wrapper to handle setting state after getting coords
      const handleLocationSuccess = async (pos: GeolocationPosition) => {
        const locText = await fetchLocationString(
          pos.coords.latitude,
          pos.coords.longitude,
        );
        if (locText) {
          setCurrentLocationText(locText);
        }
      };

      if (navigator.permissions) {
        navigator.permissions
          .query({ name: "geolocation" as PermissionName })
          .then((result) => {
            if (result.state === "granted") {
              setHasLocationAccess(true);
              navigator.geolocation.getCurrentPosition(
                handleLocationSuccess,
                () => setHasLocationAccess(false),
              );
            } else {
              setHasLocationAccess(false);
            }

            // Listen for permission changes in real-time
            result.onchange = () => {
              if (result.state === "granted") {
                setHasLocationAccess(true);
                navigator.geolocation.getCurrentPosition(
                  handleLocationSuccess,
                  () => setHasLocationAccess(false),
                );
              } else {
                setHasLocationAccess(false);
                setCurrentLocationText("");
              }
            };
          })
          .catch((err) => console.error("Permissions query error:", err));
      }
    }
  }, []);

  const handleCurrentLocationClick = () => {
    // If we already have access and text, just autofill it.
    if (hasLocationAccess && currentLocationText) {
      setInputValue(currentLocationText);
      return;
    }

    // Otherwise, request position (triggers browser prompt if unasked)
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          setHasLocationAccess(true);
          const locText = await fetchLocationString(
            position.coords.latitude,
            position.coords.longitude,
          );

          if (locText) {
            setCurrentLocationText(locText);
            setInputValue(locText);
          }
        },
        (err) => {
          console.error("Failed to get geolocation on click:", err);
          setHasLocationAccess(false);
          if (err.code === err.PERMISSION_DENIED) {
            alert(
              "Location access is blocked. Please allow location access in your browser settings to use this feature.",
            );
          }
        },
        { timeout: 10000 },
      );
    } else {
      alert("Geolocation is not supported by your browser.");
    }
  };

  useEffect(() => {
    if (!inputValue || inputValue.trim().length < 2) {
      setApiSearchResults(null);
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    const delayDebounceFn = setTimeout(async () => {
      try {
        const resolvedLocale = resolveLocale(locale);
        const response = await getDestinationSearch(
          { q: inputValue },
          {
            headers: {
              "x-language": resolvedLocale,
            },
          },
        );
        if (response.status === 200 && response.data) {
          setApiSearchResults(response.data.data);
        }
      } catch (err) {
        console.error("Failed to fetch destination search results:", err);
      } finally {
        setIsSearching(false);
      }
    }, 1000);

    return () => clearTimeout(delayDebounceFn);
  }, [inputValue, locale]);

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

  const handleDestinationSelect = (dest: {
    title: string;
    destinationType: string;
    cityCode?: string;
    countryCode?: string;
    countryName?: string;
    propertyCount?: number;
  }) => {
    try {
      const stored = localStorage.getItem("recent_searches");
      let recent: Array<{
        title: string;
        destinationType: string;
        cityCode?: string;
        countryCode?: string;
        countryName?: string;
        propertyCount?: number;
      }> = stored ? JSON.parse(stored) : [];

      const newItem = {
        title: dest.title,
        destinationType: dest.destinationType,
        cityCode: dest.cityCode,
        countryCode: dest.countryCode,
        countryName: dest.countryName,
        propertyCount: dest.propertyCount,
      };

      recent = recent.filter((item) => item.title !== newItem.title);
      recent.unshift(newItem);
      if (recent.length > 3) {
        recent = recent.slice(0, 3);
      }

      localStorage.setItem("recent_searches", JSON.stringify(recent));
      setRecentSearches(recent);
    } catch (e) {
      console.error("Failed to update recent searches in localStorage:", e);
    }

    setInputValue(dest.title);

    const cityCode =
      dest.destinationType === "city" ? dest.cityCode : undefined;
    const countryCode =
      dest.destinationType === "country" ? dest.countryCode : undefined;

    onChange(
      dest.title,
      undefined,
      cityCode,
      countryCode,
      dest.destinationType,
    );
    setTimeout(onContinue, 150);
  };

  const handlePropertySelect = (property: {
    propertyId: string;
    title: string;
  }) => {
    onChange(property.title, undefined);

    const updatedSearchData = {
      ...searchData,
      destination: property.title,
    };

    const params = new URLSearchParams();
    if (updatedSearchData.destination)
      params.set("destination", updatedSearchData.destination);
    if (updatedSearchData.checkIn)
      params.set("checkIn", updatedSearchData.checkIn);
    if (updatedSearchData.checkOut)
      params.set("checkOut", updatedSearchData.checkOut);
    if (updatedSearchData.rooms)
      params.set("rooms", updatedSearchData.rooms.toString());
    if (updatedSearchData.adults)
      params.set("adults", updatedSearchData.adults.toString());
    if (updatedSearchData.children !== undefined)
      params.set("child", updatedSearchData.children.toString());
    if (updatedSearchData.selectedExperience)
      params.set("selectedExperience", updatedSearchData.selectedExperience);
    if (updatedSearchData.promoCode)
      params.set("promoCode", updatedSearchData.promoCode);
    if (updatedSearchData.cityCode)
      params.set("cityCode", updatedSearchData.cityCode);
    if (updatedSearchData.countryCode)
      params.set("countryCode", updatedSearchData.countryCode);

    let baseUrl = "";
    const detailUrl = propertyDetailUrl || "/property-details";
    if (detailUrl.includes("{propertyId}")) {
      baseUrl = detailUrl.replace("{propertyId}", property.propertyId);
    } else {
      const base = detailUrl.endsWith("/") ? detailUrl.slice(0, -1) : detailUrl;
      baseUrl = `${base}/${property.propertyId}`;
    }

    const finalUrl = `${baseUrl}?${params.toString()}`;
    router.push(finalUrl);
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
            <span key={i} className="text-functional-info-500">
              {part}
            </span>
          ) : (
            <span key={i}>{part}</span>
          ),
        )}
      </>
    );
  };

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
              className="w-full bg-transparent font-sans font-bold text-[16px] leading-[24px] text-text-on-light-strong tracking-[0px] placeholder:text-neutral-400 focus:outline-none focus:ring-0 focus:border-none p-0 border-none select-text"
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
              inputValue.trim().length >= 2 ? (
                (apiSearchResults?.destinations?.length || 0) > 0 ||
                (apiSearchResults?.properties?.length || 0) > 0 ? (
                  <div className="flex flex-col gap-[24px] w-full">
                    {/* 1. DESTINATION FROM API */}
                    {apiSearchResults?.destinations &&
                      apiSearchResults.destinations.length > 0 && (
                        <div className="flex flex-col gap-[8px] items-start w-full">
                          <span className="font-sans font-bold text-[16px] leading-[24px] tracking-[1.6px] uppercase text-text-on-light-strong w-full">
                            {labels.destinationsSectionTitle}
                          </span>
                          <div className="flex flex-col gap-[4px] w-full">
                            {apiSearchResults.destinations.map((r) => (
                              <button
                                key={r.id}
                                onClick={() =>
                                  handleDestinationSelect({
                                    title: r.title,
                                    destinationType: r.destinationType,
                                    cityCode: r.cityCode,
                                    countryCode: r.countryCode,
                                    countryName: r.countryName,
                                    propertyCount: r.propertyCount,
                                  })
                                }
                                className="py-[8px] px-0 sm:p-[8px] hover:bg-neutral-50 sm:rounded-[8px] transition-colors text-left w-full flex items-center gap-[8px] cursor-pointer focus:outline-none"
                              >
                                <DynamicIcon
                                  name="marker-pin-01"
                                  className="size-[24px] text-text-on-light-strong shrink-0"
                                />
                                <div className="flex-1 min-w-0 flex flex-col">
                                  <span className="font-sans font-semibold text-[16px] leading-[24px] text-functional-info-500">
                                    {renderHighlightedText(r.title, inputValue)}
                                  </span>
                                  <span className="font-sans font-normal text-[14px] leading-[20px] text-ui-medium">
                                    {r.countryName || ""}
                                    {r.propertyCount
                                      ? `, ${r.propertyCount} properties`
                                      : ""}
                                  </span>
                                </div>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                    {/* 2. PROPERTIES FROM API */}
                    {apiSearchResults?.properties &&
                      apiSearchResults.properties.length > 0 && (
                        <div className="flex flex-col gap-[8px] items-start w-full">
                          <span className="font-sans font-bold text-[16px] leading-[24px] tracking-[1.6px] uppercase text-text-on-light-strong w-full">
                            {labels.propertiesSectionTitle}
                          </span>
                          <div className="flex flex-col gap-[4px] w-full">
                            {apiSearchResults.properties.map((r) => (
                              <button
                                key={r.id}
                                onClick={() => handlePropertySelect(r)}
                                className="py-[8px] px-0 sm:p-[8px] hover:bg-neutral-50 sm:rounded-[8px] transition-colors text-left w-full flex items-center gap-[8px] cursor-pointer focus:outline-none"
                              >
                                <DynamicIcon
                                  name="apartment"
                                  className="size-[24px] text-text-on-light-strong shrink-0"
                                />
                                <div className="flex-1 min-w-0 flex flex-col">
                                  <span className="font-sans font-semibold text-[16px] leading-[24px] text-text-on-light-strong">
                                    {renderHighlightedText(r.title, inputValue)}
                                  </span>
                                  <span className="font-sans font-normal text-[14px] leading-[20px] text-ui-medium">
                                    {r.cityName}
                                    {r.countryName ? `, ${r.countryName}` : ""}
                                  </span>
                                </div>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                  </div>
                ) : isSearching ? (
                  <div className="text-center py-12 text-text-on-light-subtle text-[16px]">
                    {"Searching..."}
                  </div>
                ) : (
                  <div className="text-center py-12 text-text-on-light-subtle text-[16px]">
                    {labels.noMatchingDestinationsLabel}
                  </div>
                )
              ) : null
            ) : (
              // Empty input destination tab defaults (Current location + Recent searches + Trending worldwide)
              <div className="flex flex-col gap-[24px] w-full">
                {/* Use my current location */}
                <button
                  type="button"
                  onClick={handleCurrentLocationClick}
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
                      {hasLocationAccess === false ? (
                        <span className="font-sans font-normal text-[14px] leading-[20px] text-ui-medium underline">
                          {labels.turnOnLocationAccessLabel}
                        </span>
                      ) : currentLocationText ? (
                        <span className="font-sans font-normal text-[14px] leading-[20px] text-ui-medium">
                          {`${labels.nearLabel} ${currentLocationText}`}
                        </span>
                      ) : null}
                    </div>
                  </div>
                </button>

                {/* RECENT SEARCHES */}
                {recentSearches.length > 0 && (
                  <div className="flex flex-col gap-[8px] items-start w-full">
                    <span className="font-sans font-bold text-[16px] leading-[24px] tracking-[1.6px] uppercase text-text-on-light-strong w-full">
                      {labels.recentSearchesSectionTitle}
                    </span>
                    <div className="flex flex-col gap-[4px] w-full">
                      {recentSearches.map((item) => (
                        <button
                          key={item.title}
                          onClick={() =>
                            handleDestinationSelect({
                              title: item.title,
                              destinationType: item.destinationType,
                              cityCode: item.cityCode,
                              countryCode: item.countryCode,
                              countryName: item.countryName,
                              propertyCount: item.propertyCount,
                            })
                          }
                          className="py-[8px] px-0 sm:p-[8px] hover:bg-neutral-50 sm:rounded-[8px] transition-colors text-left w-full flex items-center gap-[8px] cursor-pointer focus:outline-none"
                        >
                          <DynamicIcon
                            name="marker-pin-01"
                            className="size-[24px] text-text-on-light-strong shrink-0"
                          />
                          <div className="flex-1 min-w-0 flex flex-col">
                            <span className="font-sans font-semibold text-[16px] leading-[24px] text-text-on-light-strong">
                              {item.title}
                            </span>
                            <span className="font-sans font-normal text-[14px] leading-[20px] text-ui-medium">
                              {item.countryName || ""}
                              {item.propertyCount
                                ? `, ${item.propertyCount} properties`
                                : ""}
                            </span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* TRENDING WORLDWIDE */}
                {trendingItems.length > 0 && (
                  <div className="flex flex-col gap-[8px] items-start w-full">
                    <span className="font-sans font-bold text-[16px] leading-[24px] tracking-[1.6px] uppercase text-text-on-light-strong w-full">
                      {exploreTitles.destination ||
                        labels.exploreTheWorldSectionTitle}
                    </span>
                    <div className="grid grid-cols-2 gap-[11px] sm:gap-[12px] w-full">
                      {trendingItems.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          // onClick={() =>
                          //   handleDestinationSelect({
                          //     title: item.subtitle
                          //       ? `${item.title}, ${item.subtitle}`
                          //       : item.title,
                          //     destinationType: "",
                          //   })
                          // }
                          className="bg-base-brand h-[222px] sm:h-[202px] rounded-[8px] overflow-hidden relative cursor-pointer group w-full text-left focus:outline-none"
                        >
                          <img
                            src={item.imageUrl}
                            alt={item.title}
                            className="absolute inset-0 size-full object-cover group-hover:scale-105 transition-transform duration-500 pointer-events-none"
                          />
                          <div className="absolute inset-0 bg-gradient-to-b from-[rgba(0,0,0,0.1)] from-[30%] to-[rgba(0,0,0,0.4)] to-[80%] pointer-events-none" />

                          {item.subtitle && (
                            <div className="absolute top-0 left-0 right-0 py-[16px] px-[12px] flex items-center justify-center text-center pointer-events-none">
                              <span className="font-sans font-semibold text-[14px] leading-[16px] tracking-[1.4px] uppercase text-white">
                                {item.subtitle}
                              </span>
                            </div>
                          )}

                          <div className="absolute bottom-[0.33px] left-0 right-0 p-[24px] flex flex-col items-center justify-center text-center pointer-events-none">
                            <span className="font-display font-bold text-[30px] leading-[27px] text-white uppercase tracking-normal">
                              {item.title}
                            </span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )
          ) : (
            // Experience Tab
            <div className="flex flex-col gap-[20px] sm:gap-[24px] w-full">
              {/* Use my current location (also shown on Experience tab in Figma) */}
              <button
                type="button"
                onClick={handleCurrentLocationClick}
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
                    {hasLocationAccess === false ? (
                      <span className="font-sans font-normal text-[14px] leading-[20px] text-ui-medium underline">
                        {labels.turnOnLocationAccessLabel}
                      </span>
                    ) : currentLocationText ? (
                      <span className="font-sans font-normal text-[14px] leading-[20px] text-ui-medium">
                        {`${labels.nearLabel} ${currentLocationText}`}
                      </span>
                    ) : null}
                  </div>
                </div>
              </button>

              {/* CURATED EXPERIENCES */}
              {!inputValue && experienceItems.length > 0 && (
                <div className="flex flex-col gap-[8px] items-start w-full">
                  <span className="font-sans font-bold text-[16px] leading-[24px] tracking-[1.6px] uppercase text-text-on-light-strong w-full">
                    {exploreTitles.experience ||
                      labels.curatedExperiencesSectionTitle}
                  </span>

                  <div className="grid grid-cols-2 gap-[11px] sm:gap-[12px] w-full">
                    {experienceItems.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        // onClick={() => handleOptionSelect(item.title, true)}
                        className="bg-base-brand h-[222px] sm:h-[202px] rounded-[8px] overflow-hidden relative cursor-pointer group w-full text-left focus:outline-none"
                      >
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          className="absolute inset-0 size-full object-cover group-hover:scale-105 transition-transform duration-500 pointer-events-none"
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(0,0,0,0.1)] from-[30%] to-[rgba(0,0,0,0.4)] to-[80%] pointer-events-none" />

                        {item.subtitle && (
                          <div className="absolute top-0 left-0 right-0 py-[16px] px-[12px] flex items-center justify-center pointer-events-none">
                            <span className="font-sans font-semibold text-[14px] leading-[16px] tracking-[1.4px] uppercase text-white">
                              {item.subtitle}
                            </span>
                          </div>
                        )}

                        <div className="absolute bottom-[0.33px] left-0 right-0 p-[24px] flex flex-col items-center justify-center text-center pointer-events-none">
                          <span className="font-display font-bold text-[30px] leading-[27px] text-white uppercase tracking-normal whitespace-normal break-words">
                            {item.title}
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
