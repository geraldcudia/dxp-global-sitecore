import React from "react";
import { DynamicIcon } from "../../../assets/icons/DynamicIcon";
import { DestinationProps, SEARCH_BAR_THEME } from "./search-bar.types";
import { cn } from "../../../lib/utils";

export const SearchDestination: React.FC<DestinationProps> = ({
  value,
  onChange,
  variant,
  activeDropdown,
  setActiveDropdown,
  dropdownRef,
  isSticky,
  autoFocus,
  label,
  placeholder,
  suggestionData,
  useCurrentLocationLabel = "Use my current location",
  nearLocationLabel = "Near Bangkok, Thailand",
  recentSearchesLabel = "Recent Searches",
  trendingDestinationLabel = "Trending Destination",
  trendingPropertiesLabel = "Trending Properties",
  destinationsLabel = "Destinations",
  propertiesLabel = "Properties",
  propertiesCountLabel = "properties",
  noMatchesLabel = "No matching destinations or properties found.",
}) => {
  const theme = SEARCH_BAR_THEME[variant];

  const inputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    if (autoFocus && inputRef.current) {
      inputRef.current.focus();
    }
  }, [autoFocus]);

  const handleInputFocus = () => {
    setActiveDropdown("destination");
  };

  // State for Recent Searches from localStorage - starts empty/null first as requested
  const [recentSearches, setRecentSearches] = React.useState<
    Array<{ title: string; subtitle?: string }>
  >(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("recent_searches");
      if (stored) {
        try {
          return JSON.parse(stored);
        } catch {
          // ignore
        }
      }
    }
    // Starts empty/null (no preloaded defaults) as requested
    return [];
  });

  // Regular select for current location - does not save to recent searches
  const handleSelectCurrentLocation = () => {
    onChange("Bangkok, Thailand");
    setActiveDropdown(null);
  };

  // Select for actual properties/destinations - saves to recent searches
  const handleSelectWithRecent = (title: string, subtitle?: string) => {
    const fullText = title;
    onChange(fullText);
    setActiveDropdown(null);

    // Save selected search to recents list
    setRecentSearches((prev) => {
      const filtered = prev.filter((item) => item.title !== title);
      const updated = [{ title, subtitle }, ...filtered].slice(0, 5); // Max 5 items
      if (typeof window !== "undefined") {
        localStorage.setItem("recent_searches", JSON.stringify(updated));
      }
      return updated;
    });
  };

  const destinations = suggestionData?.destinations || [];
  const properties = suggestionData?.properties || [];

  const query = value.toLowerCase().trim();
  const isInputEmpty = query === "";

  // Dynamic Filtering based on query input matching
  const filteredDestinations = destinations.filter(
    (dest) =>
      dest.title.toLowerCase().includes(query) ||
      dest.countryName.toLowerCase().includes(query) ||
      dest.regionName.toLowerCase().includes(query),
  );

  const filteredProperties = properties.filter(
    (prop) =>
      prop.title.toLowerCase().includes(query) ||
      prop.cityName.toLowerCase().includes(query) ||
      prop.countryName.toLowerCase().includes(query) ||
      prop.regionName.toLowerCase().includes(query),
  );

  const trendingDestinations = destinations.slice(0, 2);
  const trendingProperties = properties.slice(0, 2);

  return (
    <div
      ref={dropdownRef}
      className={cn(
        "flex flex-[1.5] flex-col w-full md:w-[300px] relative transition-all duration-300",
        theme.border,
      )}
    >
      <div
        onClick={() =>
          setActiveDropdown(
            activeDropdown === "destination" ? null : "destination",
          )
        }
        className={cn(
          "flex items-center gap-3 px-[24px] w-full cursor-pointer transition-all duration-300 select-none",
          isSticky ? "py-[12px]" : "py-[16px]",
          activeDropdown === "destination" ? theme.bgActive : theme.bgHover,
        )}
      >
        <div
          className={cn(
            "shrink-0 flex items-center justify-center size-6 transition-all duration-300",
            theme.text,
          )}
        >
          <DynamicIcon name="marker-pin-01" className="size-6" aria-hidden />
        </div>

        <div className="flex flex-col flex-1 text-left min-w-0 gap-[8px]">
          <label
            className={cn(
              "font-sans font-medium text-[16px] uppercase tracking-[1.6px] transition-all duration-300 cursor-pointer",
              theme.text,
            )}
          >
            {label || "Destination"}
          </label>
          <input
            ref={inputRef}
            type="text"
            value={value}
            onFocus={handleInputFocus}
            onClick={(e) => e.stopPropagation()}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder || "Where to next?"}
            className={cn(
              "font-sans font-bold text-[22px] leading-[30px] bg-transparent p-0 m-0 focus:outline-none focus:ring-0 placeholder:text-inherit w-full transition-all duration-300",
              theme.text,
              theme.placeholder,
            )}
          />
        </div>
      </div>

      {/* Destination search dropdown (dynamic matching figma spec) */}
      {activeDropdown === "destination" && (
        <div className="absolute top-full left-0 mt-3 w-full md:w-[450px] bg-white text-[#13213c] shadow-2xl border border-gray-100 p-5 z-50 flex flex-col gap-4 animate-fade-in">
          {isInputEmpty ? (
            /* CASE A: Input query is empty - Show recents or trending (Figma 120:5912 & 120:5938) */
            <>
              {/* Current location option (only appears if search input is null/empty) */}
              <button
                onClick={handleSelectCurrentLocation}
                className="flex items-center gap-3 p-2 hover:bg-gray-50 transition-colors text-left w-full cursor-pointer"
              >
                <div className="shrink-0 flex items-center justify-center size-6 text-[#13213c]">
                  <DynamicIcon
                    name="current-location"
                    className="size-5"
                    aria-hidden
                  />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-sans font-medium text-[16px] text-[#13213c] leading-tight">
                    {useCurrentLocationLabel}
                  </span>
                  <span className="font-sans font-normal text-[14px] text-[#5c5c5c] leading-tight mt-0.5">
                    {nearLocationLabel}
                  </span>
                </div>
              </button>

              {recentSearches.length > 0 ? (
                /* If recentSearch is there, show recentSearch */
                <>
                  <hr className="border-t border-gray-100 w-full" />
                  <div className="flex flex-col gap-1.5">
                    <span className="font-sans font-bold text-[12px] md:text-[14px] uppercase tracking-[1.6px] px-2">
                      {recentSearchesLabel}
                    </span>
                    <div className="flex flex-col">
                      {recentSearches.map((item, idx) => (
                        <button
                          key={idx}
                          onClick={() =>
                            handleSelectWithRecent(item.title, item.subtitle)
                          }
                          className="flex items-center gap-3 p-2 hover:bg-gray-50 transition-colors text-left w-full cursor-pointer"
                        >
                          <div
                            className={cn(
                              "shrink-0 flex items-center justify-center size-6",
                              theme.text,
                            )}
                          >
                            <DynamicIcon
                              name="recent"
                              className="size-5"
                              aria-hidden
                            />
                          </div>
                          <div className="flex flex-col min-w-0">
                            <span className="font-sans font-medium text-[16px] text-[#13213c] leading-tight">
                              {item.title}
                            </span>
                            {item.subtitle && (
                              <span className="font-sans font-normal text-[14px] text-[#5c5c5c] leading-tight mt-0.5">
                                {item.subtitle}
                              </span>
                            )}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                /* if not then show trending (Trending Destination & Trending Properties) */
                <>
                  {/* Trending destinations heading */}
                  {trendingDestinations?.length > 0 && (
                    <>
                      <hr className="border-t border-gray-100 w-full" />
                      <div className="flex flex-col gap-1.5">
                        <span className="font-sans font-bold text-[12px] md:text-[14px] uppercase tracking-[1.6px] px-2">
                          {trendingDestinationLabel}
                        </span>
                        <div className="flex flex-col">
                          {trendingDestinations.map((dest) => (
                            <button
                              key={dest.id}
                              onClick={() =>
                                handleSelectWithRecent(
                                  dest.title,
                                  `${dest.regionName}, ${dest.countryName}`,
                                )
                              }
                              className="flex items-center gap-3 p-2 hover:bg-gray-50 transition-colors text-left w-full cursor-pointer"
                            >
                              <div className="shrink-0 flex items-center justify-center size-6">
                                <DynamicIcon
                                  name="marker-pin-01"
                                  className="size-5"
                                  aria-hidden
                                />
                              </div>
                              <span className="font-sans font-medium text-[16px] text-[#13213c]">
                                {dest.title}, {dest.countryName}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    </>
                  )}

                  {/* Trending properties heading */}
                  {trendingProperties.length > 0 && (
                    <>
                      <hr className="border-t border-gray-100 w-full" />
                      <div className="flex flex-col gap-1.5">
                        <span className="font-sans font-bold text-[12px] md:text-[14px] uppercase tracking-[1.6px] px-2">
                          {trendingPropertiesLabel}
                        </span>
                        <div className="flex flex-col">
                          {trendingProperties.map((prop) => (
                            <button
                              key={prop.id}
                              onClick={() =>
                                handleSelectWithRecent(
                                  prop.title,
                                  `${prop.cityName}, ${prop.countryName}`,
                                )
                              }
                              className="flex items-center gap-3 p-2 hover:bg-gray-50 transition-colors text-left w-full cursor-pointer"
                            >
                              <div className="shrink-0 flex items-center justify-center size-6">
                                <DynamicIcon
                                  name="apartment"
                                  className="size-5"
                                  aria-hidden
                                />
                              </div>
                              <div className="flex flex-col min-w-0">
                                <span className="font-sans font-medium text-[16px] text-[#13213c] leading-tight font-semibold">
                                  {prop.title}
                                </span>
                                <span className="font-sans font-normal text-[14px] text-[#5c5c5c] leading-tight mt-0.5">
                                  {prop.cityName}, {prop.countryName}
                                </span>
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    </>
                  )}
                </>
              )}
            </>
          ) : (
            /* CASE B: User is typing - Show matching filtered destinations/properties (Figma 120:5945) */
            <div className="flex flex-col gap-4">
              {/* Destinations Section */}
              {filteredDestinations.length > 0 && (
                <div className="flex flex-col gap-1.5">
                  <span className="font-sans font-bold text-[12px] md:text-[14px] uppercase tracking-[1.6px] px-2">
                    {destinationsLabel}
                  </span>
                  <div className="flex flex-col">
                    {filteredDestinations.map((dest) => (
                      <button
                        key={dest.id}
                        onClick={() =>
                          handleSelectWithRecent(
                            dest.title,
                            `${dest.regionName}, ${dest.countryName}`,
                          )
                        }
                        className="flex items-center gap-3 p-2 hover:bg-gray-50 transition-colors text-left w-full cursor-pointer"
                      >
                        <div className="shrink-0 flex items-center justify-center size-6 text-[#13213c]">
                          <DynamicIcon
                            name="marker-pin-01"
                            className="size-5"
                            aria-hidden
                          />
                        </div>
                        <div className="flex flex-col min-w-0">
                          <span className="font-sans font-medium text-[16px] text-[#13213c] leading-tight">
                            {dest.title}
                          </span>
                          <span className="font-sans font-normal text-[14px] text-[#5c5c5c] leading-tight mt-0.5">
                            {dest.regionName}, {dest.countryName} (
                            {dest.propertyCount} {propertiesCountLabel})
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Separator if both have entries */}
              {filteredDestinations.length > 0 &&
                filteredProperties.length > 0 && (
                  <hr className="border-t border-gray-100 w-full" />
                )}

              {/* Properties Section */}
              {filteredProperties.length > 0 && (
                <div className="flex flex-col gap-1.5">
                  <span className="font-sans font-bold text-[12px] md:text-[14px] uppercase tracking-[1.6px] text-[#13213c] px-2">
                    {propertiesLabel}
                  </span>
                  <div className="flex flex-col">
                    {filteredProperties.map((prop) => (
                      <button
                        key={prop.id}
                        onClick={() =>
                          handleSelectWithRecent(
                            prop.title,
                            `${prop.cityName}, ${prop.countryName}`,
                          )
                        }
                        className="flex items-center gap-3 p-2 hover:bg-gray-50 transition-colors text-left w-full cursor-pointer"
                      >
                        <div className="shrink-0 flex items-center justify-center size-6 text-[#13213c]">
                          <DynamicIcon
                            name="apartment"
                            className="size-5"
                            aria-hidden
                          />
                        </div>
                        <div className="flex flex-col min-w-0">
                          <span className="font-sans font-medium text-[16px] text-[#13213c] leading-tight font-semibold">
                            {prop.title}
                          </span>
                          <span className="font-sans font-normal text-[14px] text-[#5c5c5c] leading-tight mt-0.5">
                            {prop.cityName}, {prop.countryName}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {filteredDestinations.length === 0 &&
                filteredProperties.length === 0 && (
                  <div className="text-center py-6 text-gray-400 font-sans">
                    {noMatchesLabel}
                  </div>
                )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
