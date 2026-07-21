import React from "react";
import { SearchStep } from "./types";
import { Typography } from "../Typography/typography";
import { DynamicIcon } from "@mhadm/ui-kit/assets/icons";
import { Button } from "../Button/button";

interface ModalHeaderProps {
  step: SearchStep;
  onBack: () => void;
  onClose: () => void;
  showBack: boolean;
}

const STEP_TITLES: Record<SearchStep, string> = {
  destination: "Search",
  dates: "Dates",
  guests: "Room & Guest",
  summary: "Review details",
};

export const ModalHeader: React.FC<ModalHeaderProps> = ({
  step,
  onBack,
  onClose,
  showBack,
}) => {
  return (
    <div className="bg-[#13213c] text-white flex justify-between items-center px-4 py-4 relative w-full shrink-0 select-none sticky top-0 z-50 shadow-md gap-[12px]">
      {/* Back Arrow Option */}

      <div className="flex items-center justify-center">
        {showBack ? (
          <Button
            type="ghost"
            onClick={onBack}
            aria-label="Go back"
            className="p-[14px]"
          >
            <DynamicIcon name="arrow-left" className="text-white" />
          </Button>
        ) : (
          <div className="w-5 h-5" />
        )}
      </div>

      <div className="flex-1 text-center">
        <Typography variant="h4">{STEP_TITLES[step]}</Typography>
      </div>

      {/* Close Icon Option */}
      <div className="flex items-center justify-center">
        <Button
          type="ghost"
          onClick={onClose}
          aria-label="Close search"
          className="p-[14px]"
        >
          <DynamicIcon name="close" className="text-white" />
        </Button>
      </div>
    </div>
  );
};
