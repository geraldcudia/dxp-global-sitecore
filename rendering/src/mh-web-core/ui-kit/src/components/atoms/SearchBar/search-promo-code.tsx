import React from "react";
import { PromoCodeProps, SEARCH_BAR_THEME } from "./search-bar.types";
import { cn } from "../../../lib/utils";
import { DynamicIcon } from "@mhadm/ui-kit/assets/icons";

export const SearchPromoCode: React.FC<PromoCodeProps> = ({
  promoCode,
  appliedPromo,
  onPromoChange,
  onApplyPromo,
  variant,
  activeDropdown,
  setActiveDropdown,
  dropdownRef,
  label,
  placeholder = "Enter promo code",
  applyButtonLabel = "Apply",
  appliedPromoLabelPrefix = "Promo: ",
}) => {
  const theme = SEARCH_BAR_THEME[variant];

  const handleToggle = () => {
    setActiveDropdown(activeDropdown === "promo" ? null : "promo");
  };

  const handleApply = () => {
    onApplyPromo(promoCode.trim().toUpperCase());
    setActiveDropdown(null);
  };

  return (
    <div
      ref={dropdownRef}
      className="flex items-center relative transition-all duration-300"
    >
      <div>
        {activeDropdown === "promo" ? (
          <div className="flex items-center gap-2 border border-gray-200 px-3 py-1.5 bg-white shadow-sm w-full md:w-[220px]">
            <input
              type="text"
              value={promoCode}
              onChange={(e) => onPromoChange(e.target.value)}
              placeholder={placeholder}
              className="w-full text-sm font-medium text-[#13213c] placeholder-gray-400 focus:outline-none uppercase bg-transparent font-sans"
              autoFocus
            />
            <button
              onClick={handleApply}
              className="p-1 text-[#13213c] hover:bg-gray-100 rounded"
              title={applyButtonLabel}
            >
              <span className="text-xs font-bold uppercase font-sans">
                {applyButtonLabel}
              </span>
            </button>
            <button
              onClick={() => setActiveDropdown(null)}
              className="p-1 text-gray-400 hover:bg-gray-100 rounded font-bold font-sans text-xs"
            >
              <DynamicIcon name="close" className="size-3" aria-hidden />
            </button>
          </div>
        ) : (
          <button
            onClick={handleToggle}
            className={cn(
              "cursor-pointer text-left font-sans text-[16px] font-medium leading-6 uppercase tracking-[1.6px] underline decoration-solid hover:opacity-80",
              theme.text,
            )}
          >
            {appliedPromo
              ? `${appliedPromoLabelPrefix}${appliedPromo}`
              : label || "Have a promo code?"}
          </button>
        )}
      </div>
    </div>
  );
};
