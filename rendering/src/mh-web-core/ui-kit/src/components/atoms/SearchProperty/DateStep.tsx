import React, { useState } from "react";
import dayjs from "dayjs";

import { Calendar } from "./Calendar";
import { SearchData, SearchPropertyLabels } from "./types";
import { Typography } from "../Typography/typography";

interface DateStepProps {
  searchData: SearchData;
  onChange: (checkIn: string, checkOut: string) => void;
  maxMonth?: number;
  labels: Required<SearchPropertyLabels>;
}

export const DateStep: React.FC<DateStepProps> = ({
  searchData,
  onChange,
  maxMonth,
  labels,
}) => {
  const [activeTab, setActiveTab] = useState<"exact" | "flexible">("exact");

  const checkInDate = searchData.checkIn ? dayjs(searchData.checkIn) : null;
  const checkOutDate = searchData.checkOut ? dayjs(searchData.checkOut) : null;

  const dateModeTabs = [
    { key: "exact", label: labels.exactDateTabLabel },
    { key: "flexible", label: labels.flexibleTabLabel },
  ] as const;

  const destination = searchData.destination || "";

  return (
    <div className="flex flex-col items-center py-[24px] px-[16px] sm:py-[32px] sm:px-[48px] gap-[24px] select-none">
      <div className="mx-6 flex w-full rounded-[8px] bg-base-secondary-lower p-1 sm:inline-flex sm:w-auto">
        {dateModeTabs.map((tab) => {
          const active = activeTab === tab.key;

          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`
    flex-1
    rounded-[4px]
    px-[16px]
    py-[8px]
    text-sm
    font-medium
    text-center
    whitespace-nowrap
    transition-all
    duration-200
    sm:flex-none
    ${
      active
        ? "bg-white text-text-on-light-strong shadow-[0_2px_8px_rgba(0,0,0,0.08)]"
        : "bg-transparent text-text-on-light-strong/60 hover:text-text-on-light-strong"
    }
  `}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Heading Title */}
      <div className="w-full text-center py-[8px] px-6 shrink-0">
        <Typography variant="body-m">
          {labels.whenAreYouStayingHeading}{destination}?
        </Typography>
      </div>

      {/* Date Range Split-Display columns with divider */}
      <div className="border-t border-b border-ui-muted flex gap-[24px] items-center px-[24px] py-[8px] w-full shrink-0">
        {/* Check-In Column */}
        <div className="flex-1 text-center">
          <Typography variant="caption" color="muted" className="uppercase">
            {labels.checkInLabel}
          </Typography>

          <Typography variant="body-l" className="font-bold">
            {checkInDate ? checkInDate.format("D MMM") : "--"}
          </Typography>
        </div>

        {/* Vertical Divider line */}
        <div className="h-[44px] w-px bg-ui-muted shrink-0" />

        {/* Check-Out Column */}
        <div className="flex-1 text-center">
          <Typography variant="caption" color="muted" className="uppercase">
            {labels.checkOutLabel}
          </Typography>
          <Typography variant="body-l" className="font-bold">
            {checkOutDate ? checkOutDate.format("D MMM") : "--"}
          </Typography>
        </div>
      </div>

      <div className="flex-1 w-full">
        <Calendar
          checkIn={searchData.checkIn}
          checkOut={searchData.checkOut}
          onChange={onChange}
          maxMonth={maxMonth}
          labels={labels}
          cityCode={searchData.cityCode}
          countryCode={searchData.countryCode}
          destinationType={searchData.destinationType}
        />
      </div>
    </div>
  );
};
