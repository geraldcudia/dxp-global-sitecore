import React, { useState } from "react";
import dayjs from "dayjs";
import { getDaysInMonth } from "./utils";
import { DynamicIcon } from "@mhadm/ui-kit/assets/icons";

interface CalendarProps {
  checkIn: string;
  checkOut: string;
  onChange: (checkIn: string, checkOut: string) => void;
}

export const Calendar: React.FC<CalendarProps> = ({
  checkIn,
  checkOut,
  onChange,
}) => {
  const [baseMonth, setBaseMonth] = useState(dayjs().startOf("month"));
  const [hoverDate, setHoverDate] = useState<string | null>(null);

  const activeYear = baseMonth.year();
  const activeMonthIndex = baseMonth.month();

  // Generate standard list of months surrounding the active month to construct the slider
  const monthsSlider = Array.from({ length: 5 }).map((_, i) => {
    return dayjs().month(activeMonthIndex - 2 + i);
  });

  const handleDateClick = (dateStr: string) => {
    if (!checkIn || (checkIn && checkOut)) {
      onChange(dateStr, "");
    } else {
      const start = dayjs(checkIn);
      const end = dayjs(dateStr);

      if (end.isBefore(start)) {
        onChange(dateStr, "");
      } else {
        onChange(checkIn, dateStr);
      }
    }
  };

  const isSelected = (dateStr: string) => {
    return dateStr === checkIn || dateStr === checkOut;
  };

  const isInRange = (dateStr: string) => {
    if (!checkIn) return false;

    const d = dayjs(dateStr);
    const start = dayjs(checkIn);

    if (checkOut) {
      const end = dayjs(checkOut);
      return d.isAfter(start) && d.isBefore(end);
    }

    if (hoverDate) {
      const hover = dayjs(hoverDate);
      if (hover.isBefore(start)) return false;
      return d.isAfter(start) && d.isBefore(hover);
    }

    return false;
  };

  const isPast = (dateStr: string) => {
    return dayjs(dateStr).isBefore(dayjs().startOf("day"));
  };

  // Procedural mock fare pricing like Figma (e.g. 12.5K, with occasional lower fare gold highlight)
  const getMockFare = (dateStr: string) => {
    const d = dayjs(dateStr).date();
    if (d === 7 || d === 8) {
      return { price: "10.3K", isLowest: true };
    }
    return { price: "12.5K", isLowest: false };
  };

  const days = getDaysInMonth(activeYear, activeMonthIndex);

  return (
    <div className="w-full select-none flex flex-col gap-[8px]">
      <div className="relative flex items-center justify-center">
        {/* Year - fixed on the left */}
        <span className="absolute left-2 font-bold text-sm text-[#13213c] uppercase">
          {activeYear}
        </span>

        {/* Month Slider - centered */}
        <div className="flex items-center justify-center gap-6 overflow-x-auto scrollbar-none scroll-smooth">
          {monthsSlider.map((m, idx) => {
            const isCurrent =
              m.month() === activeMonthIndex && m.year() === activeYear;

            return (
              <button
                key={idx}
                type="button"
                onClick={() => setBaseMonth(m.startOf("month"))}
                className={`relative shrink-0 pb-2 transition-all duration-300 ${
                  isCurrent
                    ? "scale-105 text-[30px] font-semibold text-ink"
                    : "text-base text-neutral-400 opacity-60 hover:opacity-90"
                }`}
              >
                {m.format("MMM")}
                {isCurrent && (
                  <DynamicIcon
                    name="chevron-right"
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 -rotate-90 text-[16px]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Weekday Row Header */}
      <div className="grid grid-cols-7 gap-y-1 text-center">
        {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((day) => (
          <span
            key={day}
            className="text-xs font-semibold text-neutral-400 py-1"
          >
            {day}
          </span>
        ))}
      </div>

      {/* Days Grid - Single Month View */}
      <div className="grid grid-cols-7 text-center">
        {days.map((dateStr, idx) => {
          if (!dateStr) {
            return <div key={`empty-${idx}`} className="h-[52px]" />;
          }

          const past = isPast(dateStr);
          const selected = isSelected(dateStr);
          const range = isInRange(dateStr);
          const isStart = dateStr === checkIn;
          const isEnd = dateStr === checkOut;
          const fare = getMockFare(dateStr);

          // Grid block cell container styling
          let cellClass =
            "h-[52px] flex flex-col justify-center relative cursor-pointer select-none transition-all ";

          if (selected) {
            cellClass += "bg-[#13213c] text-white font-bold ";
            if (isStart) cellClass += "rounded-l-lg ";
            if (isEnd) cellClass += "rounded-r-lg ";
          } else if (range) {
            cellClass += "bg-[#e5f0ff] text-[#13213c] ";
          } else {
            cellClass += "text-neutral-800 hover:bg-neutral-50 ";
          }

          if (past) {
            cellClass += "opacity-30 cursor-not-allowed pointer-events-none ";
          }

          return (
            <div
              key={dateStr}
              className={cellClass}
              onClick={() => !past && handleDateClick(dateStr)}
              onMouseEnter={() => !past && setHoverDate(dateStr)}
              onMouseLeave={() => setHoverDate(null)}
            >
              {/* Day Number */}
              <span className="text-sm font-bold tracking-wide">
                {dayjs(dateStr).date()}
              </span>

              {/* Price Tag with Optional Lower Fare Highlight */}
              {!past && (
                <span
                  className={`text-[9px] font-bold tracking-wider mt-0.5 px-1 py-0.5 rounded uppercase self-center ${
                    selected
                      ? "text-white/80"
                      : fare.isLowest
                        ? "bg-[#e8dcbc] text-[#7a7a7a] font-extrabold"
                        : "text-neutral-400"
                  }`}
                >
                  {fare.price}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
