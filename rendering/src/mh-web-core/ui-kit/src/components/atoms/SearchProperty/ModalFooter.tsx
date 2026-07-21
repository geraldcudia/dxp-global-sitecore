import React from "react";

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
      <button
        type="button"
        disabled={isContinueDisabled}
        onClick={onContinue}
        className={`h-[48px] min-w-[200px] px-[20px] py-[12px] rounded-lg font-bold text-base uppercase tracking-[1.6px] transition-all flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-amber-500/20 ${
          isContinueDisabled
            ? "bg-[#e8e8e8] text-neutral-400 cursor-not-allowed border border-neutral-200"
            : "bg-[#13213c] text-white hover:bg-[#1a2c4e] active:bg-[#0c1626] shadow-sm"
        }`}
      >
        {continueLabel}
      </button>
    </div>
  );
};
