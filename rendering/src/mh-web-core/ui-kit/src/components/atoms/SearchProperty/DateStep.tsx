import React, { useState } from "react";
import dayjs from "dayjs";

import { Calendar } from "./Calendar";
import { SearchData } from "./types";
import { Typography } from "../Typography/typography";

const DATE_MODE_TABS = [
  { key: "exact", label: "Exact Date" },
  { key: "flexible", label: "I'm Flexible" },
] as const;

interface DateStepProps {
  searchData: SearchData;
  onChange: (checkIn: string, checkOut: string) => void;
  maxMonth?: number;
}

export const DateStep: React.FC<DateStepProps> = ({
  searchData,
  onChange,
  maxMonth,
}) => {
  const [activeTab, setActiveTab] = useState<"exact" | "flexible">("exact");

  const checkInDate = searchData.checkIn ? dayjs(searchData.checkIn) : null;
  const checkOutDate = searchData.checkOut ? dayjs(searchData.checkOut) : null;

  return (
    <div className="flex flex-col items-center py-[32px] px-[48px] gap-[24px] select-none">
      <div className="mx-6 inline-flex items-center rounded-[8px] bg-[#f5f5f5] p-1">
        {DATE_MODE_TABS.map((tab) => {
          const active = activeTab === tab.key;

          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`
              rounded-[4px]
              px-[16px]
              py-[8px]
              text-sm
              font-medium
              whitespace-nowrap
              transition-all
              duration-200
              ${
                active
                  ? "bg-white text-[#13213c] shadow-[0_2px_8px_rgba(0,0,0,0.08)]"
                  : "bg-transparent text-[#13213c]/60 hover:text-[#13213c]"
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
          When are you staying in {searchData.destination || "Phuket"}?
        </Typography>
      </div>

      {/* Date Range Split-Display columns with divider */}
      <div className="border-t border-b border-[#d4d4d4] flex gap-[24px] items-center px-[24px] py-[8px] w-full shrink-0">
        {/* Check-In Column */}
        <div className="flex-1 text-center">
          <Typography variant="caption" color="muted" className="uppercase">
            Check-in
          </Typography>

          <Typography variant="body-l" className="font-bold">
            {checkInDate ? checkInDate.format("D MMM") : "--"}
          </Typography>
        </div>

        {/* Vertical Divider line */}
        <div className="h-[44px] w-px bg-[#d4d4d4] shrink-0" />

        {/* Check-Out Column */}
        <div className="flex-1 text-center">
          <Typography variant="caption" color="muted" className="uppercase">
            Check-out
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
        />
      </div>
    </div>
  );
};
