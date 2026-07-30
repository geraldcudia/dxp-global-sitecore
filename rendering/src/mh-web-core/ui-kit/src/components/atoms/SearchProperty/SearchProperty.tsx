import React, { useState } from "react";
import {
  SearchData,
  SearchStep,
  SearchPropertyLabels,
  DEFAULT_LABELS,
} from "./types";
import { SearchInput } from "./SearchInput";
import { SearchModal } from "./SearchModal";
import dayjs from "dayjs";

export type { SearchPropertyLabels, SearchData, RoomSelection } from "./types";
export { DEFAULT_LABELS } from "./types";

export interface SearchPropertyProps {
  isEdit?: boolean;
  initialSearchData?: Partial<SearchData>;
  onSearch?: (data: SearchData) => void;
  maxMonth?: number;
  labels?: SearchPropertyLabels;
  propertyDetailUrl?: string;
  guestMax?: number;
  roomMax?: number;
  childrenAgesMax?: number;
}

const DEFAULT_SEARCH_DATA: SearchData = {
  destination: "",
  checkIn: dayjs().format("YYYY-MM-DD"),
  checkOut: dayjs().add(2, "day").format("YYYY-MM-DD"),
  rooms: 1,
  adults: 2,
  children: 0,
  roomList: [{ adults: 2, children: 0 }],
};

export const SearchProperty: React.FC<SearchPropertyProps> = ({
  isEdit = false,
  initialSearchData,
  onSearch,
  maxMonth = 18,
  labels,
  propertyDetailUrl,
  guestMax,
  roomMax,
  childrenAgesMax,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState<SearchStep>("destination");
  
  // This holds the confirmed search data rendered on the page's SearchInput presentation bar
  const [confirmedSearchData, setConfirmedSearchData] = useState<SearchData>(() => {
    const data = {
      ...DEFAULT_SEARCH_DATA,
      ...initialSearchData,
    };
    if (!data.roomList || data.roomList.length === 0) {
      data.roomList = Array.from({ length: data.rooms }, (_, i) => {
        if (i === 0) return { adults: data.adults, children: data.children };
        return { adults: 2, children: 0 };
      });
    }
    return data;
  });

  // This holds the active draft search data manipulated inside the modal wizard
  const [searchData, setSearchData] = useState<SearchData>(() => {
    const data = {
      ...DEFAULT_SEARCH_DATA,
      ...initialSearchData,
    };
    if (!data.roomList || data.roomList.length === 0) {
      data.roomList = Array.from({ length: data.rooms }, (_, i) => {
        if (i === 0) return { adults: data.adults, children: data.children };
        return { adults: 2, children: 0 };
      });
    }
    return data;
  });

  const mergedLabels = { ...DEFAULT_LABELS, ...labels };

  const handleOpen = (step: SearchStep = "destination") => {
    setCurrentStep(step);
    // On open, synchronize the draft modal state with last confirmed data
    setSearchData(confirmedSearchData);
    setIsOpen(true);
  };

  const handleSearchSubmit = (data: SearchData) => {
    // Only update searchData on SearchInput once user clicks final "search property" button on summary step
    setConfirmedSearchData(data);
    if (onSearch) {
      onSearch(data);
    } else {
      console.log("SearchProperty submitted:", data);
    }
  };

  return (
    <div className="w-full relative">
      {/* Visual Search input trigger */}
      <SearchInput
        isEdit={isEdit}
        destination={confirmedSearchData.destination || confirmedSearchData.selectedExperience}
        checkIn={confirmedSearchData.checkIn}
        checkOut={confirmedSearchData.checkOut}
        rooms={confirmedSearchData.rooms}
        adults={confirmedSearchData.adults}
        childrenCount={confirmedSearchData.children}
        onClick={() => handleOpen(isEdit ? "summary" : "destination")}
        labels={mergedLabels}
      />

      {/* Multistep Search Modal overlay */}
      <SearchModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        searchData={searchData}
        setSearchData={setSearchData}
        currentStep={currentStep}
        setCurrentStep={setCurrentStep}
        onSearch={handleSearchSubmit}
        maxMonth={maxMonth}
        labels={mergedLabels}
        propertyDetailUrl={propertyDetailUrl}
        guestMax={guestMax}
        roomMax={roomMax}
        childrenAgesMax={childrenAgesMax}
      />
    </div>
  );
};

export default SearchProperty;
