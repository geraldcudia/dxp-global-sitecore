import React, { useEffect, useState, useRef } from "react";
import { formatDateRange, formatGuests } from "./utils";
import { DynamicIcon } from "@mhadm/ui-kit/assets/icons";
import { Typography } from "../Typography/typography";
import { Button } from "../Button/button";
import { SearchPropertyLabels } from "./types";

interface SearchInputProps {
  isEdit?: boolean;
  onClick?: () => void;
  destination?: string;
  checkIn?: string;
  checkOut?: string;
  rooms?: number;
  adults?: number;
  childrenCount?: number;
  labels: Required<SearchPropertyLabels>;
}

export const SearchInput: React.FC<SearchInputProps> = ({
  isEdit = false,
  onClick,
  destination = "",
  checkIn = "",
  checkOut = "",
  rooms = 1,
  adults = 2,
  childrenCount = 0,
  labels,
}) => {
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [fadeState, setFadeState] = useState<"in" | "out">("in");

  const placeholders = labels.searchInputPlaceholders || [];

  const anchorRef = useRef<HTMLDivElement>(null);
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    if (isEdit || placeholders.length === 0) return;

    const interval = setInterval(() => {
      setFadeState("out");
      setTimeout(() => {
        setPlaceholderIndex((prev) => (prev + 1) % placeholders.length);
        setFadeState("in");
      }, 300); // match transition duration
    }, 4000);

    return () => clearInterval(interval);
  }, [isEdit, placeholders.length]);

  useEffect(() => {
    if (!isEdit) return;

    const handleScroll = () => {
      if (!anchorRef.current) return;
      const rect = anchorRef.current.getBoundingClientRect();
      setIsSticky(rect.top <= 0);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isEdit]);

  if (isEdit) {
    // Show the Main Bar / Search Panel styled according to Figma:
    // Dark Slate Background, blurred, containing summary of Phuket | 24 Jun - 25 Jun | 1 Room, 2 Guests, and Edit button.
    const displayDestination = destination || labels.phuketFallbackLabel;
    const dateRangeStr = formatDateRange(
      checkIn,
      checkOut,
      labels.selectDatesLabel,
    );
    const guestStr = formatGuests(
      rooms,
      adults,
      childrenCount,
      labels.roomSingleLabel,
      labels.roomPluralLabel,
      labels.guestSingleLabel,
      labels.guestPluralLabel,
    );

    return (
      <div ref={anchorRef} className="w-full">
        {/* Placeholder spacer to prevent layout shift when the bar becomes fixed */}
        {isSticky && <div className="h-[60px] md:h-[64px] w-full" />}
        <div
          className={`group w-full text-left overflow-hidden transition-all duration-300 z-40 ${
            isSticky ? "fixed top-0 left-0 right-0 shadow-md" : "relative"
          }`}
        >
          <div className="backdrop-blur-[4px] bg-brand-minor-navy-800 text-white flex justify-between items-center px-4 md:px-12 py-2 relative w-full min-h-[60px] md:h-[64px] border-b border-white/10">
            {/* Mobile Layout (stacked vertically) */}
            <div className="flex md:hidden flex-1 flex-col items-start gap-0.5 min-w-0 overflow-hidden">
              <span className="font-bold text-base leading-normal text-white truncate">
                {displayDestination}
              </span>
              <span className="text-sm font-normal leading-normal text-white/90 truncate">
                {dateRangeStr} · {guestStr.replace(", ", " · ")}
              </span>
            </div>

            {/* Desktop Layout (horizontal row with separators) */}
            <div className="hidden md:flex flex-1 items-center gap-4 min-w-0 overflow-hidden">
              <span className="font-bold text-base leading-normal text-white tracking-wide truncate">
                {displayDestination}
              </span>
              <div className="h-4 w-[1px] bg-white/20 shrink-0" />
              <span className="text-sm font-normal leading-normal text-white/90 truncate">
                {dateRangeStr}
              </span>
              <div className="h-4 w-[1px] bg-white/20 shrink-0" />
              <span className="text-sm font-normal leading-normal text-white/90 truncate">
                {guestStr}
              </span>
            </div>

            {/* Edit CTA on the right */}
            <Button
              type="ghost"
              className="gap-[8px]"
              onClick={onClick}
              suffix={
                <DynamicIcon name="edit" className="text-white text-[18px]" />
              }
            >
              <span className="font-base text-sm tracking-[1.6px] uppercase text-white">
                {labels.editLabel}
              </span>
            </Button>
          </div>
        </div>
      </div>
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
              {placeholders[placeholderIndex]}
            </Typography>
          </span>
        )}
      </div>
    </button>
  );
};
