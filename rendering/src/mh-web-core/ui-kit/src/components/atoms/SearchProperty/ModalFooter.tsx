import React from "react";
import { Button } from "../Button/button";

interface ModalFooterProps {
  onContinue: () => void;
  continueLabel?: string;
  isContinueDisabled?: boolean;
}

export const ModalFooter: React.FC<ModalFooterProps> = ({
  onContinue,
  continueLabel = "Continue",
  isContinueDisabled = false,
}) => {
  return (
    <div className="flex flex-col items-center justify-center pb-[32px] pt-[16px] px-[16px] sticky bottom-0 z-10 select-none">
      <Button
        type="primary"
        disabled={isContinueDisabled}
        onClick={onContinue}
        className="rounded-[8px]"
      >
        {continueLabel}
      </Button>
    </div>
  );
};
