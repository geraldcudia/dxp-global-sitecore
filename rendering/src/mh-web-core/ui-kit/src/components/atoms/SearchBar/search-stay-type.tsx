"use client";

import React from "react";
import { cn } from "../../../lib/utils";
import { DynamicIcon } from "../../../assets/icons/DynamicIcon";
import type { GeneratedIconName } from "../../../assets/icons/registry.generated";

export interface StayTypeOption {
  id: string;
  label: string;
  icon: GeneratedIconName;
}

export const STAY_TYPE_OPTIONS: StayTypeOption[] = [
  { id: "beach", label: "Beach", icon: "beach" },
  { id: "wellness", label: "Wellness", icon: "wellness" },
  { id: "romantic", label: "Romantic", icon: "romantic" },
  { id: "family", label: "Family", icon: "family" },
  { id: "business", label: "Business", icon: "business" },
  { id: "sustainability", label: "Sustainability", icon: "sustainability" },
  { id: "pet-friendly", label: "Pet-friendly", icon: "pet-friendly" },
  { id: "city", label: "City", icon: "city" },
  { id: "mountain", label: "Mountain", icon: "mountain" },
];

export interface SearchStayTypeProps {
  className?: string;
  selectedStayTypes?: string[];
  onChange?: (selectedIds: string[]) => void;
  label?: string;
  variant?: "light" | "dark";
  showSelectedOnly?: boolean;
  layout?: "scroll" | "wrap";
  options?: StayTypeOption[];
}

export const SearchStayType: React.FC<SearchStayTypeProps> = ({
  className,
  selectedStayTypes = [],
  onChange,
  label = "",
  variant = "light",
  showSelectedOnly = false,
  layout = "wrap",
  options = STAY_TYPE_OPTIONS,
}) => {
  const handleToggle = (id: string) => {
    if (!onChange) return;

    if (selectedStayTypes.includes(id)) {
      onChange(selectedStayTypes.filter((t) => t !== id));
    } else {
      onChange([...selectedStayTypes, id]);
    }
  };

  if (showSelectedOnly && selectedStayTypes.length === 0) {
    return null;
  }

  const isLight = variant === "light";

  const optionsToRender = showSelectedOnly
    ? options.filter((option) =>
        selectedStayTypes.includes(option.id),
      )
    : options;

  return (
    <div
      className={cn("w-full flex flex-col items-start gap-4 py-6", className)}
    >
      {label && (
        <div className="w-full">
          <p
            className={cn(
              "font-sans font-medium text-[16px] leading-[24px] tracking-[1.6px] uppercase",
              isLight ? "text-[#13213c]" : "text-white",
            )}
          >
            {label}
          </p>
        </div>
      )}

      <div
        className={cn(
          "w-full flex items-center gap-2",
          layout === "scroll"
            ? "overflow-x-auto no-scrollbar scroll-smooth pb-2"
            : "flex-wrap",
        )}
      >
        {optionsToRender.map((option) => {
          const isSelected = selectedStayTypes.includes(option.id);

          return (
            <button
              key={option.id}
              onClick={() => handleToggle(option.id)}
              className={cn(
                "flex items-center justify-center gap-1 h-[36px] px-4 py-2 rounded-full cursor-pointer shrink-0 transition-all duration-300 outline-none focus-visible:ring-2",

                isLight
                  ? isSelected
                    ? "bg-[#CACFE0] text-[#13213C] border border-[#13213c] focus-visible:ring-[#13213c]"
                    : "text-[#13213c] border border-gray-200 hover:border-[#13213c] focus-visible:ring-gray-300"
                  : isSelected
                    ? "bg-white text-[#13213c] border border-white focus-visible:ring-white"
                    : "bg-transparent text-white border border-white/40 hover:border-white focus-visible:ring-white/50",
              )}
              title={showSelectedOnly ? `Remove ${option.label}` : option.label}
              aria-pressed={isSelected}
            >
              <div className="relative shrink-0 size-[24px] flex items-center justify-center">
                <DynamicIcon
                  name={option.icon}
                  className={cn("size-6")}
                  aria-hidden
                />
              </div>
              <p
                className={cn(
                  "font-sans font-normal text-[14px] leading-[20px] whitespace-nowrap",
                )}
              >
                {option.label}
              </p>
              {showSelectedOnly && (
                <div className="ml-1 text-current shrink-0 flex items-center justify-center size-4">
                  <DynamicIcon name="close" className="size-4" aria-hidden />
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
