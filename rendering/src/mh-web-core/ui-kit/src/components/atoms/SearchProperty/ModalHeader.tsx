import React from "react";
import { ArrowLeftIcon, CloseIcon } from "../../../assets/icons/generated";
import { SearchStep } from "./types";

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
    <div className="bg-[#13213c] text-white flex justify-between items-center px-4 py-4 relative w-full h-[72px] shrink-0 select-none sticky top-0 z-50 shadow-md">
      {/* Back Arrow Option */}
      <div className="flex items-center justify-center w-10 h-10">
        {showBack ? (
          <button
            type="button"
            onClick={onBack}
            className="p-2 rounded-full hover:bg-white/10 active:bg-white/20 transition-all focus:outline-none"
            aria-label="Go back"
          >
            <ArrowLeftIcon className="w-5 h-5 text-white" />
          </button>
        ) : (
          <div className="w-5 h-5" />
        )}
      </div>

      {/* Title Centered and styled with a condensed Manuka-like style uppercase tracking */}
      <div className="flex-1 text-center">
        <h2 className="font-extrabold text-[28px] md:text-[32px] text-white tracking-widest uppercase leading-none font-sans">
          {STEP_TITLES[step]}
        </h2>
      </div>

      {/* Close Icon Option */}
      <div className="flex items-center justify-center w-11 h-44">
        <button
          type="button"
          onClick={onClose}
          className="p-2 rounded-full hover:bg-white/10 active:bg-white/20 transition-all focus:outline-none"
          aria-label="Close search"
        >
          <CloseIcon className="w-6 h-6 text-white" />
        </button>
      </div>
    </div>
  );
};
