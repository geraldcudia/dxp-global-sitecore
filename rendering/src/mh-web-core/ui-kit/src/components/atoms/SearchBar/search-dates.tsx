"use client";

import React, { useState, useEffect } from "react";
import dayjs, { Dayjs } from "dayjs";
import { DynamicIcon } from "../../../assets/icons/DynamicIcon";
import { DatesProps, SEARCH_BAR_THEME } from "./search-bar.types";
import { cn } from "../../../lib/utils";

export const SearchDates: React.FC<DatesProps> = ({
  startDate,
  endDate,
  onChange,
  variant,
  activeDropdown,
  setActiveDropdown,
  dropdownRef,
  isSticky,
  label,
  selectDatesLabel = "Select dates",
  selectCheckoutLabel = "Select check-out",
  cancelLabel = "Cancel",
  selectNightsLabelTemplate,
  selectNightsLabel = "Select Nights",
  weekdays = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"],
  soldOutLabel = "Sold Out",
}) => {
  const theme = SEARCH_BAR_THEME[variant];
  const [currentMonth, setCurrentMonth] = useState<Dayjs>(() => {
    if (startDate) {
      return startDate.startOf("month");
    }
    return dayjs().startOf("month");
  });

  // Limit date range to book ahead max 12 months
  const maxFutureDate = dayjs().add(12, "month").endOf("month");

  // Local state for date range selection
  const [tempStartDate, setTempStartDate] = useState<Dayjs | null>(startDate);
  const [tempEndDate, setTempEndDate] = useState<Dayjs | null>(endDate);

  // Track if user explicitly clicked on highlighted check-in date cell to edit it
  const [isEditingCheckIn, setIsEditingCheckIn] = useState(false);

  // Sync local states when dropdown opens
  useEffect(() => {
    if (activeDropdown === "dates") {
      setTempStartDate(startDate);
      setTempEndDate(endDate);
      setIsEditingCheckIn(false);
      if (startDate) {
        setCurrentMonth(startDate.startOf("month"));
      } else {
        setCurrentMonth(dayjs().startOf("month"));
      }
    }
  }, [activeDropdown, startDate, endDate]);

  // Toggle calendar dropdown
  const handleToggle = () => {
    setActiveDropdown(activeDropdown === "dates" ? null : "dates");
  };

  // Get date range string for input button
  const getDateString = () => {
    if (!startDate) return selectDatesLabel;
    if (!endDate) return `${startDate.format("D MMM")} - ${selectCheckoutLabel}`;
    if (startDate.year() !== endDate.year()) {
      return `${startDate.format("D MMM YYYY")} - ${endDate.format("D MMM YYYY")}`;
    }
    return `${startDate.format("D MMM")} - ${endDate.format("D MMM")}`;
  };

  // Generate calendar grid (starts on Monday)
  const generateCalendarDays = (month: Dayjs) => {
    const startOfMonth = month.startOf("month");
    const endOfMonth = month.endOf("month");

    const totalDays = endOfMonth.date();
    const startDayOfWeek = startOfMonth.day(); // 0 is Sunday, 6 is Saturday
    const emptyCells = (startDayOfWeek + 6) % 7; // Convert to Monday-based week (0 is Monday, 6 is Sunday)

    const days: (Dayjs | null)[] = [];

    // Empty cells for alignment
    for (let i = 0; i < emptyCells; i++) {
      days.push(null);
    }

    // Days of current month
    for (let i = 1; i <= totalDays; i++) {
      days.push(month.date(i));
    }

    return days;
  };

  // Mock checking sold out dates (12th, 13th, 20th of next month)
  const isSoldOut = (day: Dayjs) => {
    const currentM = dayjs().month();
    const m = day.month();
    const d = day.date();
    return m === (currentM + 1) % 12 && (d === 12 || d === 13 || d === 20);
  };

  // Handle date select click
  const handleDateClick = (date: Dayjs) => {
    const isPast = date.isBefore(dayjs().startOf("day"));
    const isTooFar = date.isAfter(maxFutureDate);
    if (isPast || isTooFar || isSoldOut(date)) return;

    // 1. Explicitly clicking on Check-in date cell to reselect it (User Criteria)
    if (tempStartDate && date.isSame(tempStartDate, "day")) {
      setTempStartDate(null);
      setIsEditingCheckIn(true); // enter check-in reselection mode
      return;
    }

    // 2. Explicitly clicking on Check-out date cell to reselect it (User Criteria)
    if (tempEndDate && date.isSame(tempEndDate, "day")) {
      setTempEndDate(null); // clear check-out so user can select a new check-out date
      return;
    }

    // 3. User is explicitly in editing check-in mode
    if (isEditingCheckIn) {
      setTempStartDate(date);
      setIsEditingCheckIn(false); // reset edit state

      // "Selecting a new Check-in date clears the previous Check-out date if it becomes invalid."
      if (
        tempEndDate &&
        (date.isAfter(tempEndDate, "day") || date.isSame(tempEndDate, "day"))
      ) {
        setTempEndDate(null); // clears if invalid
      }
      return;
    }

    // 4. Standard Flow: No check-in is selected yet
    if (!tempStartDate) {
      setTempStartDate(date);
      if (
        tempEndDate &&
        (date.isAfter(tempEndDate, "day") || date.isSame(tempEndDate, "day"))
      ) {
        setTempEndDate(null);
      }
      return;
    }

    // 5. Standard Flow: Check-in is selected but no check-out yet
    if (tempStartDate && !tempEndDate) {
      if (date.isBefore(tempStartDate)) {
        // "If the user selects a date earlier than the current Check-in date: The selected date becomes the new Check-in date. Existing Check-out selection is cleared."
        setTempStartDate(date);
        setTempEndDate(null);
      } else {
        setTempEndDate(date);
      }
      return;
    }

    // 6. Standard Flow: Both are selected, clicking a date starts a completely new selection (reset)
    if (tempStartDate && tempEndDate) {
      if (date.isBefore(tempStartDate)) {
        // "If the user selects a date earlier than the current Check-in date: The selected date becomes the new Check-in date. Existing Check-out selection is cleared."
        setTempStartDate(date);
        setTempEndDate(null);
      } else {
        // Reset and start new range
        setTempStartDate(date);
        setTempEndDate(null);
      }
      return;
    }
  };

  const isSelectedStart = (day: Dayjs) => {
    return !!(tempStartDate && day.isSame(tempStartDate, "day"));
  };

  const isSelectedEnd = (day: Dayjs) => {
    return !!(tempEndDate && day.isSame(tempEndDate, "day"));
  };

  const isDayInRange = (day: Dayjs) => {
    if (!tempStartDate || !tempEndDate) return false;
    return (
      day.isAfter(tempStartDate, "day") && day.isBefore(tempEndDate, "day")
    );
  };

  const getNightsCount = () => {
    if (!tempStartDate || !tempEndDate) return 0;
    return tempEndDate.diff(tempStartDate, "day");
  };

  const handleApply = () => {
    if (tempStartDate && tempEndDate) {
      onChange(tempStartDate, tempEndDate);
      setActiveDropdown(null);
    }
  };

  const handleCancel = () => {
    setActiveDropdown(null);
  };

  const calendarDays = generateCalendarDays(currentMonth);
  const nextMonth = currentMonth.add(1, "month");
  const nextMonthDays = generateCalendarDays(nextMonth);

  return (
    <div ref={dropdownRef} className="relative md:static flex-1 min-w-0">
      <button
        onClick={handleToggle}
        className={cn(
          "w-full h-full text-left flex items-center gap-4 px-[24px] transition-all duration-300 relative select-none outline-none",
          isSticky ? "py-[12px]" : "py-[16px]",
          activeDropdown === "dates" ? theme.bgActive : theme.bgHover,
        )}
      >
        <div
          className={cn(
            "shrink-0 flex items-center justify-center size-6",
            theme.text,
          )}
        >
          <DynamicIcon name="calendar" className="size-6" aria-hidden />
        </div>

        <div className="flex flex-col flex-1 min-w-0 gap-[8px]">
          <span
            className={cn(
              "font-sans font-medium text-[16px] uppercase tracking-[1.6px]",
              theme.text,
            )}
          >
            {label || "Dates"}
          </span>
          <span
            className={cn(
              "font-sans font-bold text-[22px] leading-[30px] truncate",
              theme.text,
            )}
          >
            {getDateString()}
          </span>
        </div>
      </button>

      {/* Calendar dropdown */}
      {activeDropdown === "dates" && (
        <div className="absolute top-full left-0 right-0 mt-3 z-50 w-full md:w-full md:left-0 md:right-0 bg-white shadow-2xl border border-gray-100 flex flex-col max-h-[85vh]">
          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto p-6 flex justify-center">
            <div className="flex flex-col md:flex-row gap-6 w-full">
              {/* Current Month */}
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center pb-3 mb-4 border-b border-gray-200/60">
                  <button
                    onClick={() =>
                      setCurrentMonth(currentMonth.subtract(1, "month"))
                    }
                    disabled={currentMonth
                      .subtract(1, "month")
                      .isBefore(dayjs().startOf("month"))}
                    className="p-1.5 rounded-full hover:bg-gray-100 disabled:opacity-30 disabled:hover:bg-transparent text-[#13213c] transition-colors"
                  >
                    <DynamicIcon name="arrow-left" className="size-5" />
                  </button>

                  <h4 className="font-bold text-[#161f38] text-[18px]">
                    {currentMonth.format("MMMM YYYY")}
                  </h4>

                  <div className="w-8" />
                </div>

                <div className="grid grid-cols-7 text-center text-xs font-bold text-[#161f38] mb-2">
                  {weekdays.map((wd, i) => (
                    <span key={i}>{wd}</span>
                  ))}
                </div>

                <div className="grid grid-cols-7 gap-y-1">
                  {calendarDays.map((day, idx) => {
                    if (!day)
                      return <div key={`empty-1-${idx}`} className="h-10" />;

                    const isPast = day.isBefore(dayjs().startOf("day"));
                    const isTooFar = day.isAfter(maxFutureDate);
                    const isUnavailable = isSoldOut(day);
                    const isDisabled = isPast || isTooFar || isUnavailable;

                    const isStart = isSelectedStart(day);
                    const isEnd = isSelectedEnd(day);
                    const isRange = isDayInRange(day);

                    return (
                      <button
                        key={day.toString()}
                        type="button"
                        onClick={() => handleDateClick(day)}
                        disabled={isDisabled}
                        className={cn(
                          "h-10 w-full flex items-center justify-center text-xs font-semibold transition-all relative",
                          isDisabled &&
                            "text-[#9a9a9a] cursor-not-allowed pointer-events-none",
                          isUnavailable &&
                            "line-through decoration-[#9a9a9a] bg-gray-50/50",
                          isStart &&
                            (tempEndDate
                              ? "bg-[#13213c] text-white rounded-tl-2xl font-bold"
                              : "bg-[#13213c] text-white rounded-full font-bold"),
                          isEnd &&
                            "bg-[#13213c] text-white rounded-br-2xl font-bold",
                          isRange && "bg-[#f5f5f5] text-[#13213c] rounded-none",
                          !isDisabled &&
                            !isStart &&
                            !isEnd &&
                            !isRange &&
                            "hover:bg-gray-100 rounded-full text-[#13213c]",
                        )}
                        title={isUnavailable ? soldOutLabel : undefined}
                      >
                        {day.date()}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Next Month */}
              <div className="flex-1 min-w-0 border-t md:border-t-0 md:border-l border-gray-100 pt-6 md:pt-0 md:pl-6">
                <div className="flex justify-between items-center pb-3 mb-4 border-b border-gray-200/60">
                  <div className="w-8" />

                  <h4 className="font-bold text-[#161f38] text-[18px]">
                    {nextMonth.format("MMMM YYYY")}
                  </h4>

                  <button
                    onClick={() =>
                      setCurrentMonth(currentMonth.add(1, "month"))
                    }
                    disabled={currentMonth
                      .add(1, "month")
                      .isAfter(maxFutureDate)}
                    className="p-1.5 rounded-full hover:bg-gray-100 disabled:opacity-30 disabled:hover:bg-transparent text-[#13213c] transition-colors"
                  >
                    <DynamicIcon name="arrow-right" className="size-5" />
                  </button>
                </div>

                <div className="grid grid-cols-7 text-center text-xs font-bold text-[#161f38] mb-2">
                  {weekdays.map((wd, i) => (
                    <span key={i}>{wd}</span>
                  ))}
                </div>

                <div className="grid grid-cols-7 gap-y-1">
                  {nextMonthDays.map((day, idx) => {
                    if (!day)
                      return <div key={`empty-2-${idx}`} className="h-10" />;

                    const isPast = day.isBefore(dayjs().startOf("day"));
                    const isTooFar = day.isAfter(maxFutureDate);
                    const isUnavailable = isSoldOut(day);
                    const isDisabled = isPast || isTooFar || isUnavailable;

                    const isStart = isSelectedStart(day);
                    const isEnd = isSelectedEnd(day);
                    const isRange = isDayInRange(day);

                    return (
                      <button
                        key={day.toString()}
                        type="button"
                        onClick={() => handleDateClick(day)}
                        disabled={isDisabled}
                        className={cn(
                          "h-10 w-full flex items-center justify-center text-xs font-semibold transition-all relative",
                          isDisabled &&
                            "text-[#9a9a9a] cursor-not-allowed pointer-events-none",
                          isUnavailable &&
                            "line-through decoration-[#9a9a9a] bg-gray-50/50",
                          isStart &&
                            (tempEndDate
                              ? "bg-[#13213c] text-white rounded-tl-2xl font-bold"
                              : "bg-[#13213c] text-white rounded-full font-bold"),
                          isEnd &&
                            "bg-[#13213c] text-white rounded-br-2xl font-bold",
                          isRange && "bg-[#f5f5f5] text-[#13213c] rounded-none",
                          !isDisabled &&
                            !isStart &&
                            !isEnd &&
                            !isRange &&
                            "hover:bg-gray-100 rounded-full text-[#13213c]",
                        )}
                        title={isUnavailable ? soldOutLabel : undefined}
                      >
                        {day.date()}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="border-t border-gray-100 bg-white px-6 py-4 flex justify-center w-full">
            <div className="flex flex-col-reverse md:flex-row md:justify-end gap-3 md:gap-6 w-full">
              <button
                type="button"
                onClick={handleCancel}
                className="w-full md:w-auto uppercase underline tracking-[1.4px] text-[#13213c] text-[14px] font-medium hover:text-[#13213c]/80"
              >
                {cancelLabel}
              </button>

              <button
                type="button"
                onClick={handleApply}
                disabled={!tempStartDate || !tempEndDate}
                className="w-full md:w-auto md:min-w-[180px] h-12 bg-[#13213c] hover:bg-[#13213c]/90 disabled:opacity-50 disabled:cursor-not-allowed text-white tracking-[1.6px] text-[16px] font-medium flex items-center justify-center transition-colors"
              >
                {tempStartDate && tempEndDate
                  ? selectNightsLabelTemplate
                    ? selectNightsLabelTemplate(getNightsCount())
                    : `Select ${getNightsCount()} Night${
                        getNightsCount() > 1 ? "s" : ""
                      }`
                  : selectNightsLabel}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
