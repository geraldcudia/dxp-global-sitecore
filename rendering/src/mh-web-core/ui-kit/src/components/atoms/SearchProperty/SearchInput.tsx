import React, { useEffect, useState, useRef } from "react";
import { formatDateRange, formatGuests } from "./utils";
import { DynamicIcon } from "@mhadm/ui-kit/assets/icons";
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
        {isSticky && <div className="h-[60px] md:h-[40px] w-full" />}
        <div
          className={`group w-full text-left overflow-hidden transition-all duration-300 z-40 ${
            isSticky ? "fixed top-0 left-0 right-0 shadow-md" : "relative"
          }`}
        >
          <div className="backdrop-blur-[4px] bg-brand-minor-navy-800 text-white flex justify-between items-center px-4 md:px-12 py-2 relative w-full border-b border-white/10 gap-3">
            {/* Mobile Layout (stacked vertically) */}
            <div className="flex md:hidden flex-1 flex-col items-start gap-0.5 min-w-0 overflow-hidden">
              <span className="font-subheading font-bold text-base leading-6 text-white truncate uppercase">
                {displayDestination}
              </span>
              <span className="font-body font-normal text-sm leading-5 text-white/90 truncate">
                {dateRangeStr} · {guestStr.replace(", ", " · ")}
              </span>
            </div>

            {/* Desktop Layout (horizontal row with separators) */}
            <div className="hidden md:flex flex-1 items-center gap-4 min-w-0 overflow-hidden">
              <span className="font-subheading font-bold text-base leading-6 text-white tracking-wide truncate">
                {displayDestination}
              </span>
              <div className="h-4 w-[1px] bg-white/20 shrink-0 self-center" />
              <span className="font-body font-normal text-sm leading-5 text-white/90 truncate">
                {dateRangeStr}
              </span>
              <div className="h-4 w-[1px] bg-white/20 shrink-0 self-center" />
              <span className="font-body font-normal text-sm leading-5 text-white/90 truncate">
                {guestStr}
              </span>
            </div>

            {/* Edit CTA on the right */}
            <button
              onClick={onClick}
              className="flex gap-2 items-center justify-center cursor-pointer transition-opacity hover:opacity-80 bg-transparent border-none outline-none p-0 shrink-0 py-padding-lg"
            >
              <span className="typography-button-wide-md text-white whitespace-nowrap">
                {labels.editLabel}
              </span>
              <DynamicIcon name="edit" className="size-6 text-white shrink-0" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Show only input (isEdit is false)
  return (
    <button
      onClick={onClick}
      className="w-full text-left bg-white border border-ui-muted hover:border-ui-medium focus:ring-2 focus:ring-action-ol-focus/30 transition-colors rounded-md flex items-center px-[17px] py-[13px] relative outline-none gap-3 cursor-pointer"
    >
      <DynamicIcon
        className="size-6 text-text-on-light-subtle shrink-0"
        name="search"
      />
      <div className="flex-1 min-w-0 h-6 flex items-center relative overflow-hidden">
        {destination ? (
          <span className="typography-button-wide-md text-text-on-light-strong truncate uppercase whitespace-nowrap">
            {destination}
          </span>
        ) : (
          <span
            className={`select-none truncate transition-all duration-300 transform absolute left-0 ${
              fadeState === "in"
                ? "opacity-100 translate-y-0"
                : "opacity-0 -translate-y-1"
            } typography-button-wide-md text-text-on-light-subtle uppercase`}
          >
            {placeholders[placeholderIndex]}
          </span>
        )}
      </div>
    </button>
  );
};
