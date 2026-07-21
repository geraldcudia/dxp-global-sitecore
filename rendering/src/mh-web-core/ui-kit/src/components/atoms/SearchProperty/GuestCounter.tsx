import React from "react";
import { PlusIcon, MinusIcon } from "../../../assets/icons/generated";

interface GuestCounterProps {
  label: string;
  subtitle?: string;
  value: number;
  onIncrement: () => void;
  onDecrement: () => void;
  min?: number;
  max?: number;
}

export const GuestCounter: React.FC<GuestCounterProps> = ({
  label,
  subtitle,
  value,
  onIncrement,
  onDecrement,
  min = 0,
  max = 10,
}) => {
  const isMinDisabled = value <= min;
  const isMaxDisabled = value >= max;

  return (
    <div className="flex items-center justify-between py-4 border-b border-neutral-100 last:border-b-0">
      <div>
        <div className="font-semibold text-base text-neutral-800">{label}</div>
        {subtitle && <div className="text-xs text-neutral-500 mt-0.5">{subtitle}</div>}
      </div>
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={onDecrement}
          disabled={isMinDisabled}
          className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all focus:outline-none focus:ring-2 focus:ring-amber-500/20 ${
            isMinDisabled
              ? "border-neutral-200 text-neutral-300 cursor-not-allowed"
              : "border-neutral-300 text-neutral-700 hover:border-neutral-400 active:bg-neutral-50"
          }`}
          aria-label={`Decrease ${label}`}
        >
          <MinusIcon className="w-4 h-4" />
        </button>
        <span className="w-6 text-center font-bold text-lg text-neutral-800 select-none">
          {value}
        </span>
        <button
          type="button"
          onClick={onIncrement}
          disabled={isMaxDisabled}
          className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all focus:outline-none focus:ring-2 focus:ring-amber-500/20 ${
            isMaxDisabled
              ? "border-neutral-200 text-neutral-300 cursor-not-allowed"
              : "border-neutral-300 text-neutral-700 hover:border-neutral-400 active:bg-neutral-50"
          }`}
          aria-label={`Increase ${label}`}
        >
          <PlusIcon className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
