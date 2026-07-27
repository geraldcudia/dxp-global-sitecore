import React from "react";
import { SearchStep, SearchPropertyLabels } from "./types";
import { DynamicIcon } from "@mhadm/ui-kit/assets/icons";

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
    <div className="bg-base-brand text-white flex flex-col px-4 relative w-full shrink-0 select-none sticky top-0 z-50">
      <div className="flex gap-3 items-center justify-between py-4 relative w-full">
        {/* Left Action Box (Back button) */}
        <div className="flex items-center justify-start size-10 shrink-0">
          {showBack ? (
            <button
              onClick={onBack}
              className="flex items-center justify-center cursor-pointer transition-opacity hover:opacity-80 bg-transparent border-none outline-none p-0 size-10"
              aria-label="Go back"
            >
              <DynamicIcon name="arrow-left" className="text-white size-6" />
            </button>
          ) : (
            <div className="size-10" />
          )}
        </div>

        {/* Center Title Box */}
        <div className="flex-1 text-center min-w-px relative">
          <h2 className="typography-h4 text-white truncate font-heading">
            {getStepTitle(step)}
          </h2>
        </div>

        {/* Right Action Box (Close button) */}
        <div className="flex items-center justify-end size-11 shrink-0">
          <button
            onClick={onClose}
            className="flex items-center justify-center cursor-pointer transition-opacity hover:opacity-80 bg-transparent border-none outline-none p-0 size-11"
            aria-label="Close modal"
          >
            <DynamicIcon name="close" className="text-white size-6" />
          </button>
        </div>
      </div>
    </div>
  );
};
