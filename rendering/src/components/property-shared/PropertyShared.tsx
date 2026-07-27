"use client";

import React, { useState, useRef } from "react";

// ─── TYPES ──────────────────────────────────────────────────────────────────
export interface RateType {
  id: string;
  name: string;
  description: string;
  tags: string[];
  breakfastPrice: number;
  earnDiscovery: string;
  payDiscovery: string;
  originalPrice: number;
  discountedPrice: number;
  nights: number;
  isDiscoveryRate: boolean;
}

// ─── UTILITY HELPERS ────────────────────────────────────────────────────────
export const parsePrice = (priceStr: string): number => {
  return parseInt(priceStr.replace(/\D/g, ""), 10) || 0;
};

export const formatDate = (date: Date | null): string => {
  if (!date) return "-- --";
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
};

// ─── SHARED helper ICONS ─────────────────────────────────────────────────────
export const VerifiedShieldIcon = () => (
  <svg
    className="w-5 h-5 text-base-highlight-medium shrink-0"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
    />
  </svg>
);

export const LoyaltyCoinIcon = () => (
  <svg
    className="w-5 h-5 text-brand-minor-gold-700 shrink-0"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    viewBox="0 0 24 24"
  >
    <circle cx="12" cy="12" r="10" />
    <text
      x="12"
      y="15"
      fontSize="8"
      fontWeight="900"
      textAnchor="middle"
      fill="currentColor"
    >
      D$
    </text>
  </svg>
);

export const WalletIcon = () => (
  <svg
    className="w-5 h-5 text-brand-minor-gold-700 shrink-0"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M21 12a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h14a2 2 0 002-2v-6z"
    />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3 10V6a2 2 0 012-2h14a2 2 0 012 2v4"
    />
    <circle cx="17" cy="15" r="1" fill="currentColor" />
  </svg>
);

export const GiftBoxIcon = () => (
  <svg
    className="w-5 h-5 text-text-on-light-strong shrink-0"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M20 12V8H4v4M22 6a2 2 0 00-2-2H4a2 2 0 00-2 2v2a2 2 0 002 2h16a2 2 0 002-2V6zm-4 6v8a2 2 0 01-2 2H8a2 2 0 01-2-2v-8"
    />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m-4-10h8" />
  </svg>
);

// ─── DYNAMIC CALENDAR SELECTOR HELPER ────────────────────────────────────────
export interface CalendarProps {
  checkIn: Date | null;
  checkOut: Date | null;
  onSelectDate: (date: Date) => void;
  onClose: () => void;
}

export const CalendarPicker = ({
  checkIn,
  checkOut,
  onSelectDate,
  onClose,
}: CalendarProps) => {
  const year = 2026;
  const month = 6; // July (0-indexed 6)
  const daysInJuly = 31;
  const startDayOfWeek = 3; // July 1, 2026 is Wednesday (Su=0, Mo=1, Tu=2, We=3)

  const daysArray = Array.from(
    { length: daysInJuly },
    (_, i) => new Date(year, month, i + 1),
  );
  const blanks = Array.from({ length: startDayOfWeek }, () => null);
  const gridCells = [...blanks, ...daysArray];

  const handleDayClick = (day: Date | null, e: React.MouseEvent) => {
    e.stopPropagation();
    if (day) {
      onSelectDate(day);
    }
  };

  const isSelected = (day: Date | null) => {
    if (!day) return false;
    if (checkIn && day.getTime() === checkIn.getTime()) return true;
    if (checkOut && day.getTime() === checkOut.getTime()) return true;
    return false;
  };

  const isRange = (day: Date | null) => {
    if (!day || !checkIn || !checkOut) return false;
    return (
      day.getTime() > checkIn.getTime() && day.getTime() < checkOut.getTime()
    );
  };

  return (
    <div
      className="absolute top-full left-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-2xl p-4 z-50 text-text-on-light-strong w-[300px] sm:w-[320px] select-none animate-in fade-in duration-200"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex items-center justify-between border-b border-gray-100 pb-2.5 mb-3">
        <span className="font-extrabold text-sm tracking-wide">July 2026</span>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          className="text-xs font-bold text-gray-400 hover:text-gray-600 transition uppercase tracking-wider"
        >
          Close
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center text-xs font-bold text-gray-400 mb-2">
        <span>Su</span>
        <span>Mo</span>
        <span>Tu</span>
        <span>We</span>
        <span>Th</span>
        <span>Fr</span>
        <span>Sa</span>
      </div>

      <div className="grid grid-cols-7 gap-y-1.5 gap-x-1.5">
        {gridCells.map((day, idx) => {
          if (!day) return <div key={`blank-${idx}`} />;
          const active = isSelected(day);
          const range = isRange(day);
          return (
            <button
              key={idx}
              onClick={(e) => handleDayClick(day, e)}
              className={`h-9 w-full rounded flex items-center justify-center text-xs font-bold transition-all ${
                active
                  ? "bg-base-brand text-white scale-105"
                  : range
                    ? "bg-base-highlight-medium/35 text-text-on-light-strong font-black"
                    : "text-gray-800 hover:bg-gray-100 hover:text-text-on-light-strong"
              }`}
            >
              {day.getDate()}
            </button>
          );
        })}
      </div>

      <div className="text-[10px] text-gray-400 text-center leading-relaxed mt-4 border-t border-gray-100 pt-2 font-medium">
        Click to set Check-In, then select Check-Out.
      </div>
    </div>
  );
};

// ─── GUESTS & ROOMS DROPDOWN SELECTOR ────────────────────────────────────────
export interface OccupancyProps {
  rooms: number;
  adults: number;
  childrenCount: number;
  infantsCount?: number;
  onChange: (
    type: "rooms" | "adults" | "children" | "infants",
    op: "add" | "sub",
  ) => void;
  onClose: () => void;
  roomLabel?: string;
  adultLabel?: string;
  childrenLabel?: string;
  infantLabel?: string;
  adultHelpText?: string;
  childrenHelpText?: string;
  infantHelpText?: string;
}

export const OccupancyDropdown = ({
  rooms,
  adults,
  childrenCount,
  infantsCount = 0,
  onChange,
  roomLabel = "Rooms",
  adultLabel = "Adults",
  childrenLabel = "Children",
  infantLabel = "Infants",
  adultHelpText = "Ages 12 and above",
  childrenHelpText = "Ages 0 to 11",
  infantHelpText = "Ages under 2",
}: OccupancyProps) => {
  return (
    <div
      className="absolute top-full left-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-2xl p-5 z-50 text-text-on-light-strong w-[260px] sm:w-[280px] space-y-4 select-none animate-in fade-in duration-200"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Row 1: Rooms */}
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <span className="text-xs font-black text-gray-800">{roomLabel}</span>
          <span className="text-[10px] text-gray-400 font-medium">
            Configure total rooms
          </span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => onChange("rooms", "sub")}
            className="size-7 rounded-full border border-gray-200 hover:bg-gray-50 flex items-center justify-center font-bold text-text-on-light-strong text-sm focus:outline-none transition cursor-pointer"
          >
            -
          </button>
          <span className="text-xs font-black text-gray-800 w-4 text-center">
            {rooms}
          </span>
          <button
            onClick={() => onChange("rooms", "add")}
            className="size-7 rounded-full border border-gray-200 hover:bg-gray-50 flex items-center justify-center font-bold text-text-on-light-strong text-sm focus:outline-none transition cursor-pointer"
          >
            +
          </button>
        </div>
      </div>

      {/* Row 2: Adults */}
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <span className="text-xs font-black text-gray-800">{adultLabel}</span>
          <span className="text-[10px] text-gray-400 font-medium">
            {adultHelpText}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => onChange("adults", "sub")}
            className="size-7 rounded-full border border-gray-200 hover:bg-gray-50 flex items-center justify-center font-bold text-text-on-light-strong text-sm focus:outline-none transition cursor-pointer"
          >
            -
          </button>
          <span className="text-xs font-black text-gray-800 w-4 text-center">
            {adults}
          </span>
          <button
            onClick={() => onChange("adults", "add")}
            className="size-7 rounded-full border border-gray-200 hover:bg-gray-50 flex items-center justify-center font-bold text-text-on-light-strong text-sm focus:outline-none transition cursor-pointer"
          >
            +
          </button>
        </div>
      </div>

      {/* Row 3: Children */}
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <span className="text-xs font-black text-gray-800">
            {childrenLabel}
          </span>
          <span className="text-[10px] text-gray-400 font-medium">
            {childrenHelpText}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => onChange("children", "sub")}
            className="size-7 rounded-full border border-gray-200 hover:bg-gray-50 flex items-center justify-center font-bold text-text-on-light-strong text-sm focus:outline-none transition cursor-pointer"
          >
            -
          </button>
          <span className="text-xs font-black text-gray-800 w-4 text-center">
            {childrenCount}
          </span>
          <button
            onClick={() => onChange("children", "add")}
            className="size-7 rounded-full border border-gray-200 hover:bg-gray-50 flex items-center justify-center font-bold text-text-on-light-strong text-sm focus:outline-none transition cursor-pointer"
          >
            +
          </button>
        </div>
      </div>

      {/* Row 4: Infants */}
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <span className="text-xs font-black text-gray-800">
            {infantLabel}
          </span>
          <span className="text-[10px] text-gray-400 font-medium">
            {infantHelpText}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => onChange("infants", "sub")}
            className="size-7 rounded-full border border-gray-200 hover:bg-gray-50 flex items-center justify-center font-bold text-text-on-light-strong text-sm focus:outline-none transition cursor-pointer"
          >
            -
          </button>
          <span className="text-xs font-black text-gray-800 w-4 text-center">
            {infantsCount}
          </span>
          <button
            onClick={() => onChange("infants", "add")}
            className="size-7 rounded-full border border-gray-200 hover:bg-gray-50 flex items-center justify-center font-bold text-text-on-light-strong text-sm focus:outline-none transition cursor-pointer"
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
};

// ─── ROOM RATES ACCORDION ────────────────────────────────────────────────────
export interface RoomRatesAccordionProps {
  roomTitle: string;
  rates: RateType[];
  onClose: () => void;
}

export const RoomRatesAccordion = ({
  roomTitle,
  rates = [],
  onClose,
}: RoomRatesAccordionProps) => {
  const [discoveryActive, setDiscoveryActive] = useState(true);
  const [breakfastSelections, setBreakfastSelections] = useState<
    Record<string, boolean>
  >({});
  const ratesScrollContainerRef = useRef<HTMLDivElement>(null);

  const handleScroll = (direction: "left" | "right") => {
    if (ratesScrollContainerRef.current) {
      const scrollAmount = direction === "left" ? -464 : 464;
      ratesScrollContainerRef.current.scrollBy({
        left: scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const toggleBreakfast = (rateId: string) => {
    setBreakfastSelections((prev) => ({
      ...prev,
      [rateId]: !prev[rateId],
    }));
  };

  return (
    <div className="w-full bg-base-brand flex flex-col relative border-t border-white/10 overflow-hidden text-left">
      {/* Figma Header Row Design */}
      <div className="bg-base-brand px-6 sm:px-12 py-6 flex flex-col md:flex-row md:items-center justify-between gap-6 shrink-0 border-b border-white/10 relative">
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <div className="flex items-center gap-1.5 font-serif select-none">
              <span className="text-white font-black tracking-[0.22em] text-lg sm:text-xl uppercase leading-none">
                MINOR
              </span>
              <span className="text-white font-light tracking-[0.15em] text-xs sm:text-sm uppercase leading-none border-l border-white/20 pl-2">
                DISCOVERY
              </span>
              <button
                className="text-white/50 hover:text-white transition-colors ml-1"
                title="Minor DISCOVERY loyalty program info"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </button>
            </div>
            <div className="bg-base-highlight-lower border border-base-highlight-lower text-brand-minor-gold-1000 font-bold text-[10px] sm:text-[11px] px-3 py-1 rounded font-sans tracking-wide uppercase select-none">
              Save up to 12%
            </div>
            <button className="bg-brand-minor-navy-800 border border-white/20 hover:border-white/40 text-white font-bold text-[10px] sm:text-[11px] px-3 py-1 rounded font-sans tracking-wide uppercase transition-all select-none">
              Join for free
            </button>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-white font-medium text-sm sm:text-base tracking-wide select-none">
              Minor Discovery rates
            </span>
            <button
              onClick={() => setDiscoveryActive(!discoveryActive)}
              className={`relative inline-flex h-6 w-12 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:ring-offset-base-brand ${
                discoveryActive ? "bg-base-information" : "bg-gray-600"
              }`}
              aria-label="Toggle Minor Discovery Member Rates"
            >
              <span
                className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out ${
                  discoveryActive ? "translate-x-6" : "translate-x-0"
                }`}
              />
            </button>
          </div>
        </div>

        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded p-2 transition-all shadow-md focus:outline-none focus:ring-2 focus:ring-white/25 select-none"
          aria-label="Close rates panel"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>

      <div className="bg-brand-minor-navy-1000/90 px-6 sm:px-12 py-3 border-b border-white/5 flex items-center shrink-0">
        <span className="text-white/60 text-xs sm:text-sm font-sans tracking-widest uppercase mr-2 font-semibold">
          OPTION:
        </span>
        <span className="text-white font-serif font-bold text-sm sm:text-base tracking-wider uppercase">
          {roomTitle}
        </span>
      </div>

      <div className="bg-base-brand p-6 sm:px-12 sm:py-8 overflow-y-auto flex-1 flex flex-col justify-center">
        <div className="relative w-full">
          <div
            ref={ratesScrollContainerRef}
            className="flex flex-row gap-6 overflow-x-auto w-full pb-4 pt-1 px-1 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent scroll-smooth"
          >
            {rates.map((rate: RateType) => {
              const breakfastChecked = !!breakfastSelections[rate.id];
              const basePrice = discoveryActive
                ? rate.discountedPrice
                : rate.originalPrice;
              const totalBreakfastPrice = breakfastChecked
                ? rate.breakfastPrice * rate.nights
                : 0;
              const totalPrice = basePrice + totalBreakfastPrice;
              const perNightPrice = Math.round(totalPrice / rate.nights);

              return (
                <div
                  key={rate.id}
                  className="w-[340px] sm:w-[400px] md:w-[440px] shrink-0 flex flex-col justify-between rounded-lg overflow-hidden shadow-xl bg-white border border-gray-100/50 hover:shadow-2xl hover:scale-[1.01] transition-all duration-300 relative text-text-on-light-strong"
                >
                  <div className="bg-base-highlight-medium text-text-on-light-strong px-6 py-4 flex flex-col gap-1 w-full select-none shrink-0 border-b border-base-highlight-medium/70">
                    <h3 className="text-lg sm:text-xl font-extrabold tracking-[1.8px] uppercase font-sans leading-none">
                      {rate.name}
                    </h3>
                    <p className="text-xs sm:text-sm font-medium tracking-tight opacity-90 leading-tight">
                      {rate.description}
                    </p>
                  </div>

                  <div className="p-6 flex flex-col gap-5 bg-white grow justify-between w-full">
                    <div className="flex flex-wrap gap-2 shrink-0">
                      {rate.tags.map((tag: string, i: number) => (
                        <div
                          key={i}
                          className="bg-ui-brand-primary-2x-light text-brand-minor-navy-600 text-xs font-bold px-2.5 py-1 rounded"
                        >
                          {tag}
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between bg-gray-50/80 p-3 rounded border border-gray-100 shrink-0">
                      <label className="flex items-center gap-3 cursor-pointer select-none grow">
                        <input
                          type="checkbox"
                          checked={breakfastChecked}
                          onChange={() => toggleBreakfast(rate.id)}
                          className="rounded border-gray-300 text-text-on-light-strong focus:ring-text-on-light-strong size-5 transition cursor-pointer"
                        />
                        <span className="text-sm font-bold text-text-on-light-strong">
                          Add breakfast
                        </span>
                      </label>
                      <span className="text-sm font-extrabold text-text-on-light-strong shrink-0 font-sans">
                        +{rate.breakfastPrice} THB
                      </span>
                    </div>

                    <div className="h-px bg-gray-200/80 w-full shrink-0" />

                    <div className="flex flex-col gap-3 shrink-0 text-text-on-light-strong">
                      <div className="flex items-center gap-2.5">
                        <div className="size-8 shrink-0 rounded bg-base-secondary-lower text-brand-minor-gold-700 flex items-center justify-center border border-brand-minor-gold-700/15">
                          <LoyaltyCoinIcon />
                        </div>
                        <span className="text-sm font-bold text-text-on-light-medium">
                          {rate.earnDiscovery}
                        </span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <div className="size-8 shrink-0 rounded bg-base-secondary-lower text-brand-minor-gold-700 flex items-center justify-center border border-brand-minor-gold-700/15">
                          <WalletIcon />
                        </div>
                        <span className="text-sm font-bold text-text-on-light-medium">
                          {rate.payDiscovery}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-0.5 pt-2 mt-auto shrink-0 select-none text-left">
                      {discoveryActive && (
                        <div className="text-sm font-extrabold text-gray-400 line-through tracking-wide pl-0.5">
                          {(
                            rate.originalPrice + totalBreakfastPrice
                          ).toLocaleString()}
                        </div>
                      )}
                      <div className="flex items-baseline gap-1.5 flex-wrap">
                        <span className="text-3xl sm:text-4xl font-black text-brand-minor-gold-700 tracking-tight font-serif leading-none">
                          {totalPrice.toLocaleString()}
                        </span>
                        <span className="text-sm font-extrabold text-gray-400 uppercase tracking-wide">
                          THB
                        </span>
                        <span className="text-sm font-semibold text-gray-500 font-sans">
                          for {rate.nights} nights
                        </span>
                        <button
                          className="text-gray-400 hover:text-text-on-light-strong transition-colors self-center"
                          title="Includes taxes and service charges"
                        >
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                          </svg>
                        </button>
                      </div>
                      <div className="text-xs sm:text-sm font-bold text-gray-500 pl-0.5 mt-1 font-sans">
                        {perNightPrice.toLocaleString()}/ night
                      </div>
                    </div>

                    <button
                      onClick={() =>
                        alert(
                          `Successfully selected rate: "${rate.name}" under ${roomTitle}!`,
                        )
                      }
                      className="bg-base-brand hover:bg-ui-brand-primary-medium active:scale-95 text-white text-xs font-bold uppercase tracking-[1.4px] py-4.5 text-center transition-all w-full select-none cursor-pointer rounded-sm shadow-md hover:shadow-lg focus:outline-none focus:ring-2"
                    >
                      Select
                    </button>
                  </div>

                  <div className="bg-base-secondary-lower text-text-on-light-strong px-6 py-4 flex items-center gap-2.5 w-full text-xs shrink-0 select-none border-t border-gray-100">
                    <GiftBoxIcon />
                    <div className="flex flex-col text-left">
                      <span className="font-extrabold tracking-wider text-[10px] uppercase text-text-on-light-medium leading-none">
                        Direct booking benefits
                      </span>
                      <span className="text-[11px] text-text-on-light-medium mt-1 font-semibold leading-tight">
                        Earn USD 100 resort credit
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="bg-base-brand border-t border-white/10 px-6 sm:px-12 py-5 flex items-center justify-between shrink-0 select-none">
        <div className="flex items-center gap-2 text-white">
          <VerifiedShieldIcon />
          <span className="text-xs sm:text-sm font-medium tracking-wide text-white/95">
            Best rate guarantee
          </span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => handleScroll("left")}
            className="bg-white/10 hover:bg-white/20 hover:scale-105 active:scale-95 text-white border border-white/10 rounded-full p-2.5 transition-all focus:outline-none focus:ring-2"
            aria-label="Scroll left"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
          <button
            onClick={() => handleScroll("right")}
            className="bg-white/10 hover:bg-white/20 hover:scale-105 active:scale-95 text-white border border-white/10 rounded-full p-2.5 transition-all focus:outline-none focus:ring-2"
            aria-label="Scroll right"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};
