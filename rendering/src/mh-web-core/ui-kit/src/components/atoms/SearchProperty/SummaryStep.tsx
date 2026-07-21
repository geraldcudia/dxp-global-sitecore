import React, { useState } from "react";
import { SearchData } from "./types";
import { formatDateRange, formatGuests, getNightsCount } from "./utils";
import {
  CalendarIcon,
  GuestsIcon,
  MarkerPin_01Icon,
} from "../../../assets/icons/generated";

interface SummaryStepProps {
  searchData: SearchData;
  onEdit: () => void;
  onSearch: (data: SearchData) => void;
}

export const SummaryStep: React.FC<SummaryStepProps> = ({
  searchData,
  onEdit,
  onSearch,
}) => {
  const [promoCode, setPromoCode] = useState("");

  const handleSearchClick = () => {
    onSearch({
      ...searchData,
      promoCode: promoCode ? promoCode : undefined,
    });
  };

  const nights = getNightsCount(searchData.checkIn, searchData.checkOut);

  return (
    <div className="flex flex-col h-full select-none bg-white p-6">
      {/* Title */}
      <h3 className="font-bold text-neutral-800 text-lg uppercase tracking-wider mb-6 border-b pb-4">
        RESERVATION SUMMARY
      </h3>

      {/* Summary Cards */}
      <div className="space-y-4 flex-1">
        {/* Destination Card */}
        <div className="flex items-start gap-4 p-4 bg-neutral-50 rounded-xl border border-neutral-100">
          <MarkerPin_01Icon className="w-5 h-5 text-neutral-500 mt-1 shrink-0" />
          <div className="min-w-0">
            <div className="text-xs uppercase tracking-wider text-gray-neutral-400 font-bold mb-1">
              Destination
            </div>
            <div className="font-semibold text-neutral-800 text-base">
              {searchData.destination || "Not selected"}
            </div>
            {searchData.selectedExperience && (
              <div className="text-xs text-amber-600 font-semibold uppercase tracking-wider mt-1">
                Experience: {searchData.selectedExperience}
              </div>
            )}
          </div>
        </div>

        {/* Dates Card */}
        <div className="flex items-start gap-4 p-4 bg-neutral-50 rounded-xl border border-neutral-100">
          <CalendarIcon className="w-5 h-5 text-neutral-500 mt-1 shrink-0" />
          <div className="min-w-0">
            <div className="text-xs uppercase tracking-wider text-gray-neutral-400 font-bold mb-1">
              Stay Dates
            </div>
            <div className="font-semibold text-neutral-800 text-base">
              {formatDateRange(searchData.checkIn, searchData.checkOut)}
            </div>
            {nights > 0 && (
              <div className="text-xs text-neutral-500 font-semibold mt-1">
                {nights} {nights === 1 ? "Night" : "Nights"}
              </div>
            )}
          </div>
        </div>

        {/* Guests Card */}
        <div className="flex items-start gap-4 p-4 bg-neutral-50 rounded-xl border border-neutral-100">
          <GuestsIcon className="w-5 h-5 text-neutral-500 mt-1 shrink-0" />
          <div className="min-w-0 flex-1">
            <div className="text-xs uppercase tracking-wider text-gray-neutral-400 font-bold mb-1">
              Rooms & Guests
            </div>
            <div className="font-semibold text-neutral-800 text-base">
              {formatGuests(
                searchData.rooms,
                searchData.adults,
                searchData.children,
              )}
            </div>
            {searchData.roomList && searchData.roomList.length > 0 && (
              <div className="text-xs text-neutral-500 mt-2 space-y-1 border-t border-neutral-200/60 pt-2">
                {searchData.roomList.map((room, idx) => (
                  <div key={idx} className="flex justify-between">
                    <span>Room {idx + 1}:</span>
                    <span className="font-medium text-neutral-700">
                      {room.adults} {room.adults === 1 ? "Adult" : "Adults"}
                      {room.children > 0 &&
                        `, ${room.children} ${room.children === 1 ? "Child" : "Children"}`}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Promotional Code Section */}
        <div className="pt-4 border-t border-neutral-100">
          <label
            htmlFor="promo"
            className="block text-xs uppercase tracking-wider text-gray-neutral-400 font-bold mb-2"
          >
            Promo Code (Optional)
          </label>
          <input
            id="promo"
            type="text"
            value={promoCode}
            onChange={(e) => setPromoCode(e.target.value)}
            placeholder="ENTER PROMO CODE"
            className="w-full bg-neutral-50 border border-neutral-200 rounded-lg px-4 py-3 text-sm font-semibold uppercase tracking-wider text-neutral-800 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
          />
        </div>
      </div>

      {/* Buttons */}
      <div className="flex flex-col gap-3 pt-6 border-t mt-6">
        <button
          type="button"
          onClick={onEdit}
          className="w-full py-3.5 border border-neutral-300 rounded-full font-bold text-sm text-neutral-700 tracking-wider uppercase hover:border-neutral-400 active:bg-neutral-50 transition-all focus:outline-none"
        >
          Edit Selections
        </button>
        <button
          type="button"
          onClick={handleSearchClick}
          className="w-full py-4 bg-[#111111] text-white rounded-full font-bold text-sm tracking-widest uppercase hover:bg-neutral-800 active:bg-black shadow-md transition-all focus:outline-none"
        >
          Search Properties
        </button>
      </div>
    </div>
  );
};
