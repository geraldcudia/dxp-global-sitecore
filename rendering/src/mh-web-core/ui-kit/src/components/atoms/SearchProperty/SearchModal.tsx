import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { SearchData, SearchStep, RoomSelection, SearchPropertyLabels } from "./types";
import { ModalHeader } from "./ModalHeader";
import { ModalFooter } from "./ModalFooter";
import { DestinationStep } from "./DestinationStep";
import { DateStep } from "./DateStep";
import { GuestStep } from "./GuestStep";
import { SummaryStep } from "./SummaryStep";
import { useClickOutside } from "./hooks";
import { getNightsCount } from "./utils";
import { DynamicIcon } from "@mhadm/ui-kit/assets/icons";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  searchData: SearchData;
  setSearchData: React.Dispatch<React.SetStateAction<SearchData>>;
  currentStep: SearchStep;
  setCurrentStep: (step: SearchStep) => void;
  onSearch: (data: SearchData) => void;
  maxMonth?: number;
  labels: Required<SearchPropertyLabels>;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  searchData,
  setSearchData,
  currentStep,
  setCurrentStep,
  onSearch,
  maxMonth,
  labels,
}) => {
  const [mounted, setMounted] = useState(false);
  const [isCustomGuestActive, setIsCustomGuestActive] = useState(false);
  const modalRef = useClickOutside<HTMLDivElement>(onClose, isOpen);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Reset custom guest active state when modal closes
  useEffect(() => {
    if (!isOpen) {
      setIsCustomGuestActive(false);
    }
  }, [isOpen]);

  // Prevent background scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen || !mounted) return null;

  const handleBack = () => {
    if (currentStep === "dates") {
      setCurrentStep("destination");
    } else if (currentStep === "guests") {
      if (isCustomGuestActive) {
        setIsCustomGuestActive(false);
      } else {
        setCurrentStep("dates");
      }
    } else if (currentStep === "summary") {
      setCurrentStep("guests");
    }
  };

  const showBack = currentStep !== "destination";

  const nightsCount = getNightsCount(searchData.checkIn, searchData.checkOut);
  const dateStepContinueLabel = nightsCount > 0
    ? `Select ${nightsCount} ${nightsCount === 1 ? labels.nightSingleLabel : labels.nightPluralLabel}`
    : labels.chooseDatesLabel;

  return createPortal(
    <div className="fixed inset-0 z-[100] flex justify-end">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div
        ref={modalRef}
        className="relative w-full md:w-[714px] h-full bg-white shadow-2xl flex flex-col z-10 transition-transform duration-300 transform translate-x-0"
      >
        {currentStep !== "summary" ? (
          <>
            {/* Dynamic header - Hide for Summary Step */}
            <ModalHeader
              step={currentStep}
              onBack={handleBack}
              onClose={onClose}
              showBack={showBack}
              labels={labels}
            />

            {/* Step Content */}
            <div className="flex-1 overflow-y-auto">
              {currentStep === "destination" && (
                <DestinationStep
                  searchData={searchData}
                  onChange={(dest: string, experience?: string) => {
                    setSearchData((prev) => ({
                      ...prev,
                      destination: dest,
                      selectedExperience: experience,
                    }));
                  }}
                  onContinue={() => setCurrentStep("dates")}
                  labels={labels}
                />
              )}

              {currentStep === "dates" && (
                <DateStep
                  searchData={searchData}
                  onChange={(inDate: string, outDate: string) => {
                    setSearchData((prev) => ({
                      ...prev,
                      checkIn: inDate,
                      checkOut: outDate,
                    }));
                  }}
                  maxMonth={maxMonth}
                  labels={labels}
                />
              )}

              {currentStep === "guests" && (
                <GuestStep
                  searchData={searchData}
                  onChange={(
                    rooms: number,
                    adults: number,
                    children: number,
                    roomList: RoomSelection[],
                  ) => {
                    setSearchData((prev) => ({
                      ...prev,
                      rooms,
                      adults,
                      children,
                      roomList,
                    }));
                  }}
                  showCustomEditor={isCustomGuestActive}
                  onCustomEditorToggle={setIsCustomGuestActive}
                  onClose={onClose}
                  onContinue={() => setCurrentStep("summary")}
                  labels={labels}
                />
              )}
            </div>

            {/* Dynamic Step Footer */}
            {currentStep === "dates" && (
              <ModalFooter
                onContinue={() => setCurrentStep("guests")}
                continueLabel={dateStepContinueLabel}
                isContinueDisabled={!searchData.checkIn || !searchData.checkOut}
                labels={labels}
              />
            )}

            {currentStep === "guests" && (
              <ModalFooter onContinue={() => setCurrentStep("summary")} labels={labels}>
                {isCustomGuestActive && (
                  <div className="flex items-center gap-2 py-1">
                    <DynamicIcon
                      name="info"
                      className="w-6 h-6 text-text-on-light-strong shrink-0"
                    />
                    <span className="font-sans font-normal text-text-on-light-strong text-[14px] leading-[20px] tracking-normal">
                      {labels.ageBasedRatesLabel}
                    </span>
                  </div>
                )}
              </ModalFooter>
            )}
          </>
        ) : (
          <SummaryStep
            searchData={searchData}
            onEdit={(step) => setCurrentStep(step)}
            onBack={handleBack}
            onClose={onClose}
            onSearch={(data) => {
              onSearch(data);
              onClose();
            }}
            labels={labels}
          />
        )}
      </div>
    </div>,
    document.body,
  );
};
