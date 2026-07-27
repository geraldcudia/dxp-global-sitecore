import React from "react";
import { Button } from "../Button/button";
import { SearchPropertyLabels } from "./types";

interface ModalFooterProps {
  onContinue: () => void;
  continueLabel?: string;
  isContinueDisabled?: boolean;
  children?: React.ReactNode;
  labels?: Required<SearchPropertyLabels>;
}

export const ModalFooter: React.FC<ModalFooterProps> = ({
  onContinue,
  continueLabel,
  isContinueDisabled = false,
  children,
  labels,
}) => {
  const displayContinueLabel =
    continueLabel || labels?.continueLabel || "Continue";

  return (
    <div
      className={`flex flex-col items-center justify-center pb-[32px] pt-[16px] px-[16px] sticky bottom-0 z-10 select-none w-full bg-white ${children ? "border-t border-neutral-100 shadow-[0_-4px_12px_rgba(0,0,0,0.05)]" : ""}`}
    >
      <div
        className={`w-full max-w-[343px] md:max-w-[618px] mx-auto flex flex-row md:items-center ${children ? "justify-between" : "justify-center"} gap-4 md:gap-6`}
      >
        {children}
        <Button
          type="primary"
          disabled={isContinueDisabled}
          onClick={onContinue}
          className={`rounded-[8px] uppercase tracking-[1.6px] font-sans font-medium text-[16px] leading-[24px] ${children ? "w-full md:w-auto md:min-w-[200px]" : ""}`}
        >
          {displayContinueLabel}
        </Button>
      </div>
    </div>
  );
};
