import React, { useEffect, useState } from "react";
import { formatDateRange, formatGuests } from "./utils";
import { DynamicIcon } from "@mhadm/ui-kit/assets/icons";
import { Typography } from "../Typography/typography";

interface SearchInputProps {
  isEdit?: boolean;
  onClick?: () => void;
  destination?: string;
  checkIn?: string;
  checkOut?: string;
  rooms?: number;
  adults?: number;
  childrenCount?: number;
}

const PLACEHOLDERS = [
  "WHERE CAN WE TAKE YOU?",
  "WEEKEND GETAWAY IN BALI",
  "SNORKELLING IN THAILAND",
  "A STYLISH STAY IN MILAN",
];

export const SearchInput: React.FC<SearchInputProps> = ({
  isEdit = false,
  onClick,
  destination = "",
  checkIn = "",
  checkOut = "",
  rooms = 1,
  adults = 2,
  childrenCount = 0,
}) => {
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [fadeState, setFadeState] = useState<"in" | "out">("in");

  useEffect(() => {
    if (isEdit) return;

    const interval = setInterval(() => {
      setFadeState("out");
      setTimeout(() => {
        setPlaceholderIndex((prev) => (prev + 1) % PLACEHOLDERS.length);
        setFadeState("in");
      }, 300); // match transition duration
    }, 4000);

    return () => clearInterval(interval);
  }, [isEdit]);

  if (isEdit) {
    // Show the Main Bar / Search Panel styled according to Figma:
    // Dark Slate Background, blurred, containing summary of Phuket | 24 Jun - 25 Jun | 1 Room, 2 Guests, and Edit button.
    const displayDestination = destination || "Phuket";
    const dateRangeStr = formatDateRange(checkIn, checkOut);
    const guestStr = formatGuests(rooms, adults, childrenCount);

    return (
      <button
        onClick={onClick}
        className="w-full text-left overflow-hidden transition-all duration-300"
      >
        <div className="backdrop-blur-[4px] bg-[#1a253c] text-white flex justify-between items-center px-6 md:px-12 py-3 md:py-4 relative w-full h-[64px] border border-[#2b3957]">
          {/* Summary Section */}
          <div className="flex flex-1 items-center gap-4 md:gap-6 min-w-0 overflow-hidden">
            <span className="font-bold text-sm md:text-base tracking-wide truncate">
              {displayDestination}
            </span>
            <div className="h-4 w-[1px] bg-white/20 shrink-0" />
            <span className="text-xs md:text-sm font-light text-white/90 truncate">
              {dateRangeStr}
            </span>
            <div className="h-4 w-[1px] bg-white/20 shrink-0" />
            <span className="text-xs md:text-sm font-light text-white/90 truncate">
              {guestStr}
            </span>
          </div>

          {/* Edit CTA on the right */}
          <div className="flex items-center gap-2 pl-4 shrink-0">
            <span className="font-medium text-xs md:text-sm tracking-[1.6px] uppercase text-white hover:text-amber-400 transition-colors">
              EDIT
            </span>
            <svg
              className="w-4 h-4 md:w-5 md:h-5 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
              />
            </svg>
          </div>
        </div>
      </button>
    );
  }

  // Show only input (isEdit is false)
  return (
    <button
      onClick={onClick}
      className="w-full text-left bg-white border border-neutral-300 hover:border-neutral-400 transition-colors rounded-md flex items-center px-4 py-3 relative shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-500/30"
    >
      <DynamicIcon
        className="w-4 h-4 text-neutral-500 mr-3 shrink-0"
        name="search"
      />
      <div className="flex-1 min-w-0 overflow-hidden h-6 flex items-center">
        {destination ? (
          <span className="text-neutral-800 text-base font-medium truncate uppercase tracking-wider">
            {destination}
          </span>
        ) : (
          <span
            className={`select-none truncate transition-all duration-300 transform ${
              fadeState === "in"
                ? "opacity-100 translate-y-0"
                : "opacity-0 -translate-y-1"
            }`}
          >
            <Typography variant="sh4" color="muted">
              {PLACEHOLDERS[placeholderIndex]}
            </Typography>
          </span>
        )}
      </div>
    </button>
  );
};
