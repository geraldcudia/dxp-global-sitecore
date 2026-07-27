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
      className={`w-full flex flex-row md:items-center ${children ? "justify-between" : "justify-center"} gap-4 md:gap-6`}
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
  );
};
