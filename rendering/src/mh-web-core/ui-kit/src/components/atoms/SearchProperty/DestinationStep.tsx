import React, { useState } from "react";
import { SearchData } from "./types";
import {
  MarkerPin_01Icon,
  RecentIcon,
  SearchIcon,
  CloseIcon,
} from "../../../assets/icons/generated";

interface DestinationStepProps {
  searchData: SearchData;
  onChange: (destination: string, selectedExperience?: string) => void;
  onContinue: () => void;
}

const RECENT_SEARCHES = [
  { name: "Koh Samui, Thailand", subtitle: "Thailand, 14 properties" },
  { name: "Anvani Riverside", subtitle: "Thailand, 14 properties" },
  { name: "Anantara Bangkok", subtitle: "Thailand, 14 properties" },
];

const TRENDING_WORLDWIDE = [
  { name: "Sydney", country: "Australia" },
  { name: "Paris", country: "France" },
  { name: "Bangkok", country: "Thailand" },
  { name: "Sanya", country: "China" },
];

const EXPERIENCES = [
  { name: "Beach Escapes", desc: "Sunny shores & ocean breezes" },
  { name: "Wellness Retreats", desc: "Rejuvenating spa & yoga journeys" },
  { name: "Active Adventures", desc: "Hiking, diving & exploration" },
  { name: "Family Getaways", desc: "Fun-filled resorts for all ages" },
  { name: "City Breaks", desc: "Stylish urban discoveries" },
];

const SUGGESTED_RESULTS = [
  { name: "Phuket", type: "destination", subtitle: "Thailand, 14 properties" },
  {
    name: "Phuket International Airport (HKT)",
    type: "destination",
    subtitle: "Thailand, Airport",
  },
  {
    name: "Anantara Mai Khao Phuket Villas",
    type: "property",
    subtitle: "Phuket, Thailand",
  },
  {
    name: "Avani+ Patong Phuket",
    type: "property",
    subtitle: "Phuket, Thailand",
  },
  {
    name: "Elephant Care Park Phuket",
    type: "poi",
    subtitle: "Phuket, Thailand",
  },
  { name: "Aquaria Phuket", type: "poi", subtitle: "Phuket, Thailand" },
];

export const DestinationStep: React.FC<DestinationStepProps> = ({
  searchData,
  onChange,
  onContinue,
}) => {
  const [activeTab, setActiveTab] = useState<"destination" | "experience">(
    "destination",
  );
  const [inputValue, setInputValue] = useState(searchData.destination || "");

  const handleInputChange = (val: string) => {
    setInputValue(val);
    onChange(
      val,
      activeTab === "experience" ? searchData.selectedExperience : undefined,
    );
  };

  const handleClear = () => {
    setInputValue("");
    onChange("", undefined);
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

  const filteredResults = inputValue
    ? SUGGESTED_RESULTS.filter(
        (item) =>
          item.name.toLowerCase().includes(inputValue.toLowerCase()) ||
          item.subtitle.toLowerCase().includes(inputValue.toLowerCase()),
      )
    : [];

  return (
    <div className="flex flex-col h-full bg-white select-none">
      {/* Sub tabs */}
      <div className="flex border-b border-neutral-100 px-6 pt-2">
        <button
          type="button"
          onClick={() => setActiveTab("destination")}
          className={`flex-1 text-center pb-3 text-sm font-bold tracking-wide transition-all border-b-2 focus:outline-none ${
            activeTab === "destination"
              ? "border-[#111111] text-[#111111]"
              : "border-transparent text-gray-neutral-400 hover:text-neutral-600"
          }`}
        >
          By Destination
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("experience")}
          className={`flex-1 text-center pb-3 text-sm font-bold tracking-wide transition-all border-b-2 focus:outline-none ${
            activeTab === "experience"
              ? "border-[#111111] text-[#111111]"
              : "border-transparent text-gray-neutral-400 hover:text-neutral-600"
          }`}
        >
          By Experience
        </button>
      </div>

      {/* Search Input Box */}
      <div className="p-6 border-b border-neutral-50">
        <div className="relative">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
            <SearchIcon className="h-5 h-5 text-gray-neutral-400" />
          </div>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => handleInputChange(e.target.value)}
            placeholder={
              activeTab === "destination"
                ? "WHERE CAN WE TAKE YOU?"
                : "FIND AN EXPERIENCE"
            }
            className="w-full bg-white border border-neutral-300 rounded-lg pl-12 pr-12 py-3.5 text-base font-medium text-neutral-800 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all uppercase tracking-wider"
          />
          {inputValue && (
            <button
              type="button"
              onClick={handleClear}
              className="absolute inset-y-0 right-4 flex items-center text-gray-neutral-400 hover:text-neutral-600 focus:outline-none"
            >
              <CloseIcon className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* Tab Contents */}
      <div className="flex-1 p-6 space-y-6 overflow-y-auto max-h-[calc(100vh-270px)]">
        {activeTab === "destination" ? (
          <>
            {/* Auto-suggest results */}
            {inputValue ? (
              <div className="space-y-4">
                {filteredResults.length > 0 ? (
                  <>
                    {/* Destinations section */}
                    {filteredResults.some((r) => r.type === "destination") && (
                      <div>
                        <div className="text-xs font-bold uppercase tracking-widest text-gray-neutral-400 mb-2">
                          Destination
                        </div>
                        <div className="space-y-1">
                          {filteredResults
                            .filter((r) => r.type === "destination")
                            .map((r) => (
                              <button
                                key={r.name}
                                onClick={() => handleOptionSelect(r.name)}
                                className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-neutral-50 flex items-center gap-3 transition-colors"
                              >
                                <MarkerPin_01Icon className="w-5 h-5 text-neutral-500 shrink-0" />
                                <div>
                                  <div className="font-semibold text-neutral-800 text-sm">
                                    {r.name}
                                  </div>
                                  <div className="text-xs text-neutral-500">
                                    {r.subtitle}
                                  </div>
                                </div>
                              </button>
                            ))}
                        </div>
                      </div>
                    )}

                    {/* Properties section */}
                    {filteredResults.some((r) => r.type === "property") && (
                      <div className="pt-2">
                        <div className="text-xs font-bold uppercase tracking-widest text-gray-neutral-400 mb-2">
                          Properties
                        </div>
                        <div className="space-y-1">
                          {filteredResults
                            .filter((r) => r.type === "property")
                            .map((r) => (
                              <button
                                key={r.name}
                                onClick={() => handleOptionSelect(r.name)}
                                className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-neutral-50 flex items-center gap-3 transition-colors"
                              >
                                <svg
                                  className="w-5 h-5 text-neutral-500 shrink-0"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={1.5}
                                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                                  />
                                </svg>
                                <div>
                                  <div className="font-semibold text-neutral-800 text-sm">
                                    {r.name}
                                  </div>
                                  <div className="text-xs text-neutral-500">
                                    {r.subtitle}
                                  </div>
                                </div>
                              </button>
                            ))}
                        </div>
                      </div>
                    )}

                    {/* Points of Interest section */}
                    {filteredResults.some((r) => r.type === "poi") && (
                      <div className="pt-2">
                        <div className="text-xs font-bold uppercase tracking-widest text-gray-neutral-400 mb-2">
                          Points of Interest
                        </div>
                        <div className="space-y-1">
                          {filteredResults
                            .filter((r) => r.type === "poi")
                            .map((r) => (
                              <button
                                key={r.name}
                                onClick={() => handleOptionSelect(r.name)}
                                className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-neutral-50 flex items-center gap-3 transition-colors"
                              >
                                <svg
                                  className="w-5 h-5 text-neutral-500 shrink-0"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={1.5}
                                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                                  />
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={1.5}
                                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                                  />
                                </svg>
                                <div>
                                  <div className="font-semibold text-neutral-800 text-sm">
                                    {r.name}
                                  </div>
                                  <div className="text-xs text-neutral-500">
                                    {r.subtitle}
                                  </div>
                                </div>
                              </button>
                            ))}
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="text-center py-8 text-gray-neutral-400 text-sm">
                    No matching destinations found.
                  </div>
                )}
              </div>
            ) : (
              <>
                {/* Use Current Location */}
                <button
                  type="button"
                  onClick={() => handleOptionSelect("Bangkok, Thailand")}
                  className="w-full text-left p-4 bg-neutral-50 hover:bg-neutral-100 transition-colors rounded-xl border border-neutral-100 flex items-center gap-4 group"
                >
                  <div className="p-2 bg-white rounded-full border border-neutral-200 group-hover:border-amber-400 transition-colors shrink-0">
                    <svg
                      className="w-5 h-5 text-neutral-500 group-hover:text-amber-500 transition-colors"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4"
                      />
                    </svg>
                  </div>
                  <div>
                    <div className="font-semibold text-neutral-800 text-sm group-hover:text-neutral-900">
                      Use my current location
                    </div>
                    <div className="text-xs text-neutral-500 mt-0.5">
                      Near Bangkok, Thailand
                    </div>
                  </div>
                </button>

                {/* Recent Searches */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-gray-neutral-400 mb-3">
                    RECENT SEARCHES
                  </h4>
                  <div className="space-y-1">
                    {RECENT_SEARCHES.map((item) => (
                      <button
                        key={item.name}
                        onClick={() => handleOptionSelect(item.name)}
                        className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-neutral-50 flex items-center gap-3 transition-colors"
                      >
                        <RecentIcon className="w-5 h-5 text-neutral-500 shrink-0" />
                        <div>
                          <div className="font-semibold text-neutral-800 text-sm">
                            {item.name}
                          </div>
                          <div className="text-xs text-neutral-500">
                            {item.subtitle}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Trending Worldwide Grid */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-gray-neutral-400 mb-4">
                    TRENDING WORLDWIDE
                  </h4>
                  <div className="grid grid-cols-2 gap-4">
                    {TRENDING_WORLDWIDE.map((item) => (
                      <button
                        key={item.name}
                        onClick={() =>
                          handleOptionSelect(`${item.name}, ${item.country}`)
                        }
                        className="relative h-28 rounded-xl overflow-hidden group text-left shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-500/30"
                      >
                        {/* Styled gradients instead of external image fetch */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-neutral-900/90 via-neutral-800/40 to-transparent z-10" />
                        <div className="absolute inset-0 bg-[#222b40] group-hover:scale-105 transition-transform duration-500" />
                        <div className="absolute bottom-3 left-3 z-25">
                          <span className="block text-[10px] uppercase font-bold tracking-widest text-white/70">
                            {item.country}
                          </span>
                          <span className="block font-bold text-white text-base tracking-wide mt-0.5">
                            {item.name}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}
          </>
        ) : (
          /* Experiences Tab */
          <div className="space-y-4">
            {EXPERIENCES.map((item) => (
              <button
                key={item.name}
                onClick={() => handleOptionSelect(item.name, true)}
                className="w-full text-left p-4 bg-neutral-50 hover:bg-neutral-100 transition-colors rounded-xl border border-neutral-100 flex items-center justify-between group"
              >
                <div>
                  <div className="font-semibold text-neutral-800 text-base group-hover:text-amber-600 transition-colors">
                    {item.name}
                  </div>
                  <div className="text-xs text-neutral-500 mt-1">
                    {item.desc}
                  </div>
                </div>
                <svg
                  className="w-5 h-5 text-gray-neutral-400 group-hover:text-amber-500 group-hover:translate-x-1 transition-all"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
