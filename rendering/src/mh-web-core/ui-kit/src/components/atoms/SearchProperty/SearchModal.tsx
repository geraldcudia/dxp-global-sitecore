import React, { useEffect, useState } from "react";
import {
  SearchData,
  SearchStep,
  RoomSelection,
  SearchPropertyLabels,
} from "./types";
import { ModalFooter } from "./ModalFooter";
import { DestinationStep } from "./DestinationStep";
import { DateStep } from "./DateStep";
import { GuestStep } from "./GuestStep";
import { SummaryStep } from "./SummaryStep";
import { useClickOutside } from "./hooks";
import { getNightsCount } from "./utils";
import { DynamicIcon } from "@mhadm/ui-kit/assets/icons";
import { Modal } from "../Modal";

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
  const dateStepContinueLabel =
    nightsCount > 0
      ? `Select ${nightsCount} ${nightsCount === 1 ? labels.nightSingleLabel : labels.nightPluralLabel}`
      : labels.chooseDatesLabel;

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
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      scrollBehavior="content"
      backdropBgColor="bg-black/60"
      backdropBlur="backdrop-blur-sm"
      position="right"
    >
      {/* Modal Container */}
      <div
        ref={modalRef}
        className="relative w-full md:w-[714px] h-full bg-base-surface flex flex-col z-10 shadow-2xl transition-transform duration-300 transform translate-x-0 overflow-hidden"
      >
        {currentStep !== "summary" ? (
          <>
            {/* Reusable Compound Header configured for Search Steps */}
            <Modal.Header
              title={getStepTitle(currentStep)}
              onBack={handleBack}
              onClose={onClose}
              showBack={showBack}
              theme="dark"
            />

            {/* Reusable Compound Content inside scrollable area */}
            <Modal.Content className="p-0 gap-0 px-0 py-0">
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
            </Modal.Content>

            {/* Reusable Compound Footer configured with step-specific controls */}
            {currentStep === "dates" && (
              <Modal.Footer className="p-0 border-none shadow-none bg-transparent">
                <ModalFooter
                  onContinue={() => setCurrentStep("guests")}
                  continueLabel={dateStepContinueLabel}
                  isContinueDisabled={
                    !searchData.checkIn || !searchData.checkOut
                  }
                  labels={labels}
                />
              </Modal.Footer>
            )}

            {currentStep === "guests" && (
              <Modal.Footer className="p-0 border-none shadow-none bg-transparent">
                <ModalFooter
                  onContinue={() => setCurrentStep("summary")}
                  labels={labels}
                >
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
              </Modal.Footer>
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
    </Modal>
  );
};
