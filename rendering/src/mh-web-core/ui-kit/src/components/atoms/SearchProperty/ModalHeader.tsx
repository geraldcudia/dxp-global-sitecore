import React from "react";
import { SearchStep, SearchPropertyLabels } from "./types";
import { DynamicIcon } from "@mhadm/ui-kit/assets/icons";
import { Button } from "../Button/button";

interface ModalHeaderProps {
  step: SearchStep;
  onBack: () => void;
  onClose: () => void;
  showBack: boolean;
  labels: Required<SearchPropertyLabels>;
}

export const ModalHeader: React.FC<ModalHeaderProps> = ({
  step,
  onBack,
  onClose,
  showBack,
  labels,
}) => {
  const getStepTitle = (stepName: SearchStep): string => {
    switch (stepName) {
      case "destination":
        return labels.headerSearchTitle;
      case "dates":
        return labels.headerDatesTitle;
      case "guests":
        return labels.headerRoomGuestTitle;
      case "summary":
        return labels.headerReviewDetailsTitle;
      default:
        return "";
    }
  };

  return (
    <div className="bg-base-brand text-white flex justify-between items-center px-4 py-3 md:py-4 relative w-full shrink-0 select-none sticky top-0 z-50 shadow-md gap-[12px]">
      <div className="flex items-center justify-center">
        {showBack ? (
          <Button
            type="ghost"
            onClick={onBack}
            className="p-[14px]"
          >
            <DynamicIcon name="arrow-left" className="text-white" />
          </Button>
        ) : (
          <div className="w-5 h-5" />
        )}
      </div>

      <div className="flex-1 text-center font-display md:text-[54px] text-[30px] leading-display-md font-bold tracking-normal">
        {getStepTitle(step)}
      </div>

      {/* Close Icon Option */}
      <div className="flex items-center justify-center">
        <Button
          type="ghost"
          onClick={onClose}
          className="p-[14px]"
        >
          <DynamicIcon name="close" className="text-white" />
        </Button>
      </div>
    </div>
  );
};
