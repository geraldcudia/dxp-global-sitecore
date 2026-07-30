import React, { useEffect, useState, useRef } from "react";
import dayjs from "dayjs";
import { getDaysInMonth, isOutOfRange } from "./utils";
import { DynamicIcon } from "@mhadm/ui-kit/assets/icons";
import { Typography } from "../Typography/typography";
import { SearchPropertyLabels } from "./types";
import { getPriceCalendar } from "../../../../../sdk-api/src";

interface CalendarProps {
  checkIn: string;
  checkOut: string;
  onChange: (checkIn: string, checkOut: string) => void;
  maxMonth?: number;
  labels: Required<SearchPropertyLabels>;
  cityCode?: string;
  countryCode?: string;
  destinationType?: string;
}

export const Calendar: React.FC<CalendarProps> = ({
  checkIn,
  checkOut,
  onChange,
  maxMonth = 18,
  labels,
  cityCode,
  countryCode,
  destinationType,
}) => {
  const currentMonth = dayjs().startOf("month");
  const [baseMonth, setBaseMonth] = useState(() => {
    if (checkIn) {
      const checkInDate = dayjs(checkIn);
      if (checkInDate.isValid()) {
        return checkInDate.startOf("month");
      }
    }
    return dayjs().startOf("month");
  });
  const [hoverDate, setHoverDate] = useState<string | null>(null);
  const lastFetchRef = useRef<{
    monthStr: string;
    cityCode?: string;
    countryCode?: string;
  }>({ monthStr: "" });

  useEffect(() => {
    if (checkIn) {
      const checkInDate = dayjs(checkIn);
      if (checkInDate.isValid() && !checkInDate.isSame(baseMonth, "month")) {
        setBaseMonth(checkInDate.startOf("month"));
      }
    }
  }, [checkIn, baseMonth]);

  const [pricing, setPricing] = useState<
    Record<string, { price: string; isLowest: boolean }>
  >({});

  useEffect(() => {
    let active = true;

    const today = dayjs().startOf("day");
    const startOfMonth = baseMonth.startOf("month");
    const fromDate = startOfMonth.isBefore(today) ? today : startOfMonth;

    const fromStr = fromDate.format("YYYY-MM-DD");
    const toStr = baseMonth.endOf("month").format("YYYY-MM-DD");
    const monthStr = baseMonth.format("YYYY-MM");

    const currentCityCode = destinationType === "city" ? cityCode : undefined;
    const currentCountryCode =
      destinationType === "country" ? countryCode : undefined;

    // Skip price fetching if no destination is selected or loaded yet
    if (!currentCityCode && !currentCountryCode) {
      return;
    }

    // Guard against fetching the exact same month and code configuration repeatedly
    if (
      lastFetchRef.current.monthStr === monthStr &&
      lastFetchRef.current.cityCode === currentCityCode &&
      lastFetchRef.current.countryCode === currentCountryCode
    ) {
      return;
    }

    const fetchPrices = async () => {
      try {
        const response = await getPriceCalendar({
          cityCode: currentCityCode,
          countryCode: currentCountryCode,
          from: fromStr,
          to: toStr,
        });

        if (!active) return;

        if (response.status === 200 && response.data?.data?.items) {
          const items = response.data.data.items;
          const validItems = items.filter(
            (item) => typeof item.amount === "number" && item.amount > 0,
          );
          const minAmount =
            validItems.length > 0
              ? Math.min(...validItems.map((item) => item.amount))
              : null;

          const newPricing: Record<
            string,
            { price: string; isLowest: boolean }
          > = {};

          items.forEach((item) => {
            if (item.date && typeof item.amount === "number") {
              let formattedPrice = "";
              if (item.amount >= 1000) {
                formattedPrice = `${(item.amount / 1000).toFixed(1)}K`;
              } else {
                formattedPrice = `${item.amount}`;
              }

              newPricing[item.date] = {
                price: formattedPrice,
                isLowest: minAmount !== null && item.amount === minAmount,
              };
            }
          });

          lastFetchRef.current = {
            monthStr,
            cityCode: currentCityCode,
            countryCode: currentCountryCode,
          };
          setPricing(newPricing);
        } else {
          setPricing({});
        }
      } catch (err) {
        console.error("Error fetching price calendar:", err);
        setPricing({});
      }
    };

    fetchPrices();

    return () => {
      active = false;
    };
  }, [baseMonth, cityCode, countryCode, destinationType]);

  const activeYear = baseMonth.year();
  const activeMonthIndex = baseMonth.month();

  // Generate standard list of months surrounding the active month to construct the slider
  const monthsSlider = Array.from({ length: 9 }, (_, i) =>
    baseMonth.startOf("month").add(i - 4, "month"),
  );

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

  const shouldShowPrice = (dateStr: string) => {
    const d = dayjs(dateStr);
    const today = dayjs().startOf("day");

    // Past date (before today)
    if (d.isBefore(today)) return false;

    // Checkout date
    if (checkOut && dateStr === checkOut) return false;

    return true;
  };

  const days = getDaysInMonth(activeYear, activeMonthIndex);

  const weekdayLabels = labels.weekdayLabels || [
    "Mo",
    "Tu",
    "We",
    "Th",
    "Fr",
    "Sa",
    "Su",
  ];

  return (
    <div className="w-full select-none flex flex-col gap-[8px]">
      <div className="relative flex items-center justify-center">
        {/* Year - fixed on the left */}
        <span className="absolute left-2 font-bold text-sm text-text-on-light-strong uppercase pb-3">
          {activeYear}
        </span>

        {/* Month Slider - centered */}
        <div className="flex items-center justify-center gap-6 overflow-x-auto scrollbar-none scroll-smooth">
          {monthsSlider.map((m, idx) => {
            const isCurrent = m.isSame(baseMonth, "month");
            const isPastMonth = m.isBefore(currentMonth, "month");
            const isFutureMonth = m.isAfter(
              currentMonth.add(maxMonth, "month"),
              "month",
            );
            const isDisabledMonth = isPastMonth || isFutureMonth;

            // To center the current month visually on mobile with 1 month on left and 2 on right,
            // we use index 2 (baseMonth - 2) as an invisible counterweight.
            let responsiveClass = "";
            if (idx === 2) {
              responsiveClass =
                "invisible md:visible pointer-events-none md:pointer-events-auto";
            } else if (idx < 2 || idx > 6) {
              responsiveClass = "hidden md:block";
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={isDisabledMonth}
                onClick={() =>
                  !isDisabledMonth && setBaseMonth(m.startOf("month"))
                }
                className={`relative shrink-0 pb-3 transition-all duration-300 ${responsiveClass} ${
                  isDisabledMonth
                    ? "text-white pointer-events-none"
                    : isCurrent
                      ? "scale-105 text-[30px] font-semibold text-base-brand"
                      : "text-base text-gray-neutral-400 opacity-60 hover:opacity-90"
                }`}
              >
                {labels.monthLabels[m.month()]}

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
        {weekdayLabels.map((day) => (
          <span key={day} className="py-1">
            <Typography variant="body-s" color="muted">
              {day}
            </Typography>
          </span>
        ))}
      </div>

      {/* Days Grid - Single Month View */}
      <div
        className="grid grid-cols-7 text-center"
        style={{
          gridTemplateRows: "repeat(6, 56px)",
        }}
      >
        {days.map((dateStr, idx) => {
          if (!dateStr) {
            return <div key={`empty-${idx}`} className="h-full" />;
          }

          const disabled = isOutOfRange(dateStr, maxMonth);
          const selected = isSelected(dateStr);
          const range = isInRange(dateStr);
          const isStart = dateStr === checkIn;
          const isEnd = dateStr === checkOut;
          const fare = pricing[dateStr];

          let cellClass =
            "flex h-full flex-col justify-center relative cursor-pointer select-none transition-all py-[8px] px-[4px]";

          if (selected) {
            cellClass += " bg-base-brand text-white font-bold";
            if (isStart) cellClass += " rounded-tl-md";
            if (isEnd) cellClass += " rounded-br-md";
          } else if (range) {
            cellClass += " bg-base-information text-text-on-light-strong";
          } else {
            cellClass += " text-text-on-light-strong hover:bg-neutral-50";
          }

          if (disabled) {
            cellClass +=
              " opacity-30 cursor-not-allowed pointer-events-none text-sm font-medium";
          }

          return (
            <div
              key={dateStr}
              data-testid={`day-cell-${dateStr}`}
              className={cellClass}
              onClick={() => !disabled && handleDateClick(dateStr)}
              onMouseEnter={() => !disabled && setHoverDate(dateStr)}
              onMouseLeave={() => setHoverDate(null)}
            >
              <span className="font-semibold">{dayjs(dateStr).date()}</span>

              {!disabled && shouldShowPrice(dateStr) && fare && (
                <span
                  className={`text-xs px-[4px] uppercase self-center ${
                    selected
                      ? "text-white"
                      : fare.isLowest
                        ? "bg-gold-secondary-300 text-[#5C5C5C]"
                        : "text-gray-neutral-600"
                  }`}
                >
                  <Typography variant="caption">{fare.price}</Typography>
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
