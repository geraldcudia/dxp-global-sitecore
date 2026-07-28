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
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState<SearchStep>("destination");
  const [searchData, setSearchData] = useState<SearchData>({
    ...DEFAULT_SEARCH_DATA,
    ...initialSearchData,
  });

  const mergedLabels = { ...DEFAULT_LABELS, ...labels };

  const handleOpen = (step: SearchStep = "destination") => {
    setCurrentStep(step);
    setIsOpen(true);
  };

  const handleSearchSubmit = (data: SearchData) => {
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
        destination={searchData.destination || searchData.selectedExperience}
        checkIn={searchData.checkIn}
        checkOut={searchData.checkOut}
        rooms={searchData.rooms}
        adults={searchData.adults}
        childrenCount={searchData.children}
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
      />
    </div>
  );
};

export default SearchProperty;
